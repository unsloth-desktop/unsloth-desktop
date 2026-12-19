export const FEATURED_MODELS = [
  { id: "unsloth/Muse-Glimmer-1.5-30B-GGUF", family: "Muse Glimmer 1.5", modalities: ["text", "image", "video"], minMemoryGB: 20 },
  { id: "unsloth/Qwen4-35B-A3B-GGUF", family: "Qwen4 MoE", modalities: ["text", "tools"], minMemoryGB: 22 },
  { id: "unsloth/DeepSeek-V4.1-Flash-1214-GGUF", family: "DeepSeek V4.1", modalities: ["text", "code"], minMemoryGB: 24 },
];

export function filterModelsForVram(vramGB) {
  return FEATURED_MODELS.filter((m) => m.minMemoryGB <= vramGB);
}
