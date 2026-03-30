import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resend } from "resend";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const hasDist = fs.existsSync(distDir);

loadEnvFile(path.join(rootDir, ".env"));
loadEnvFile(path.join(rootDir, ".env.local"));

const PORT = Number(process.env.PORT || 3001);
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "";
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "";

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

const server = http.createServer(async (request, response) => {
  setCorsHeaders(response);
  const requestPath = getRequestPath(request.url);

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method === "GET" && requestPath === "/api/health") {
    writeJson(response, 200, { ok: true });
    return;
  }

  if (request.method === "POST" && requestPath === "/api/contact") {
    await handleContactRequest(request, response);
    return;
  }

  if (request.method === "GET" && serveStaticAsset(requestPath, response)) {
    return;
  }

  writeJson(response, 404, { message: "Rota nao encontrada." });
});

server.listen(PORT, () => {
  console.log(`Contact API listening on http://localhost:${PORT}`);
});

async function handleContactRequest(request, response) {
  if (!resend || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    writeJson(response, 500, {
      message: "Servidor de e-mail nao configurado.",
    });
    return;
  }

  let body;

  try {
    body = await readJsonBody(request);
  } catch {
    writeJson(response, 400, {
      message: "Corpo da requisicao invalido.",
    });
    return;
  }

  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim();
  const message = String(body?.message || "").trim();

  if (!name || !email || !message) {
    writeJson(response, 400, {
      message: "Preencha nome, e-mail e mensagem.",
    });
    return;
  }

  if (!isValidEmail(email)) {
    writeJson(response, 400, {
      message: "Informe um e-mail valido.",
    });
    return;
  }

  try {
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Novo contato do portfolio: ${name}`,
      text: [
        "Nova mensagem enviada pelo formulario do portfolio.",
        "",
        `Nome: ${name}`,
        `Email: ${email}`,
        "",
        "Mensagem:",
        message,
      ].join("\n"),
      html: `
        <h2>Novo contato do portfolio</h2>
        <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      writeJson(response, 502, {
        message: "Nao foi possivel enviar o e-mail agora.",
      });
      return;
    }

    writeJson(response, 200, {
      message: "Mensagem enviada com sucesso.",
    });
  } catch (error) {
    console.error("Unexpected contact handler error:", error);
    writeJson(response, 500, {
      message: "Erro interno ao enviar a mensagem.",
    });
  }
}

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const fileContent = fs.readFileSync(filePath, "utf8");

  for (const rawLine of fileContent.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line || line.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    const rawValue = line.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^['"]|['"]$/g, "");

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function getRequestPath(url) {
  try {
    return new URL(url || "/", "http://localhost").pathname;
  } catch {
    return "/";
  }
}

function serveStaticAsset(requestPath, response) {
  if (!hasDist) {
    return false;
  }

  const normalizedPath =
    requestPath === "/" ? "/index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.resolve(distDir, normalizedPath);

  if (!filePath.startsWith(distDir)) {
    return false;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    response.writeHead(200, {
      "Content-Type": getContentType(filePath),
    });
    fs.createReadStream(filePath).pipe(response);
    return true;
  }

  const indexPath = path.join(distDir, "index.html");

  if (!fs.existsSync(indexPath)) {
    return false;
  }

  response.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
  });
  fs.createReadStream(indexPath).pipe(response);
  return true;
}

function getContentType(filePath) {
  const extension = path.extname(filePath).toLowerCase();

  switch (extension) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".js":
      return "application/javascript; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".gif":
      return "image/gif";
    case ".webp":
      return "image/webp";
    case ".ico":
      return "image/x-icon";
    default:
      return "application/octet-stream";
  }
}

function setCorsHeaders(response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function writeJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let rawBody = "";

    request.on("data", (chunk) => {
      rawBody += chunk;

      if (rawBody.length > 1_000_000) {
        reject(new Error("Payload too large"));
        request.destroy();
      }
    });

    request.on("end", () => {
      try {
        resolve(JSON.parse(rawBody || "{}"));
      } catch (error) {
        reject(error);
      }
    });

    request.on("error", reject);
  });
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
