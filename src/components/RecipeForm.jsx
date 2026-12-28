import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { AGES, CATEGORIES } from "../utils/categories";
import { INGREDIENTS } from "../utils/ingredients";

// An empty box means "not known", which the database saves as null
function toText(value) {
  if (value === null || value === undefined) return "";
  return String(value);
}

function toNumber(text) {
  if (text === "") return null;
  return Number(text);
}

// One form for both adding and editing.
// When adding, recipe is an empty object, so every input starts empty.
function RecipeForm({ recipe, onSave, onClose }) {
  const [name, setName] = useState(recipe.name || "");
  const [category, setCategory] = useState(recipe.category || "");
  const [age, setAge] = useState(recipe.age || "");
  const [chef, setChef] = useState(recipe.chef || "");
  const [ingredients, setIngredients] = useState(recipe.ingredients || []);
  const [instructions, setInstructions] = useState(recipe.instructions || "");
  const [videoUrl, setVideoUrl] = useState(recipe.video_url || "");
  const [calories, setCalories] = useState(toText(recipe.calories));
  const [protein, setProtein] = useState(toText(recipe.protein));
  const [iron, setIron] = useState(toText(recipe.iron));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function toggleIngredient(item) {
    if (ingredients.includes(item)) {
      setIngredients(ingredients.filter((name) => name !== item));
    } else {
      setIngredients([...ingredients, item]);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      setError("Please enter a recipe name.");
      return;
    }
    if (category === "") {
      setError("Please choose a category.");
      return;
    }
    if (age === "") {
      setError("Please choose an age.");
      return;
    }
    if (ingredients.length === 0) {
      setError("Please choose at least one ingredient.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      await onSave({
        name: name.trim(),
        category: category,
        age: age,
        chef: chef,
        ingredients: ingredients,
        instructions: instructions,
        video_url: videoUrl.trim(),
        calories: toNumber(calories),
        protein: toNumber(protein),
        iron: toNumber(iron),
      });
    } catch (err) {
      // The form stays open, so nothing typed is lost
      setError(err.message);
      setSaving(false);
    }
  }

  // Starts as null, which shows nothing
  let errorLine = null;
  if (error) {
    errorLine = <p className="text-danger me-auto mb-0" role="alert">{error}</p>;
  }

  return (
    <Modal show onHide={onClose} size="lg" aria-labelledby="form-title">
      <form onSubmit={handleSubmit} noValidate>
        <Modal.Header closeButton>
          <Modal.Title as="h2" id="form-title">{recipe.id ? "Edit recipe" : "Add a recipe"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="mb-3">
            <label className="form-label" htmlFor="name">Recipe name</label>
            <input
              id="name"
              className="form-control"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="category">Category</label>
            <select
              id="category"
              className="form-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Choose a category</option>
              {CATEGORIES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="age">Age</label>
            <select
              id="age"
              className="form-select"
              value={age}
              onChange={(event) => setAge(event.target.value)}
            >
              <option value="">Choose an age</option>
              {AGES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="chef">Recipe by (optional)</label>
            <input
              id="chef"
              className="form-control"
              value={chef}
              onChange={(event) => setChef(event.target.value)}
            />
          </div>

          <fieldset className="mb-3">
            <legend className="fs-6">Ingredients</legend>
            {INGREDIENTS.map((name) => (
              <div className="form-check form-check-inline" key={name}>
                <input
                  type="checkbox"
                  id={"ingredient-" + name}
                  className="form-check-input"
                  checked={ingredients.includes(name)}
                  onChange={() => toggleIngredient(name)}
                />
                <label className="form-check-label" htmlFor={"ingredient-" + name}>{name}</label>
              </div>
            ))}
          </fieldset>

          <fieldset className="mb-3">
            <legend className="fs-6">Nutrition for one serving (optional)</legend>
            <div className="row g-2 align-items-end">
              <div className="col-4">
                <label className="form-label" htmlFor="calories">Calories</label>
                <input
                  id="calories"
                  className="form-control"
                  type="number"
                  min="0"
                  step="any"
                  value={calories}
                  onChange={(event) => setCalories(event.target.value)}
                />
              </div>
              <div className="col-4">
                <label className="form-label" htmlFor="protein">Protein (g)</label>
                <input
                  id="protein"
                  className="form-control"
                  type="number"
                  min="0"
                  step="any"
                  value={protein}
                  onChange={(event) => setProtein(event.target.value)}
                />
              </div>
              <div className="col-4">
                <label className="form-label" htmlFor="iron">Iron (mg)</label>
                <input
                  id="iron"
                  className="form-control"
                  type="number"
                  min="0"
                  step="any"
                  value={iron}
                  onChange={(event) => setIron(event.target.value)}
                />
              </div>
            </div>
          </fieldset>

          <div className="mb-3">
            <label className="form-label" htmlFor="instructions">Steps (optional)</label>
            <textarea
              id="instructions"
              className="form-control"
              rows={5}
              value={instructions}
              onChange={(event) => setInstructions(event.target.value)}
            />
          </div>

          <div>
            <label className="form-label" htmlFor="video">Link to the original video (optional)</label>
            <input
              id="video"
              className="form-control"
              type="url"
              placeholder="https://"
              value={videoUrl}
              onChange={(event) => setVideoUrl(event.target.value)}
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          {errorLine}
          <Button variant="light" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save recipe"}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}

export default RecipeForm;
