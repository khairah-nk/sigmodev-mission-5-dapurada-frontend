import { getDrawing } from "../utils/helpers";

function Stamps({ recipes }) {
  const cooked = recipes.filter((recipe) => recipe.times_cooked > 0);

  // Add up how many times everything was cooked
  let total = 0;
  recipes.forEach((recipe) => {
    total = total + recipe.times_cooked;
  });

  let level = "Baru mula";
  if (total >= 3) level = "Tukang masak";
  if (total >= 6) level = "Ketua dapur";

  return (
    <section>
      <h2>My stamps: {cooked.length} of {recipes.length}</h2>
      <p>Level: <strong>{level}</strong>. Cook a recipe to earn its stamp.</p>

      <div className="d-flex flex-wrap gap-3">
        {recipes.map((recipe) => (
          <div className="stamp" key={recipe.id}>
            <div className={recipe.times_cooked > 0 ? "stamp-circle done" : "stamp-circle"}>
              <img src={getDrawing(recipe)} alt="" />
            </div>
            {recipe.name}
            <br />
            {recipe.times_cooked > 0 ? "Cooked " + recipe.times_cooked + "×" : "Not cooked yet"}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stamps;
