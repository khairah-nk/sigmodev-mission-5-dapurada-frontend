function Stamps({ recipes }) {
  const cooked = recipes.filter((recipe) => recipe.times_cooked > 0);

  let level = "Baru mula";
  if (cooked.length >= 3) level = "Tukang masak";
  if (cooked.length >= 6) level = "Ketua dapur";
  if (cooked.length >= 10) level = "Chef keluarga";
  if (cooked.length >= 15) level = "Sifu dapur";
  if (cooked.length >= 20) level = "Legenda dapur";

  return (
    <section>
      <h2>My stamps: {cooked.length} of {recipes.length}</h2>
      <p>Level: <strong>{level}</strong>. Cook a recipe to earn its stamp.</p>

      <div className="d-flex flex-wrap gap-3">
        {recipes.map((recipe) => (
          <div className="stamp" key={recipe.id}>
            <div className={recipe.times_cooked > 0 ? "stamp-circle done" : "stamp-circle"}>
              <img src="/drawings/bowl.svg" alt="" />
            </div>
            {recipe.name}
            <br />
            {recipe.times_cooked > 0 ? "Cooked" : "Not cooked yet"}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stamps;
