import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { INGREDIENTS } from "../utils/ingredients";

function Kitchen({ items, onAdd, onBought, onRemove }) {
  const [choice, setChoice] = useState("");

  const kitchen = items.filter((item) => item.status === "have");
  const groceries = items.filter((item) => item.status === "to_buy");

  // Only offer ingredients that are not in the kitchen yet
  const kitchenNames = kitchen.map((item) => item.name);
  const options = INGREDIENTS.filter((name) => !kitchenNames.includes(name));

  function handleSubmit(event) {
    event.preventDefault();
    if (choice === "") return;
    onAdd(choice);
    setChoice("");
  }

  // These start as null, which shows nothing
  let emptyKitchen = null;
  if (kitchen.length === 0) {
    emptyKitchen = <p>Peti kosong. Add your first ingredient.</p>;
  }

  let emptyGroceries = null;
  if (groceries.length === 0) {
    emptyGroceries = <p>Nothing to buy yet.</p>;
  }

  return (
    <div className="row g-3">
      <div className="col-md-7">
        <Card className="h-100">
          <Card.Body>
            <h2>In my kitchen</h2>

            <form className="d-flex gap-2 mb-3" onSubmit={handleSubmit}>
              <select
                className="form-select"
                aria-label="Choose an ingredient"
                value={choice}
                onChange={(event) => setChoice(event.target.value)}
              >
                <option value="">Choose an ingredient</option>
                {options.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <Button variant="primary" type="submit">Add</Button>
            </form>

            {emptyKitchen}

            <div className="d-flex flex-wrap gap-2">
              {kitchen.map((item) => (
                <span className="chip" key={item.id}>
                  {item.name}
                  <button aria-label={"Remove " + item.name} onClick={() => onRemove(item)}>×</button>
                </span>
              ))}
            </div>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-5">
        <Card className="h-100">
          <Card.Body>
            <h2>Grocery list</h2>
            {emptyGroceries}

            {groceries.map((item) => (
              <div className="d-flex align-items-center gap-2 mb-2" key={item.id}>
                <span className="me-auto">{item.name}</span>
                <Button variant="primary" size="sm" aria-label={"Bought " + item.name} onClick={() => onBought(item)}>
                  Bought
                </Button>
                <Button variant="light" size="sm" aria-label={"Remove " + item.name} onClick={() => onRemove(item)}>
                  Remove
                </Button>
              </div>
            ))}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default Kitchen;
