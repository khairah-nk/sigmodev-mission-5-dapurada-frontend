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

  // Not every recipe has a chef
  let chefLine = null;
  if (recipe.chef) {
    chefLine = <p className="mb-1">By {recipe.chef}</p>;
  }

  // Turn the button off while saving, so a double click only counts once
  async function handleCooked() {
    setSaving(true);
    await onCooked();
    setSaving(false);
  }

  return (
    <Card className="h-100">
      <div className={ready ? "card-pic orange" : "card-pic faded"}>
        {thumbnail ? (
          <img className="photo" src={thumbnail} alt={"Video of " + recipe.name} />
        ) : (
          <img src="/drawings/bowl.svg" alt="" />
        )}
      </div>

      {ready ? (
        <div className="status status-ready"><span className="me-2">✓</span>Ready to cook</div>
      ) : (
        <div className="status">Missing: {missing.join(", ")}</div>
      )}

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
          {cooked && <span className="cooked-label">🔥 Cooked</span>}
          {ready && !cooked && (
            <Button variant="primary" onClick={handleCooked} disabled={saving}>
              {saving ? "Saving..." : "I cooked this"}
            </Button>
          )}
          {!ready && (
            <Button variant="primary" onClick={onAddMissing}>Add to grocery list</Button>
          )}
          <Button variant="light" onClick={onView}>View</Button>
          {isAdmin && (
            <>
              <Button variant="light" onClick={onEdit}>Edit</Button>
              <Button variant="outline-danger" onClick={onDelete}>Delete</Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default RecipeCard;
