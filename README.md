# nainish-fetch

A neofetch-style terminal portfolio for Nainish Rai.

```sh
npx nainish-fetch
```

It prints a compact terminal CV with ASCII art, proof-backed portfolio highlights,
selected projects, links, and a direct call path.

## Commands

```sh
npx nainish-fetch
npx nainish-fetch --links
npx nainish-fetch --sound
npx nainish-fetch --json
```

Use `--sound` or `NAINISH_FETCH_SOUND=1` to play a short terminal bell before
rendering. It is off by default so the package stays polite in shared terminals.

## Why This Exists

Resumes are useful, but they are usually passive. `nainish-fetch` makes the
portfolio itself a tiny developer tool:

- Social currency: a terminal-native resume that is easy to share.
- Practical value: recruiters and founders get links, proof, and contact paths fast.
- Authority: claims are tied to shipped work, metrics, and awards.
- Story: the through-line is production AI systems, not demo chatbots.

## Source Evidence

This first version is grounded in Nainish's public portfolio and local resume
PDFs:

- OnFinance AI production AI ingestion, API optimization, and admin dashboard work.
- Orchids YC25 database automation agent and LLM Arena-style benchmark.
- Haven Network product/system design and microservice ownership.
- Monet Work RBAC, marketing, and waitlist ownership.
- HackWithInfy 2025 grand win and Solana Foundation Breakout Hackathon result.

## Local Development

```sh
npm run check
npm test
node bin/nainish-fetch.js --plain
```

## Publish Checklist

```sh
npm login
npm publish --access public
gh repo create nainish-fetch --public --source=. --remote=origin --push
```

## License

MIT
