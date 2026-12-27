import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { CATEGORIES } from "../categories";
import { INGREDIENTS } from "../ingredients";

// One form for both adding and editing.
// When adding, recipe is an empty object, so every input starts empty.
function RecipeForm({ recipe, onSave, onClose }) {
  const [name, setName] = useState(recipe.name || "");
  const [category, setCategory] = useState(recipe.category || "");
  const [chef, setChef] = useState(recipe.chef || "");
  const [ingredients, setIngredients] = useState(recipe.ingredients || []);
  const [instructions, setInstructions] = useState(recipe.instructions || "");
  const [videoUrl, setVideoUrl] = useState(recipe.video_url || "");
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
        chef: chef,
        ingredients: ingredients,
        instructions: instructions,
        video_url: videoUrl.trim(),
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

          <Form.Group className="mb-3" controlId="chef">
            <Form.Label>Chef (optional)</Form.Label>
            <Form.Control value={chef} onChange={(event) => setChef(event.target.value)} />
          </Form.Group>

          <fieldset className="mb-3">
            <legend className="fs-6">Ingredients</legend>
            {INGREDIENTS.map((item) => (
              <Form.Check
                inline
                key={item}
                id={"ingredient-" + item}
                label={item}
                checked={ingredients.includes(item)}
                onChange={() => toggleIngredient(item)}
              />
            ))}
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
