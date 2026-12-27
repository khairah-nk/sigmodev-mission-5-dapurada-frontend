// Gives the ingredients of a recipe that are not in the kitchen
export function getMissing(recipe, items) {
  const kitchen = items
    .filter((item) => item.status === "have")
    .map((item) => item.name);

  return recipe.ingredients.filter((name) => !kitchen.includes(name));
}

// Chooses a drawing that suits the recipe
export function getDrawing(recipe) {
  const list = recipe.ingredients;

  if (list.includes("rice") || list.includes("noodles")) return "/drawings/bowl.svg";
  if (list.includes("chicken")) return "/drawings/chicken.svg";
  if (list.includes("fish") || list.includes("prawn") || list.includes("squid")) return "/drawings/fish.svg";
  if (list.includes("egg")) return "/drawings/egg.svg";
  return "/drawings/chilli.svg";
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
