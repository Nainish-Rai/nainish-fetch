#!/usr/bin/env node
"use strict";

const packageMeta = {
  name: "nainish",
  version: "0.2.0",
  theme: "ember-terminal"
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
    "OnFinance AI: AI bulk task ingestion for Excel/CSV, cutting compliance task creation from hours to minutes.",
    "OnFinance AI: critical API paths up to 40x faster and admin workflow load times down 60%+.",
    "Orchids YC25: database automation agent for schema edits, migrations, API generation, and backend automation.",
    "Orchids YC25: LLM Arena-style benchmark with live Elo leaderboard for frontend code generation.",
    "Haven Network: product/system design, NestJS microservices, CI/CD, API gateways, and production rollouts.",
    "Monet Work: RBAC, marketing sites, and the end-to-end waitlist program."
  ],
  projects: [
    ["Database Agent", "Terminal agent for schemas, migrations, Neon data, CRUD APIs, and Zod validation."],
    ["AI Evals Basecamp", "Repeatable agent evaluation workflows to compare outputs and catch regressions."],
    ["OpenFGA RBAC Demo", "Fine-grained authorization model for enterprise tasks, circulars, and clauses."],
    ["Garuda Lens", "HackWithInfy-winning multimodal satellite imagery analyst."],
    ["Mato Finance", "Minimal DeFi product recognized by Solana Foundation ecosystem judges."],
    ["Portfolio Gallery", "Garuda Lens, Database Agent, NextTube, Queue-Up, Letterify-Web3, Monet, Mato, Eclipse."]
  ],
  agentEvalSkills: [
    "Tool-use agents",
    "Multi-step workflows",
    "Function calling",
    "Prompt/context design",
    "LLM evaluation",
    "Benchmark design",
    "Elo ranking",
    "Schema validation"
  ],
  agentEvalTools: [
    "Vercel AI SDK",
    "LangChain",
    "OpenAI",
    "Gemini",
    "Zod",
    "Neon",
    "GitHub Actions",
    "Docker"
  ],
  stack: [
    "TypeScript",
    "Python",
    "Java",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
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
    "Function calling",
    "LLM evals",
    "Benchmark design",
    "Elo ranking",
    "OpenFGA",
    "Zod"
  ],
  wins: [
    "HackWithInfy 2025: Grand Winner, 1st prize among 200,000+ students, top 0.01%.",
    "Solana Breakout Hackathon: 3rd Prize Germany Demo Day / honorable mention, top 4% of 1,412+ DeFi projects.",
    "B.Tech E&I, SGSITS Indore: DSA, AI, C, microprocessors, and mathematics."
  ],
  principles: [
    "Useful demos should become production systems.",
    "AI needs measurement: evals, benchmarks, permission boundaries, and regression loops.",
    "Own the full path from product ambiguity to backend, frontend, infra, and launch."
  ]
};

const theme = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  ember: "\x1b[38;5;209m",
  emberSoft: "\x1b[38;5;216m",
  sand: "\x1b[38;5;223m",
  cyan: "\x1b[38;5;117m",
  green: "\x1b[38;5;114m",
  gray: "\x1b[38;5;245m",
  darkGray: "\x1b[38;5;238m",
  red: "\x1b[38;5;203m"
};

const banner = [
  "      .        .             .                 .",
  "         +---------------------------------+",
  "         | * Welcome to Nainish            |",
  "         +---------------------------------+",
  "  _   _    _    ___ _   _ ___ ____  _   _",
  " | \\ | |  / \\  |_ _| \\ | |_ _/ ___|| | | |",
  " |  \\| | / _ \\  | ||  \\| || |\\___ \\| |_| |",
  " | |\\  |/ ___ \\ | || |\\  || | ___) |  _  |",
  " |_| \\_/_/   \\_\\___|_| \\_|___|____/|_| |_|",
  "         agentic software / terminal portfolio"
];

function color(value, style) {
  if (!supportsColor) return value;
  return `${theme[style]}${value}${theme.reset}`;
}

