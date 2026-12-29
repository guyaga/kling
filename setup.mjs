#!/usr/bin/env node
// Checks what this skill can use, and says the next step in plain words.
//   node setup.mjs             check only (free; makes no paid calls)
//   node setup.mjs --install   also install the missing command-line tools (genmedia for fal, higgsfield)
import { spawnSync } from "node:child_process";
import { detect, genmediaCli, higgsfieldCli, SKILL_DIR } from "./lib/connect.mjs";

const WIN = process.platform === "win32";
const install = process.argv.includes("--install");
const ok = (b) => (b ? "OK  " : "--  ");
const sh = (c) => spawnSync(WIN ? "powershell" : "sh", WIN ? ["-NoProfile", "-Command", c] : ["-c", c], { stdio: "inherit" }).status === 0;

const major = Number(process.versions.node.split(".")[0]);
console.log(`${ok(major >= 18)}Node ${process.versions.node}${major >= 18 ? "" : "  -> install Node 18 or newer from nodejs.org"}`);
const ff = spawnSync("ffprobe", ["-version"], { encoding: "utf8" }).status === 0;
console.log(`${ok(ff)}ffmpeg/ffprobe${ff ? "" : "  -> optional, used to check clips. Install from ffmpeg.org (Windows: winget install Gyan.FFmpeg)"}`);

if (install && !genmediaCli()) {
  console.log("\nInstalling genmedia (fal's official CLI)...");
  sh(WIN ? "irm https://genmedia.sh/install.ps1 | iex" : "curl -fsSL https://genmedia.sh/install | sh");
}
if (install && !higgsfieldCli()) {
  console.log("\nInstalling the Higgsfield CLI...");
  sh("npm i -g @higgsfield/cli");
}

const c = await detect({ check: true });
const next = [];
console.log("\nProviders");

// fal
const f = c.fal;
console.log(`${ok(f.connected && f.ok !== false)}fal        ${f.cli ? "genmedia CLI found" : "genmedia CLI missing"}, ${f.apiKey ? "FAL_KEY set" : f.cliKey ? "key saved in genmedia" : "no key"}${f.note ? ` (${f.note})` : ""}`);
if (!f.cli) next.push(`fal: install the CLI: ${WIN ? "irm https://genmedia.sh/install.ps1 | iex" : "curl -fsSL https://genmedia.sh/install | sh"}  (or run node setup.mjs --install)`);
if (!f.apiKey && !f.cliKey) next.push("fal: make a key at https://fal.ai/dashboard/keys, add credit, then run: genmedia setup  (or put FAL_KEY=... in the .env file in this skill's folder)");

// Pika
const p = c.pika;
console.log(`${ok(p.connected)}Pika       ${p.apiKey ? "PIKA_API_KEY set" : "no key"}${p.note ? ` (${p.note})` : ""}   (no CLI exists; API key only)`);
if (!p.apiKey) next.push("Pika (cheapest for Seedance): sign in at https://dev.pika.art/agent, make a key at https://dev.pika.art/keys, add credit, and put PIKA_API_KEY=... in the .env file in this skill's folder");

// Higgsfield
const h = c.higgsfield;
console.log(`${ok(h.connected)}Higgsfield ${h.cli ? `CLI found, ${h.cliNote}` : "CLI missing"}${h.apiKey ? ", API key set" : ""}`);
if (!h.cli) next.push("Higgsfield: install the CLI: npm i -g @higgsfield/cli  (or run node setup.mjs --install)");
else if (h.cliNote === "not logged in") next.push("Higgsfield: log in once in your own terminal: higgsfield auth login  (a browser opens)");
else if (h.cliNote === "no workspace selected") next.push("Higgsfield: pick the account that pays: higgsfield workspace list, then higgsfield workspace set <id>");
if (!h.cliLogin && !h.apiKey) next.push("Higgsfield without the CLI: make a key at https://open.higgsfield.ai/api-keys and put HF_API_KEY=id:secret in the .env file");

const any = f.connected || p.connected || h.connected;
console.log(`\n${any ? "Ready. You can make video with: " + ["fal", "pika", "higgsfield"].filter((k) => c[k].connected).join(", ") : "Nothing is connected yet. You need at least one provider."}`);
if (next.length) console.log(`\nNext steps (you need only one provider):\n- ${next.join("\n- ")}`);
console.log(`\nKeys file: ${SKILL_DIR}${WIN ? "\\" : "/"}.env  (copy .env.example to .env). Keys are never printed.`);
