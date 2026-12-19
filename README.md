# unsloth-desktop

Cross-platform **Unsloth Desktop** & **Unsloth Studio** companion workspace aligned with **`unslothai/unsloth` `v0.1.939-beta`** (Windows via `winget install --id UnslothAI.Unsloth -e`, macOS via `brew install --cask unsloth`, and Linux). Lets developers run, train, and fine-tune open-weights LLMs, vision, audio, and diffusion models 100% locally offline with built-in Model Hub, Data Recipes, and QLoRA/GRPO workflows.

<p align="center">
<img width="2304" height="1440" alt="images1" src="https://github.com/user-attachments/assets/0bd004f3-ccb0-4824-b689-47e061d9e4d1" />
<img width="1920" height="1080" alt="images2" src="https://github.com/user-attachments/assets/f7651ca6-40e1-4785-8d2f-87250170d2f1" />


## Offline Model Hub, Data Recipes, and QLoRA Studio
- **One-click Model Hub**: browse on-device GGUF and dynamic quantization checkpoints (`Muse Glimmer 1.5`, `Qwen4-35B-A3B`, `DeepSeek-V4.1-Flash`, `Gemma 4`) through [`modelHub.mjs`](files/src/modelHub.mjs).
- **Visual Data Recipes**: configure SFT, OCR extraction, PDF QA, and QLoRA / GRPO training parameters cleanly via [`recipeRunner.mjs`](files/src/recipeRunner.mjs).

<p align="center">
<img width="2416" height="1618" alt="images3" src="https://github.com/user-attachments/assets/5083cf49-cecb-4799-afc1-0d5cb9a1327a" />


## Cross-Platform Desktop CLI and Local GGUF Profiles
1. Inspect local VRAM tiers and recommended QLoRA/GGUF launch commands inside [`desktopConfig.mjs`](files/src/desktopConfig.mjs) and [`cli.mjs`](files/src/cli.mjs).
2. Run diagnostics with Node.js: `node files/src/cli.mjs status --profile rtx-24gb`.
<img width="1515" height="1120" alt="images4" src="https://github.com/user-attachments/assets/ceee5ef7-46a0-4463-a75b-1d701ed4d26a" />
