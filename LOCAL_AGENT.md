# ONE WORLD Local Coding Agent

This kit uses **OpenCode + Ollama** as a local coding agent. It does not create a new AI model and does not require an API key, paid token balance or cloud account for local coding.

## What it can do
- Read this repository and explain its code.
- Edit files and build small features.
- Run local commands and tests.
- Review its changes.
- Prepare a Git commit and push it to GitHub after your confirmation.

It is an assistant, not an unsupervised developer. Small local models can make mistakes; give it one narrow task at a time.

## Recommended setup for this PC
- Use the already-installed Ollama and OpenCode.
- Preferred model: `qwen2.5-coder:7b` (CPU inference; slower but more capable than 1.5B).
- Fallback: `qwen2.5-coder:1.5b` for simple edits only.
- Close other memory-heavy applications while 7B is running.
- Do not download another model automatically. The 7B model is several GB and should only be pulled if the user approves the disk usage.

Intel HD 530 is for lightweight game preview/rendering, not local LLM acceleration. Ollama mainly uses system RAM and CPU on this PC.

## First run
1. Extract or clone this repository locally.
2. Open PowerShell in the repository folder.
3. Run `.\tools\start-local-agent.ps1`.
4. Give the agent one small task at a time. Ask it to inspect first, plan, edit and test.
5. Exit OpenCode when finished. The launcher runs checks and shows changed files.
6. Type `COMMIT` only after reviewing the changes. Type `PUSH` only if you want the commit sent to GitHub.

## Example task
"Inspect the Nigeria builder and its tests. Do not edit yet. Explain the three highest-priority correctness risks and propose a small fix plan. Do not touch the main game."

## GitHub requirements
- The local folder must be a Git clone with an `origin` remote pointing to this repository.
- Git must already be authenticated with GitHub (for example through Git Credential Manager).
- Configure your Git author name/email once if Git asks.
- The launcher creates a separate `agent/local-...` branch and never pushes directly to `main`.
- It does not store GitHub passwords or tokens.

## Limits
- Local inference is free after the model is downloaded, but uses electricity, RAM, CPU time and disk space.
- A 7B model may be slow on an i7-6700. The 1.5B fallback is faster but substantially less reliable for multi-file autonomous work.
- The agent cannot guarantee production-quality PBR, animation or world generation from one prompt. Build and verify one reusable tool or asset at a time.
