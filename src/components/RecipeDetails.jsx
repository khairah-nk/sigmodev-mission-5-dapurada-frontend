import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { sendRequest } from "../services/api";
import { getAllergens } from "../utils/helpers";
import Nutrition from "./Nutrition";

function RecipeDetails({ id, onClose }) {
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  // Load this one recipe when the pop-up opens
  useEffect(() => {
    async function loadRecipe() {
      try {
        const data = await sendRequest("/recipes/" + id, "GET");
        setRecipe(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadRecipe();
  }, [id]);

  return (
    <Modal show onHide={onClose} centered aria-labelledby="details-title">
      <Modal.Header closeButton>
        <Modal.Title as="h2" id="details-title">{recipe ? recipe.name : "Recipe"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {error && <p role="alert">{error}</p>}
        {!recipe && !error && <p>Loading...</p>}

        {recipe && (
          <>
            {recipe.chef && <p className="mb-1">By {recipe.chef}</p>}
            <p className="mb-1">Age: {recipe.age}</p>
            <p className="mb-1">Category: {recipe.category}</p>
            <Nutrition recipe={recipe} />

            <h3 className="fs-5 mt-3">Ingredients</h3>
            <p>{recipe.ingredients.join(", ")}</p>
            {getAllergens(recipe).length > 0 && (
              <p>Common allergens: {getAllergens(recipe).join(", ")}</p>
            )}

            {recipe.instructions && (
              <>
                <h3 className="fs-5">Steps</h3>
                <p className="steps">{recipe.instructions}</p>
              </>
            )}

            {recipe.video_url && (
              <a href={recipe.video_url} target="_blank" rel="noreferrer">
                Watch the original video
              </a>
            )}
          </>
        )}
      </Modal.Body>
    </Modal>
  );
}

export default RecipeDetails;
