import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { getThumbnail } from "../utils/helpers";
import Nutrition from "./Nutrition";

function RecipeCard({ recipe, missing, isAdmin, onView, onEdit, onDelete, onCooked, onAddMissing }) {
  const [saving, setSaving] = useState(false);
  const cooked = recipe.times_cooked > 0;
  const ready = missing.length === 0;
  const thumbnail = getThumbnail(recipe);

  // Turn the button off while saving, so a double click only counts once
  async function handleCooked() {
    setSaving(true);
    await onCooked();
    setSaving(false);
  }

  // The video's picture, or a bowl if there is no video
  let picture = <img src="/drawings/bowl.svg" alt="" />;
  if (thumbnail) {
    picture = <img className="photo" src={thumbnail} alt={"Video of " + recipe.name} />;
  }

  let status = <div className="status">Missing: {missing.join(", ")}</div>;
  if (ready) {
    status = <div className="status status-ready"><span className="me-2">✓</span>Ready to cook</div>;
  }

  // Each part below starts as null, which shows nothing.
  // The if fills it in when we need it.

  // Not every recipe has a chef
  let chefLine = null;
  if (recipe.chef) {
    chefLine = <p className="mb-1">By {recipe.chef}</p>;
  }

  let cookedLabel = null;
  if (cooked) {
    cookedLabel = <span className="cooked-label">🔥 Cooked</span>;
  }

  let cookButton = null;
  if (ready && !cooked) {
    cookButton = (
      <Button variant="primary" onClick={handleCooked} disabled={saving}>
        {saving ? "Saving..." : "I cooked this"}
      </Button>
    );
  }

  let groceryButton = null;
  if (!ready) {
    groceryButton = <Button variant="primary" onClick={onAddMissing}>Add to grocery list</Button>;
  }

  let adminButtons = null;
  if (isAdmin) {
    adminButtons = (
      <>
        <Button variant="light" onClick={onEdit}>Edit</Button>
        <Button variant="outline-danger" onClick={onDelete}>Delete</Button>
      </>
    );
  }

  return (
    <Card className="h-100">
      <div className={ready ? "card-pic orange" : "card-pic faded"}>
        {picture}
      </div>

      {status}

      <Card.Body className="d-flex flex-column">
        <div>
          <span className="tag tag-age">{recipe.age}</span>
        </div>

        <h4 className="fs-4 mt-2 mb-1">{recipe.name}</h4>
        {chefLine}
        <p className="mb-1">Category: {recipe.category}</p>
        <Nutrition recipe={recipe} />
        <p>{recipe.ingredients.join(", ")}</p>

        <div className="mt-auto d-flex flex-wrap gap-2">
          {cookedLabel}
          {cookButton}
          {groceryButton}
          <Button variant="light" onClick={onView}>View</Button>
          {adminButtons}
        </div>
      </Card.Body>
    </Card>
  );
}

export default RecipeCard;
