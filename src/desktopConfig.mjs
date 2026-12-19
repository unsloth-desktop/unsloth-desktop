export const HARDWARE_PROFILES = {
  "rtx-24gb": {
    name: "rtx-24gb",
    platform: "Windows / Linux CUDA",
    vramGB: 24,
    defaultQuant: "UD-Q4_K_XL",
    maxContext: 131072,
    qloraRank: 16,
  },
  "apple-32gb": {
    name: "apple-32gb",
    platform: "macOS Apple Silicon Metal",
    vramGB: 32,
    defaultQuant: "UD-IQ4_XS",
    maxContext: 65536,
    qloraRank: 16,
  },
  "workstation-80gb": {
    name: "workstation-80gb",
    platform: "Linux NVIDIA Hopper / Blackwell",
    vramGB: 80,
    defaultQuant: "FP8-Dynamic",
    maxContext: 262144,
    qloraRank: 32,
  },
};

export function resolveProfile(name) {
  const profile = HARDWARE_PROFILES[name];
  if (!profile) {
    throw new Error(`Unknown profile '${name}'. Available: ${Object.keys(HARDWARE_PROFILES).join(", ")}`);
  }
  return profile;
}
