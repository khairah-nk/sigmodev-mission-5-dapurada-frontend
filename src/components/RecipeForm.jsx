import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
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

  return (
    <Modal show onHide={onClose} size="lg" aria-labelledby="form-title">
      <Form onSubmit={handleSubmit} noValidate>
        <Modal.Header closeButton>
          <Modal.Title as="h2" id="form-title">{recipe.id ? "Edit recipe" : "Add a recipe"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Recipe name</Form.Label>
            <Form.Control value={name} onChange={(event) => setName(event.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3" controlId="category">
            <Form.Label>Category</Form.Label>
            <Form.Select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">Choose a category</option>
              {CATEGORIES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="age">
            <Form.Label>Age</Form.Label>
            <Form.Select value={age} onChange={(event) => setAge(event.target.value)}>
              <option value="">Choose an age</option>
              {AGES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="chef">
            <Form.Label>Recipe by (optional)</Form.Label>
            <Form.Control value={chef} onChange={(event) => setChef(event.target.value)} />
          </Form.Group>

          <fieldset className="mb-3">
            <legend className="fs-6">Ingredients</legend>
            {INGREDIENTS.map((item) => (
              <Form.Check
                inline
                key={item.name}
                id={"ingredient-" + item.name}
                label={item.name}
                checked={ingredients.includes(item.name)}
                onChange={() => toggleIngredient(item.name)}
              />
            ))}
          </fieldset>

          <fieldset className="mb-3">
            <legend className="fs-6">Nutrition for one serving (optional)</legend>
            <div className="row g-2 align-items-end">
              <Form.Group className="col-4" controlId="calories">
                <Form.Label>Calories</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="any"
                  value={calories}
                  onChange={(event) => setCalories(event.target.value)}
                />
              </Form.Group>
              <Form.Group className="col-4" controlId="protein">
                <Form.Label>Protein (g)</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="any"
                  value={protein}
                  onChange={(event) => setProtein(event.target.value)}
                />
              </Form.Group>
              <Form.Group className="col-4" controlId="iron">
                <Form.Label>Iron (mg)</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="any"
                  value={iron}
                  onChange={(event) => setIron(event.target.value)}
                />
              </Form.Group>
            </div>
          </fieldset>

          <Form.Group className="mb-3" controlId="instructions">
            <Form.Label>Steps (optional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              value={instructions}
              onChange={(event) => setInstructions(event.target.value)}
            />
          </Form.Group>

          <Form.Group controlId="video">
            <Form.Label>Link to the original video (optional)</Form.Label>
            <Form.Control
              type="url"
              placeholder="https://"
              value={videoUrl}
              onChange={(event) => setVideoUrl(event.target.value)}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          {error && <p className="text-danger me-auto mb-0" role="alert">{error}</p>}
          <Button variant="light" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save recipe"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default RecipeForm;
