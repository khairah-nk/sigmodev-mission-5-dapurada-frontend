import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { getDrawing, getThumbnail } from "../helpers";

function RecipeCard({ recipe, missing, onView, onEdit, onDelete, onCooked, onAddMissing }) {
  const ready = missing.length === 0;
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
        <div>
          {ready ? (
            <span className="tag tag-ready">Ready to cook</span>
          ) : (
            <span className="tag tag-need">Need {missing.join(", ")}</span>
          )}
        </div>

        <h3 className="fs-4 mt-2 mb-1">{recipe.name}</h3>
        {recipe.chef && <p className="mb-1">By {recipe.chef}</p>}
        <p className="mb-1">Category: {recipe.category}</p>
        <p>{recipe.ingredients.join(", ")}</p>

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
