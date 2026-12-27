import { useEffect, useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { sendRequest } from "./api";
import { AGES, CATEGORIES } from "./categories";
import { findBestBuy, getMissing, pickRandom } from "./helpers";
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
  const [selectedId, setSelectedId] = useState(null); // recipe open in the details pop-up
  const [formRecipe, setFormRecipe] = useState(null); // null = closed, {} = adding, recipe = editing

  // Show only the chosen age and category
  const shownRecipes = recipes
    .filter((recipe) => age === "" || recipe.age === age)
    .filter((recipe) => category === "" || recipe.category === category);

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
    // Only pick from the chosen age and category
    const ready = shownRecipes.filter((recipe) => getMissing(recipe, items).length === 0);

    if (ready.length === 0) {
      setMessage("Nothing is ready here. Add what's in your kitchen, or change the age or category.");
      return;
    }

    const random = pickRandom(ready);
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

  // ---------- Things we can work out from the data ----------

  const bestBuy = findBestBuy(shownRecipes, items);

  // Split the recipes into two groups: ready to cook, and missing something
  const readyRecipes = shownRecipes.filter((recipe) => getMissing(recipe, items).length === 0);

  // Recipes with the fewest missing ingredients come first
  const otherRecipes = shownRecipes
    .filter((recipe) => getMissing(recipe, items).length > 0)
    .sort((a, b) => getMissing(a, items).length - getMissing(b, items).length);

  // Both groups use the same card
  function showCard(recipe) {
    const missing = getMissing(recipe, items);

    return (
      <div className="col-md-6 col-lg-4" key={recipe.id}>
        <RecipeCard
          recipe={recipe}
          missing={missing}
          onView={() => setSelectedId(recipe.id)}
          onEdit={() => setFormRecipe(recipe)}
          onDelete={() => deleteRecipe(recipe)}
          onCooked={() => cookRecipe(recipe)}
          onAddMissing={() => addToGroceries(missing)}
        />
      </div>
    );
  }

  return (
    <>
      <header className="hero py-4">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div className="logo fs-3">Dapur<span>Ada</span></div>
            <Button variant="light" onClick={() => setFormRecipe({})}>Add recipe</Button>
          </div>

          <div className="row align-items-center">
            <div className="col-md-8">
              <h1>Anak makan apa hari ini?</h1>
              <p className="fs-5 mt-3 mb-0">
                Baby and toddler food from what's in your kitchen. No added salt or sugar.
              </p>
              <Form.Select
                className="w-auto mt-3"
                aria-label="How old is your child?"
                value={age}
                onChange={(event) => setAge(event.target.value)}
              >
                <option value="">How old is your child?</option>
                {AGES.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </Form.Select>
              {loaded && (
                <p className="fs-5 mt-3 mb-0">Recipes you can cook right now: {readyRecipes.length}</p>
              )}
              <Button className="mt-3" variant="dark" size="lg" onClick={pickRecipe} disabled={!loaded}>
                Pick for me
              </Button>
              <p className="logo fs-3 mt-3 mb-0" aria-live="polite">{message}</p>
            </div>
            <div className="col-md-4 text-center mt-4">
              <img src="/drawings/egg.svg" alt="" width="130" />
              <img src="/drawings/carrot.svg" alt="" width="100" />
            </div>
          </div>
        </div>
      </header>

      <main className="container py-4">
        {error && <Alert variant="danger">{error}</Alert>}
        {loading && <p>Loading recipes...</p>}

        {loaded && (
          <>
            <Kitchen
              items={items}
              onAdd={addToKitchen}
              onBought={(item) => changeStatus(item, "have")}
              onRemove={removeItem}
            />

            <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mt-5 mb-3">
              <h2 className="mb-0">Recipes</h2>
              <Form.Select
                className="w-auto"
                aria-label="Filter by category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">All categories</option>
                {CATEGORIES.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </Form.Select>
            </div>

            {recipes.length === 0 && (
              <>
                <p>No recipes yet. Add your first recipe.</p>
                <Button variant="primary" onClick={() => setFormRecipe({})}>Add recipe</Button>
              </>
            )}

            {recipes.length > 0 && shownRecipes.length === 0 && (
              <p>No recipes for this age and category yet.</p>
            )}

            <p>
              Ages are only a guide. Try one new food at a time and watch for allergies. Take out
              every bone, cut food small, and always stay with your child while they eat. Not sure?
              Ask your doctor.
            </p>

            {readyRecipes.length > 0 && (
              <>
                <h3 className="group-title ready mt-4 mb-3">
                  <span className="me-2">✓</span>You can cook these now ({readyRecipes.length})
                </h3>
                <div className="row g-3">{readyRecipes.map(showCard)}</div>
              </>
            )}

            {otherRecipes.length > 0 && (
              <>
                <h3 className="group-title mt-5 mb-3">
                  You need to buy something first ({otherRecipes.length})
                </h3>
                <div className="row g-3">{otherRecipes.map(showCard)}</div>
              </>
            )}
          </>
        )}
      </main>

      {bestBuy.name !== "" && (
        <section className="strip py-4">
          <div className="container d-flex flex-wrap gap-3 justify-content-between align-items-center">
            <h2 className="mb-0">
              Buy {bestBuy.name}.{" "}
              <span>Unlock {bestBuy.count} {bestBuy.count === 1 ? "recipe" : "recipes"}.</span>
            </h2>
            <Button variant="primary" onClick={() => addToGroceries([bestBuy.name])}>
              Add to grocery list
            </Button>
          </div>
        </section>
      )}

      {recipes.length > 0 && (
        <div className="container py-5">
          <Stamps recipes={recipes} />
        </div>
      )}

      {selectedId && <RecipeDetails id={selectedId} onClose={() => setSelectedId(null)} />}

      {formRecipe && (
        <RecipeForm recipe={formRecipe} onSave={saveRecipe} onClose={() => setFormRecipe(null)} />
      )}
    </>
  );
}

export default App;
