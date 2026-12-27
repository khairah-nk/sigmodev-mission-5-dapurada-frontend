import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { getAllergens, getDrawing, getThumbnail } from "../helpers";
import Nutrition from "./Nutrition";

function RecipeCard({ recipe, missing, onView, onEdit, onDelete, onCooked, onAddMissing }) {
  const ready = missing.length === 0;
  const allergens = getAllergens(recipe);
  const thumbnail = getThumbnail(recipe);

  return (
    <Card className="h-100">
      <div className={ready ? "card-pic orange" : "card-pic"}>
        {thumbnail ? (
          <img className="photo" src={thumbnail} alt={"Video of " + recipe.name} />
        ) : (
          <img src={getDrawing(recipe)} alt="" />
        )}
      </div>

      <Card.Body className="d-flex flex-column">
        <div className="d-flex flex-wrap gap-1">
          <span className="tag tag-age">{recipe.age}</span>
          {ready ? (
            <span className="tag tag-ready">Ready to cook</span>
          ) : (
            <span className="tag tag-need">Need {missing.join(", ")}</span>
          )}
        </div>

        <h3 className="fs-4 mt-2 mb-1">{recipe.name}</h3>
        {recipe.chef && <p className="mb-1">By {recipe.chef}</p>}
        <p className="mb-1">Category: {recipe.category}</p>
        <Nutrition recipe={recipe} />
        <p className="mb-1">{recipe.ingredients.join(", ")}</p>
        <p>{allergens.length > 0 && "Common allergens: " + allergens.join(", ")}</p>

        <div className="mt-auto d-flex flex-wrap gap-2">
          {ready ? (
            <Button variant="primary" onClick={onCooked}>I cooked this</Button>
          ) : (
            <Button variant="primary" onClick={onAddMissing}>Add to grocery list</Button>
          )}
          <Button variant="light" onClick={onView}>View</Button>
          <Button variant="light" onClick={onEdit}>Edit</Button>
          <Button variant="outline-danger" onClick={onDelete}>Delete</Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default RecipeCard;
