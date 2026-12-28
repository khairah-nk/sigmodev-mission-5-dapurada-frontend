import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import { sendRequest } from "./services/api";
import { CATEGORIES } from "./utils/categories";
import {
  filterRecipes,
  getMissing,
  getOtherRecipes,
  getReadyRecipes,
  pickRandom,
} from "./utils/helpers";
import Header from "./components/Header";
import Kitchen from "./components/Kitchen";
import RecipeCard from "./components/RecipeCard";
import RecipeDetails from "./components/RecipeDetails";
import RecipeForm from "./components/RecipeForm";
import Stamps from "./components/Stamps";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [age, setAge] = useState(""); // "" shows every age
  const [category, setCategory] = useState(""); // "" shows every category
  const [isAdmin, setIsAdmin] = useState(false); // true shows Edit and Delete
  const [selectedId, setSelectedId] = useState(null); // recipe open in the details pop-up
  const [formRecipe, setFormRecipe] = useState(null); // null = closed, {} = adding, recipe = editing

  // Things we can work out from the data. The functions are in helpers.js.
  const shownRecipes = filterRecipes(recipes, age, category);
  const readyRecipes = getReadyRecipes(shownRecipes, items);
  const otherRecipes = getOtherRecipes(shownRecipes, items);

  // Load everything once, when the page opens
  useEffect(() => {
    async function loadData() {
      try {
        const recipeData = await sendRequest("/recipes", "GET");
        const itemData = await sendRequest("/items", "GET");
        setRecipes(recipeData);
        setItems(itemData);
        setLoaded(true);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadData();
  }, []);

  // ---------- Recipes ----------

  // The form shows the error itself if this fails
  async function saveRecipe(values) {
    if (formRecipe.id) {
      const saved = await sendRequest("/recipes/" + formRecipe.id, "PATCH", values);
      setRecipes(recipes.map((recipe) => (recipe.id === saved.id ? saved : recipe)));
    } else {
      const saved = await sendRequest("/recipes", "POST", values);
      setRecipes([saved, ...recipes]);
      setAge("");
      setCategory(""); // show everything, so the new recipe is not hidden
    }
    setFormRecipe(null);
  }

  async function deleteRecipe(recipe) {
    if (!window.confirm("Delete " + recipe.name + "?")) return;

    try {
      await sendRequest("/recipes/" + recipe.id, "DELETE");
      setRecipes(recipes.filter((other) => other.id !== recipe.id));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function cookRecipe(recipe) {
    try {
      const saved = await sendRequest("/recipes/" + recipe.id + "/cooked", "PATCH");
      setRecipes(recipes.map((other) => (other.id === saved.id ? saved : other)));
      setMessage("Sedap! You cooked " + recipe.name + ".");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function pickRecipe() {
    if (readyRecipes.length === 0) {
      setMessage("Nothing is ready here. Add what's in your kitchen, or change the age or category.");
      return;
    }

    const random = pickRandom(readyRecipes);
    setMessage("Cook " + random.name + "!");
  }

  // ---------- Kitchen and grocery list ----------

  async function changeStatus(item, status) {
    try {
      const saved = await sendRequest("/items/" + item.id, "PATCH", { status: status });
      setItems(items.map((other) => (other.id === saved.id ? saved : other)));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function addToKitchen(name) {
    // If it is already on the grocery list, move it instead
    const found = items.find((item) => item.name === name);
    if (found) {
      changeStatus(found, "have");
      return;
    }

    try {
      const saved = await sendRequest("/items", "POST", { name: name, status: "have" });
      setItems([...items, saved]);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function addToGroceries(names) {
    const newItems = [];

    try {
      // Add them one at a time, and skip any that are already on the list
      for (const name of names) {
        const found = items.find((item) => item.name === name);
        if (!found) {
          const saved = await sendRequest("/items", "POST", { name: name, status: "to_buy" });
          newItems.push(saved);
        }
      }
      setMessage("Your grocery list is ready.");
      setError("");
    } catch (err) {
      setError(err.message);
    }

    setItems([...items, ...newItems]);
  }

  async function removeItem(item) {
    try {
      await sendRequest("/items/" + item.id, "DELETE");
      setItems(items.filter((other) => other.id !== item.id));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  // ---------- What the page shows ----------

  // Both groups of recipes use the same card
  function showCard(recipe) {
    const missing = getMissing(recipe, items);

    return (
      <div className="col-md-6 col-lg-4" key={recipe.id}>
        <RecipeCard
          recipe={recipe}
          missing={missing}
          isAdmin={isAdmin}
          onView={() => setSelectedId(recipe.id)}
          onEdit={() => setFormRecipe(recipe)}
          onDelete={() => deleteRecipe(recipe)}
          onCooked={() => cookRecipe(recipe)}
          onAddMissing={() => addToGroceries(missing)}
        />
      </div>
    );
  }

  // Each part below starts as null, which shows nothing.
  // The if fills it in when we need it.

  let errorBox = null;
  if (error) {
    errorBox = <Alert variant="danger">{error}</Alert>;
  }

  let loadingText = null;
  if (loading) {
    loadingText = <p>Loading recipes...</p>;
  }

  let emptyText = null;
  if (recipes.length === 0) {
    emptyText = (
      <>
        <p>No recipes yet. Add your first recipe.</p>
        <Button variant="primary" onClick={() => setFormRecipe({})}>Add recipe</Button>
      </>
    );
  }

  let noMatchText = null;
  if (recipes.length > 0 && shownRecipes.length === 0) {
    noMatchText = <p>No recipes for this age and category yet.</p>;
  }

  let readySection = null;
  if (readyRecipes.length > 0) {
    readySection = (
      <>
        <h3 className="mt-4 mb-3">
          <span className="me-2">✓</span>You can cook these now ({readyRecipes.length})
        </h3>
        <div className="row g-3">{readyRecipes.map(showCard)}</div>
      </>
    );
  }

  let otherSection = null;
  if (otherRecipes.length > 0) {
    otherSection = (
      <>
        <h3 className="mt-5 mb-3">
          You need to buy something first ({otherRecipes.length})
        </h3>
        <div className="row g-3">{otherRecipes.map(showCard)}</div>
      </>
    );
  }

  // The main part of the page, once the data has arrived
  let page = null;
  if (loaded) {
    page = (
      <>
        <Kitchen
          items={items}
          onAdd={addToKitchen}
          onBought={(item) => changeStatus(item, "have")}
          onRemove={removeItem}
        />

        <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mt-5 mb-3">
          <h2 className="mb-0">Recipes</h2>
          <select
            className="form-select w-auto"
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>

        {emptyText}
        {noMatchText}

        <p>
          Ages are only a guide. Try one new food at a time and watch for allergies. Take out
          every bone, cut food small, and always stay with your child while they eat. Not sure?
          Ask your doctor.
        </p>

        {readySection}
        {otherSection}
      </>
    );
  }

  let stampsSection = null;
  if (recipes.length > 0) {
    stampsSection = (
      <div className="stamps-section py-5 mt-4">
        <div className="container">
          <Stamps recipes={recipes} />
        </div>
      </div>
    );
  }

  let detailsPopup = null;
  if (selectedId) {
    detailsPopup = <RecipeDetails id={selectedId} onClose={() => setSelectedId(null)} />;
  }

  let formPopup = null;
  if (formRecipe) {
    formPopup = (
      <RecipeForm recipe={formRecipe} onSave={saveRecipe} onClose={() => setFormRecipe(null)} />
    );
  }

  return (
    <>
      <Header
        age={age}
        loaded={loaded}
        message={message}
        isAdmin={isAdmin}
        onAgeChange={setAge}
        onAdminChange={setIsAdmin}
        onAdd={() => setFormRecipe({})}
        onPick={pickRecipe}
      />

      <main className="container py-4">
        {errorBox}
        {loadingText}
        {page}
      </main>

      {stampsSection}
      {detailsPopup}
      {formPopup}
    </>
  );
}

export default App;
