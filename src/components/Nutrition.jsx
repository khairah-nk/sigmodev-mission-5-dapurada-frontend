// Shows the estimated nutrition for one small serving
function Nutrition({ recipe }) {
  // Some recipes have no numbers, so we only show the ones we have
  const facts = [];
  if (recipe.calories !== null) facts.push(recipe.calories + " kcal");
  if (recipe.protein !== null) facts.push(recipe.protein + "g protein");
  if (recipe.iron !== null) facts.push(recipe.iron + "mg iron");

  if (facts.length === 0) return null;

  return (
    <p className="mb-1">
      <strong>{facts.join(", ")}</strong> per serving (estimate)
    </p>
  );
}

export default Nutrition;
