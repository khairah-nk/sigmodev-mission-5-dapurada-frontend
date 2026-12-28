import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import { sendRequest } from "../services/api";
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

  // Each part below starts as null, which shows nothing.
  // The if fills it in when we need it.

  let errorLine = null;
  if (error) {
    errorLine = <p role="alert">{error}</p>;
  }

  // No recipe yet and no error means we are still waiting
  let loadingText = null;
  if (!recipe && !error) {
    loadingText = <p>Loading...</p>;
  }

  // The recipe is null until it loads, so we check it first
  let chefLine = null;
  if (recipe && recipe.chef) {
    chefLine = <p className="mb-1">By {recipe.chef}</p>;
  }

  let steps = null;
  if (recipe && recipe.instructions) {
    steps = (
      <>
        <h3 className="fs-5">Steps</h3>
        <p className="steps">{recipe.instructions}</p>
      </>
    );
  }

  let videoLink = null;
  if (recipe && recipe.video_url) {
    videoLink = (
      <a href={recipe.video_url} target="_blank" rel="noreferrer">
        Watch the original video
      </a>
    );
  }

  let details = null;
  if (recipe) {
    details = (
      <>
        {chefLine}
        <p className="mb-1">Age: {recipe.age}</p>
        <p className="mb-1">Category: {recipe.category}</p>
        <Nutrition recipe={recipe} />

        <h3 className="fs-5 mt-3">Ingredients</h3>
        <p>{recipe.ingredients.join(", ")}</p>

        {steps}
        {videoLink}
      </>
    );
  }

  return (
    <Modal show onHide={onClose} centered aria-labelledby="details-title">
      <Modal.Header closeButton>
        <Modal.Title as="h2" id="details-title">{recipe ? recipe.name : "Recipe"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {errorLine}
        {loadingText}
        {details}
      </Modal.Body>
    </Modal>
  );
}

export default RecipeDetails;
