#!/usr/bin/env node
"use strict";

const packageMeta = {
  name: "nainish-fetch",
  version: "0.1.0"
};

const args = new Set(process.argv.slice(2));
const isTTY = Boolean(process.stdout.isTTY);
const supportsColor =
  isTTY &&
  !args.has("--no-color") &&
  !args.has("--plain") &&
  !process.env.NO_COLOR &&
  process.env.TERM !== "dumb";

const shouldSound =
  args.has("--sound") ||
  process.env.NAINISH_FETCH_SOUND === "1" ||
  process.env.NAINISH_FETCH_SOUND === "true";

const ascii = [
  " _   _       _       _     _      ",
  "| \\ | | __ _(_)_ __ (_)___| |__   ",
  "|  \\| |/ _` | | '_ \\| / __| '_ \\  ",
  "| |\\  | (_| | | | | | \\__ \\ | | | ",
  "|_| \\_|\\__,_|_|_| |_|_|___/_| |_| ",
  "        fetch -- terminal portfolio"
];

const profile = {
  name: "Nainish Rai",
  role: "Full-stack engineer for production AI agents, tools, and SaaS systems",
  location: "Bengaluru, India",
  status: "Open to AI agent, developer-tooling, product-engineering roles",
  email: "nainishrai999@gmail.com",
  website: "https://nainish.tech",
  github: "https://github.com/nainish-rai",
  linkedin: "https://www.linkedin.com/in/nainish-rai/",
  x: "https://x.com/nain1sh",
  call: "https://cal.com/nainish-rai-1x8hhc",
  resume:
    "https://drive.google.com/file/d/1xS_XhnyfY5wH15PlF1bTgkscNYl7w8s9/view?usp=sharing",
  headline:
    "I turn vague AI/product ideas into shipped systems with agent loops, APIs, evals, auth, infra, and usable UI.",
  oneLineOffer:
    "No demo-only chatbot. No handoff fog. Just working software that can survive real users.",
  proof: [
    "OnFinance AI: built AI bulk task ingestion for Excel/CSV, cutting compliance task creation from hours to minutes.",
    "OnFinance AI: reduced critical API response times by up to 40x and admin workflow load by 60%+.",
    "Orchids YC25: built a database automation agent for schema edits, migrations, API generation, and backend automation.",
    "Orchids YC25: shipped an LLM Arena-style benchmark with live Elo leaderboard for frontend code generation.",
    "Haven Network: led product/system design, built NestJS microservices, and owned CI/CD plus production rollouts.",
    "Monet Work: implemented RBAC, marketing sites, and the end-to-end waitlist program."
  ],
  projects: [
    ["Database Automation Agent", "Terminal agent for schemas, migrations, Neon data, CRUD APIs, and Zod validation."],
    ["AI Agents Evals Basecamp", "Repeatable evaluation workflows to compare outputs, catch regressions, and improve agents."],
    ["OpenFGA RBAC Demo", "Fine-grained authorization model for enterprise task/circular/clause access."],
    ["Garuda Lens", "HackWithInfy-winning multimodal satellite imagery analyst."],
    ["Mato Finance", "Minimal DeFi product recognized in the Solana Foundation Breakout Hackathon."],
    ["Portfolio gallery", "Garuda Lens, Database Agent, NextTube, Queue-Up, Letterify-Web3, Monet, Mato, Eclipse."]
  ],
  stack: [
    "TypeScript",
    "JavaScript",
    "Python",
    "Java",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Express",
    "FastAPI",
    "MongoDB",
    "PostgreSQL",
    "Neon",
    "Redis",
    "Docker",
    "CI/CD",
    "OpenAI",
    "Gemini",
    "LangChain",
    "Vercel AI SDK",
    "OpenFGA",
    "Zod"
  ],
  wins: [
    "HackWithInfy 2025: Grand Winner, 1st prize among 200,000+ students, top 0.01%.",
    "Solana Breakout Hackathon: 3rd Prize Germany Demo Day / honorable mention, top 4% of 1,412+ DeFi projects.",
    "B.Tech E&I, SGSITS Indore: coursework across DSA, AI, C, microprocessors, and mathematics."
  ],
  principles: [
    "Build useful demos that become production systems.",
    "Make AI measurable: evals, benchmarks, permission boundaries, and regression loops.",
    "Own the full path from product ambiguity to backend, frontend, infra, and launch."
  ]
};

const styles = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  magenta: "\x1b[35m",
  blue: "\x1b[34m",
  gray: "\x1b[90m",
  red: "\x1b[31m"
};

function color(value, style) {
  if (!supportsColor) return value;
  return `${styles[style]}${value}${styles.reset}`;
}

