import { resolveProfile } from "./desktopConfig.mjs";
import { filterModelsForVram } from "./modelHub.mjs";
import { buildRecipePlan } from "./recipeRunner.mjs";

const args = process.argv.slice(2);
const cmd = args[0] || "status";
const profileFlagIdx = args.indexOf("--profile");
const profileName = profileFlagIdx >= 0 && args[profileFlagIdx + 1] ? args[profileFlagIdx + 1] : "rtx-24gb";
const recipeFlagIdx = args.indexOf("--recipe");
const recipeName = recipeFlagIdx >= 0 && args[recipeFlagIdx + 1] ? args[recipeFlagIdx + 1] : "pdf-document-qa";

const profile = resolveProfile(profileName);
if (cmd === "recipe") {
  console.log(JSON.stringify(buildRecipePlan(recipeName, profile), null, 2));
} else {
  const models = filterModelsForVram(profile.vramGB);
  console.log(JSON.stringify({ release: "v0.1.939-beta", profile, compatibleModels: models }, null, 2));
}
