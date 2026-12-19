export const DATA_RECIPES = {
  "instruction-from-answer": { method: "SFT", lr: 5e-5, epochs: 2, difficulty: "Easy" },
  "pdf-document-qa": { method: "QLORA", lr: 5e-5, epochs: 3, difficulty: "Easy" },
  "ocr-document-extraction": { method: "VLM-QLORA", lr: 2e-5, epochs: 2, difficulty: "Starter" },
  "text-to-python": { method: "GRPO", lr: 1e-5, epochs: 2, difficulty: "Intermediate" },
};

export function buildRecipePlan(recipeId, profile) {
  const recipe = DATA_RECIPES[recipeId];
  if (!recipe) {
    throw new Error(`Unknown recipe '${recipeId}'`);
  }
  return {
    recipeId,
    method: recipe.method,
    learningRate: recipe.lr,
    epochs: recipe.epochs,
    loraRank: profile.qloraRank,
    loraAlpha: profile.qloraRank,
    targetPlatform: profile.platform,
  };
}
