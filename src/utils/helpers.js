import { ALLERGENS } from "./ingredients";

// Gives the ingredients of a recipe that are not in the kitchen
export function getMissing(recipe, items) {
  const kitchen = items
    .filter((item) => item.status === "have")
    .map((item) => item.name);

  return recipe.ingredients.filter((name) => !kitchen.includes(name));
}

// Gives only the recipes for the chosen age and category. "" means show all.
export function filterRecipes(recipes, age, category) {
  return recipes
    .filter((recipe) => age === "" || recipe.age === age)
    .filter((recipe) => category === "" || recipe.category === category);
}

// Gives the recipes you can cook now
export function getReadyRecipes(recipes, items) {
  return recipes.filter((recipe) => getMissing(recipe, items).length === 0);
}

// Gives the recipes that are missing something. The fewest missing come first.
export function getOtherRecipes(recipes, items) {
  return recipes
    .filter((recipe) => getMissing(recipe, items).length > 0)
    .sort((a, b) => getMissing(a, items).length - getMissing(b, items).length);
}

// Chooses a drawing that suits the recipe
export function getDrawing(recipe) {
  const list = recipe.ingredients;

  if (list.includes("fish") || list.includes("salmon")) return "/drawings/fish.svg";
  if (list.includes("banana")) return "/drawings/banana.svg";
  if (list.includes("chicken")) return "/drawings/chicken.svg";
  if (list.includes("egg")) return "/drawings/egg.svg";
  if (list.includes("carrot")) return "/drawings/carrot.svg";
  return "/drawings/bowl.svg";
}

// Gives the ingredients that often cause allergies
export function getAllergens(recipe) {
  return recipe.ingredients.filter((name) => ALLERGENS.includes(name));
}

// Gets the picture YouTube already has for the video.
// Returns "" if there is no YouTube link, so we can show a drawing instead.
export function getThumbnail(recipe) {
  const link = recipe.video_url || "";
  let videoId = "";

  // The video id comes after "watch?v=" or "youtu.be/"
  if (link.includes("youtube.com/watch?v=")) videoId = link.split("watch?v=")[1].split("&")[0];
  if (link.includes("youtu.be/")) videoId = link.split("youtu.be/")[1].split("?")[0];

  if (videoId === "") return "";
  return "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
}

// Picks one thing from a list by chance.
// Math.random() gives a number from 0 up to 1, so this gives a position in the list.
export function pickRandom(list) {
  const position = Math.floor(Math.random() * list.length);
  return list[position];
}

// Finds the one ingredient that would unlock the most recipes
export function findBestBuy(recipes, items) {
  const counts = {};

  recipes.forEach((recipe) => {
    const missing = getMissing(recipe, items);
    if (missing.length === 1) {
      const name = missing[0];
      counts[name] = (counts[name] || 0) + 1;
    }
  });

  let best = "";
  Object.keys(counts).forEach((name) => {
    if (best === "" || counts[name] > counts[best]) {
      best = name;
    }
  });

  return { name: best, count: counts[best] };
}
