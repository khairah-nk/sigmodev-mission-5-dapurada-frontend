import Button from "react-bootstrap/Button";
import { AGES } from "../utils/categories";

// The orange part at the top of the page
function Header({
  age,
  loaded,
  message,
  isAdmin,
  onAgeChange,
  onAdminChange,
  onAdd,
  onPick,
}) {
  return (
    <header className="hero py-4">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-5">
          <div className="logo fs-3">Anak<span>Makan</span>Apa</div>
          <div className="d-flex align-items-center gap-3">
            <div className="form-check form-switch">
              <input
                type="checkbox"
                id="admin-switch"
                className="form-check-input"
                checked={isAdmin}
                onChange={(event) => onAdminChange(event.target.checked)}
              />
              <label className="form-check-label" htmlFor="admin-switch">Admin</label>
            </div>
            <Button variant="light" onClick={onAdd}>Add recipe</Button>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-md-8">
            <h1>Masak apa yang ada di dapur.</h1>
            <p className="fs-5 mt-3 mb-0">
              Baby and toddler food from what's in your kitchen. No added salt or sugar.
            </p>
            {/* The chosen age is dark, the others are white */}
            <div className="d-flex flex-wrap gap-2 mt-3" role="group" aria-label="Child's age">
              <Button
                variant={age === "" ? "dark" : "light"}
                aria-pressed={age === ""}
                onClick={() => onAgeChange("")}
              >
                All ages
              </Button>
              {AGES.map((name) => (
                <Button
                  key={name}
                  variant={age === name ? "dark" : "light"}
                  aria-pressed={age === name}
                  onClick={() => onAgeChange(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
            <Button className="mt-3" variant="dark" size="lg" onClick={onPick} disabled={!loaded}>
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
  );
}

export default Header;