function stripAnsi(value) {
  return value.replace(/\x1B\[[0-?]*[ -/]*[@-~]/g, "");
}

function visibleLength(value) {
  return stripAnsi(value).length;
}

function padRight(value, width) {
  const diff = width - visibleLength(value);
  return value + " ".repeat(Math.max(0, diff));
}

function wrapText(text, width, indent = "  ") {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (visibleLength(next) > width && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines.map((line, index) => (index === 0 ? line : `${indent}${line}`));
}

function section(title, lines) {
  return [
    "",
    color(title.toUpperCase(), "cyan"),
    color("-".repeat(title.length), "gray"),
    ...lines
  ];
}

function label(name, value) {
  return `${color(`${name}:`.padEnd(10), "yellow")} ${value}`;
}

function makeInfoLines() {
  const lines = [
    color(profile.name, "bold"),
    color(profile.role, "green"),
    "",
    label("Location", profile.location),
    label("Status", profile.status),
    label("Website", profile.website),
    label("GitHub", profile.github),
    label("LinkedIn", profile.linkedin),
    label("X", profile.x),
    label("Email", profile.email),
    label("Call", profile.call)
  ];

  return lines.flatMap((line) => wrapText(line, 78, "           "));
}

function makeBodyLines() {
  const commandHint = [
    label("Try", "npx nainish-fetch --links"),
    label("Sound", "npx nainish-fetch --sound"),
    label("JSON", "npx nainish-fetch --json")
  ];

  return [
    ...section("offer", [
      color(profile.headline, "bold"),
      color(profile.oneLineOffer, "magenta")
    ]),
    ...section(
      "proof stack",
      profile.proof.map((item) => `- ${item}`)
    ),
    ...section(
      "selected work",
      profile.projects.map(([name, description]) => `${color(name, "yellow")} :: ${description}`)
    ),
    ...section("wins", profile.wins.map((item) => `- ${item}`)),
    ...section("operating system", profile.principles.map((item) => `- ${item}`)),
    ...section("stack", [profile.stack.join(" / ")]),
    ...section("commands", commandHint),
    "",
    color("If this terminal made you pause, the portfolio did its job. Send the good problem.", "green")
  ].flatMap((line) => wrapText(line, 100, "  "));
}

function makeLinksLines() {
  return [
    color(`${profile.name} links`, "bold"),
    "",
    label("Website", profile.website),
    label("GitHub", profile.github),
    label("LinkedIn", profile.linkedin),
    label("X", profile.x),
    label("Email", `mailto:${profile.email}`),
    label("Call", profile.call),
    label("Resume", profile.resume)
  ];
}

function renderFetch() {
  const info = makeInfoLines();
  const logoWidth = Math.max(...ascii.map((line) => line.length)) + 4;
  const terminalWidth = process.stdout.columns || 100;
  const output = [];

  if (terminalWidth >= 92) {
    const maxRows = Math.max(ascii.length, info.length);
    for (let index = 0; index < maxRows; index += 1) {
      const logoLine = ascii[index] ? color(ascii[index], index < 5 ? "cyan" : "gray") : "";
      const infoLine = info[index] || "";
      output.push(`${padRight(logoLine, logoWidth)}${infoLine}`);
    }
  } else {
    output.push(...ascii.map((line, index) => color(line, index < 5 ? "cyan" : "gray")));
    output.push("");
    output.push(...info);
  }

  output.push(...makeBodyLines());
  return output.join("\n");
}

function renderJson() {
  return JSON.stringify({ package: packageMeta, profile }, null, 2);
}

function renderHelp() {
  return [
    color(`${packageMeta.name} v${packageMeta.version}`, "bold"),
    "",
    "Usage:",
    "  npx nainish-fetch",
    "  npx nainish-fetch --links",
    "  npx nainish-fetch --sound",
    "",
    "Options:",
    "  --links      Print only links and contact paths",
    "  --json       Print structured profile data",
    "  --plain      Disable color for copy/paste",
    "  --no-color   Disable ANSI color",
    "  --sound      Play a short terminal bell sound before rendering",
    "  --version    Print package version",
    "  --help       Print this help"
  ].join("\n");
}

function main() {
  if (args.has("--help") || args.has("-h")) {
    console.log(renderHelp());
    return;
  }

  if (args.has("--version") || args.has("-v")) {
    console.log(packageMeta.version);
    return;
  }

  if (shouldSound && !args.has("--no-sound")) {
    process.stdout.write("\x07");
  }

  if (args.has("--json")) {
    console.log(renderJson());
    return;
  }

  if (args.has("--links")) {
    console.log(makeLinksLines().join("\n"));
    return;
  }

  console.log(renderFetch());
}

main();