function style(value, ...styles) {
  if (!supportsColor) return value;
  return `${styles.map((item) => theme[item]).join("")}${value}${theme.reset}`;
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

function truncate(value, width) {
  if (visibleLength(value) <= width) return value;
  const raw = stripAnsi(value);
  return `${raw.slice(0, Math.max(0, width - 1))}~`;
}

function terminalWidth() {
  const columns = process.stdout.columns || 100;
  return Math.min(Math.max(columns, 78), 104);
}

function horizontal(width, char = "-") {
  return char.repeat(width);
}

function frameTop(title, width) {
  const cleanTitle = ` ${title} `;
  const fill = Math.max(0, width - visibleLength(cleanTitle) - 2);
  return color(`+${cleanTitle}${horizontal(fill)}+`, "darkGray");
}

function frameBottom(width) {
  return color(`+${horizontal(width - 2)}+`, "darkGray");
}

function frameLine(line, width) {
  return `${color("|", "darkGray")} ${padRight(truncate(line, width - 4), width - 4)} ${color("|", "darkGray")}`;
}

function wrapText(text, width, indent = "") {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  let lineIndex = 0;

  for (const word of words) {
    const availableWidth = Math.max(1, lineIndex === 0 ? width : width - visibleLength(indent));
    if (visibleLength(word) > availableWidth) {
      if (current) {
        lines.push(current);
        current = "";
        lineIndex += 1;
      }

      const chunkWidth = Math.max(1, lineIndex === 0 ? width : width - visibleLength(indent));
      const chunks = splitLongWord(word, chunkWidth);
      for (let index = 0; index < chunks.length - 1; index += 1) {
        lines.push(chunks[index]);
        lineIndex += 1;
      }
      current = chunks[chunks.length - 1] || "";
      continue;
    }

    const next = current ? `${current} ${word}` : word;
    if (visibleLength(next) > availableWidth && current) {
      lines.push(current);
      current = word;
      lineIndex += 1;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines.map((line, index) => (index === 0 ? line : `${indent}${line}`));
}

function splitLongWord(word, width) {
  const output = [];
  let remaining = word;

  while (visibleLength(remaining) > width) {
    output.push(remaining.slice(0, width));
    remaining = remaining.slice(width);
  }

  if (remaining) output.push(remaining);
  return output;
}

function box(title, lines, width) {
  const body = [];
  for (const line of lines) {
    const wrapped = wrapText(line, width - 4, "  ");
    for (const item of wrapped) body.push(frameLine(item, width));
  }

  return [frameTop(title, width), ...body, frameBottom(width)];
}

function rawBox(title, lines, width) {
  return [
    frameTop(title, width),
    ...lines.map((line) => frameLine(line, width)),
    frameBottom(width)
  ];
}

function twoColumnBox(leftTitle, leftLines, rightTitle, rightLines, width) {
  const leftWidth = Math.floor((width - 7) / 2);
  const rightWidth = width - 7 - leftWidth;
  const output = [];
  const left = normalizeLines(leftLines, leftWidth);
  const right = normalizeLines(rightLines, rightWidth);
  const rows = Math.max(left.length, right.length);

  output.push(color(`+${horizontal(leftWidth + 2)}+${horizontal(rightWidth + 2)}+`, "darkGray"));
  output.push(columnRow(style(leftTitle.toUpperCase(), "ember", "bold"), style(rightTitle.toUpperCase(), "ember", "bold"), leftWidth, rightWidth));
  output.push(color(`+${horizontal(leftWidth + 2)}+${horizontal(rightWidth + 2)}+`, "darkGray"));

  for (let index = 0; index < rows; index += 1) {
    output.push(columnRow(left[index] || "", right[index] || "", leftWidth, rightWidth));
  }

  output.push(color(`+${horizontal(leftWidth + 2)}+${horizontal(rightWidth + 2)}+`, "darkGray"));
  return output;
}

function columnRow(left, right, leftWidth, rightWidth) {
  return [
    color("|", "darkGray"),
    " ",
    padRight(truncate(left, leftWidth), leftWidth),
    " ",
    color("|", "darkGray"),
    " ",
    padRight(truncate(right, rightWidth), rightWidth),
    " ",
    color("|", "darkGray")
  ].join("");
}

function normalizeLines(lines, width) {
  const output = [];
  for (const line of lines) {
    const wrapped = wrapText(line, width - 1, "  ");
    output.push(...wrapped);
  }
  return output;
}

function label(name, value) {
  return `${color(`${name}:`.padEnd(11), "cyan")} ${value}`;
}

function bullet(text) {
  return `${color(">", "ember")} ${text}`;
}

function highlightPrefix(text) {
  const match = text.match(/^([^:]+):(.*)$/);
  if (!match) return text;
  return `${style(match[1], "sand", "bold")}:${match[2]}`;
}

function meter(name, value, note) {
  const max = 12;
  const filled = Math.max(0, Math.min(max, value));
  const bar = `${"#".repeat(filled)}${"-".repeat(max - filled)}`;
  return `${name.padEnd(15)} [${color(bar, "ember")}] ${note}`;
}

function command(name, value) {
  return `${color(name.padEnd(8), "cyan")} ${value}`;
}

function renderBanner(width) {
  const lines = [
    ...banner.map((line, index) => {
      if (index >= 4 && index <= 8) return style(line, "ember", "bold");
      if (index === 2) return style(line, "sand", "bold");
      return color(line, index === 9 ? "gray" : "darkGray");
    }),
    "",
    `${style("SYSTEM", "ember", "bold")} public npm package  ${style("THEME", "ember", "bold")} ember-terminal  ${style("MODE", "ember", "bold")} static TUI`
  ];

  return rawBox(`${packageMeta.name} v${packageMeta.version}`, lines, width);
}

function profileLines() {
  return [
    style(profile.name, "sand", "bold"),
    profile.role,
    "",
    label("Location", profile.location),
    label("Status", profile.status),
    label("Website", profile.website),
    label("GitHub", profile.github),
    label("LinkedIn", profile.linkedin),
    label("X", profile.x),
    label("Email", profile.email)
  ];
}

function signalLines() {
  return [
    meter("AI agents", 11, "tool loops / evals"),
    meter("Backend speed", 12, "40x API win"),
    meter("Product UI", 10, "60%+ admin UX win"),
    meter("Auth/RBAC", 9, "OpenFGA + enterprise access"),
    meter("Launch ops", 10, "CI/CD + VPS + gateways"),
    "",
    style("Current ask", "sand", "bold"),
    "Bring me ambiguous AI/product work where demo quality is not enough."
  ];
}

function offerLines() {
  return [
    style(profile.headline, "sand", "bold"),
    color(profile.oneLineOffer, "emberSoft"),
    "",
    "Hiring-manager translation: I can build the agent, the backend it touches, the UI humans use, and the checks that keep it honest."
  ];
}

function agentEvalSkillLines() {
  return [
    "From the senior AI agent engineer resume:",
    "",
    ...profile.agentEvalSkills.map((item) => `[${item}]`)
  ];
}

function agentEvalToolLines() {
  return [
    "Tools and systems used for practical agent work:",
    "",
    ...profile.agentEvalTools.map((item) => `[${item}]`)
  ];
}

function proofLines() {
  return profile.proof.map((item) => bullet(highlightPrefix(item)));
}

function workLines() {
  return profile.projects.map(([name, description]) => `${style(name, "sand", "bold")} :: ${description}`);
}

function winsLines() {
  return profile.wins.map((item) => bullet(highlightPrefix(item)));
}

function principlesLines() {
  return profile.principles.map(bullet);
}

function stackLines(width) {
  const chipLine = profile.stack.map((item) => `[${item}]`).join(" ");
  return wrapText(chipLine, width - 4, "  ");
}

function footerLines() {
  return [
    command("run", "npx nainish"),
    command("links", "npx nainish --links"),
    command("sound", "npx nainish --sound"),
    command("json", "npx nainish --json"),
    "",
    `${style(">", "ember", "bold")} If this terminal made you pause, the portfolio did its job. Send the good problem.`
  ];
}

function ctaLines() {
  return [
    style("Want the fastest read?", "sand", "bold"),
    "Start with the portfolio or book a short call. If you need proof first, use GitHub + resume.",
    "",
    label("Book call", profile.call),
    label("Portfolio", profile.website),
    label("GitHub", profile.github),
    label("LinkedIn", profile.linkedin),
    label("Email", `mailto:${profile.email}`),
    label("Resume", profile.resume)
  ];
}

function makeLinksLines() {
  const width = terminalWidth();
  return [
    ...box(`${profile.name} links`, [
      label("Website", profile.website),
      label("GitHub", profile.github),
      label("LinkedIn", profile.linkedin),
      label("X", profile.x),
      label("Email", `mailto:${profile.email}`),
      label("Call", profile.call),
      label("Resume", profile.resume)
    ], width)
  ];
}

function renderFetch() {
  const width = terminalWidth();
  const output = [];

  output.push(...renderBanner(width));
  output.push("");
  output.push(...twoColumnBox("operator", profileLines(), "signal", signalLines(), width));
  output.push("");
  output.push(...box("offer", offerLines(), width));
  output.push("");
  output.push(...twoColumnBox("agent/eval skills", agentEvalSkillLines(), "agent/eval tools", agentEvalToolLines(), width));
  output.push("");
  output.push(...twoColumnBox("production proof", proofLines(), "selected work", workLines(), width));
  output.push("");
  output.push(...twoColumnBox("wins", winsLines(), "operating system", principlesLines(), width));
  output.push("");
  output.push(...box("stack", stackLines(width), width));
  output.push("");
  output.push(...box("commands", footerLines(), width));
  output.push("");
  output.push(...box("cta / links", ctaLines(), width));

  return output.join("\n");
}

function renderJson() {
  return JSON.stringify({ package: packageMeta, profile }, null, 2);
}

function renderHelp() {
  return [
    style(`${packageMeta.name} v${packageMeta.version}`, "sand", "bold"),
    "",
    "Usage:",
    "  npx nainish",
    "  npx nainish --links",
    "  npx nainish --sound",
    "",
    "Options:",
    "  --links      Print only links and contact paths",
    "  --json       Print structured profile data",
    "  --plain      Disable color for copy/paste",
    "  --no-color   Disable ANSI color",
    "  --sound      Play a short terminal bell sound before rendering",
    "  --no-sound   Suppress sound when NAINISH_FETCH_SOUND is set",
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
