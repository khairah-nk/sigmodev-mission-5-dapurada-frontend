import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import { INGREDIENTS } from "../utils/ingredients";

function Kitchen({ items, onAdd, onBought, onRemove }) {
  const [choice, setChoice] = useState("");

  const kitchen = items.filter((item) => item.status === "have");
  const groceries = items.filter((item) => item.status === "to_buy");

  // Only offer ingredients that are not in the kitchen yet
  const kitchenNames = kitchen.map((item) => item.name);
  const options = INGREDIENTS.filter((item) => !kitchenNames.includes(item.name));

  function handleSubmit(event) {
    event.preventDefault();
    if (choice === "") return;
    onAdd(choice);
    setChoice("");
  }

  return (
    <div className="row g-3">
      <div className="col-md-7">
        <Card className="h-100">
          <Card.Body>
            <h2>In my kitchen</h2>

            <Form className="d-flex gap-2 mb-3" onSubmit={handleSubmit}>
              <Form.Select
                aria-label="Choose an ingredient"
                value={choice}
                onChange={(event) => setChoice(event.target.value)}
              >
                <option value="">Choose an ingredient</option>
                {options.map((item) => (
                  <option key={item.name} value={item.name}>{item.name}</option>
                ))}
              </Form.Select>
              <Button variant="primary" type="submit">Add</Button>
            </Form>

            {kitchen.length === 0 && <p>Peti kosong. Add your first ingredient.</p>}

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
            {groceries.length === 0 && <p>Nothing to buy yet.</p>}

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
