
import { useState } from "react";
import { searchProducts } from "../services/foodService";
import { useContext } from "react";
import { DiaryContext } from "../context/DiaryContext";
import { getLocalDateKey } from "../utils/date";

function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(100);
  const [selectedMeal, setSelectedMeal] = useState("Śniadanie");
  const [modalStep, setModalStep] = useState(1);

  const { dispatch } = useContext(DiaryContext);

  async function handleSearch(event) {
    event.preventDefault();

    if (!searchTerm.trim()) {
      setError("Wpisz nazwę produktu, którego szukasz.");
      setProducts([]);
      setHasSearched(false);
      return;
    }

    if (loading) return;

    setHasSearched(true);

    try {
      setLoading(true);
      setError("");
      setProducts([]);

      const results = await searchProducts(searchTerm);
      setProducts(results);
    } catch (error) {
      console.error("Błąd wyszukiwania:", error);
      setError(
        "Nie udało się pobrać produktów. Sprawdź połączenie i spróbuj ponownie."
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSelectProduct(product) {
    setSelectedProduct(product);
    setQuantity(100);
    setSelectedMeal("Śniadanie");
    setModalStep(1);
  }

  return (
    <main>
      <h1>Wyszukaj produkt</h1>

      <form className="products-search" onSubmit={handleSearch}>
        <label className="visually-hidden" htmlFor="product-search">
          Nazwa produktu
        </label>
        <input
          id="product-search"
          type="search"
          placeholder="Np. mleko, banan, jogurt..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Wyszukiwanie..." : "Szukaj"}
        </button>
      </form>

      <div aria-live="polite">
        {loading && <p>Wyszukiwanie produktów...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && hasSearched && products.length === 0 && (
          <p>Brak wyników. Spróbuj użyć innej nazwy produktu.</p>
        )}
      </div>

      <div className="products-list">
        {products.map((product, index) => (
          <div className="product-card" key={product.code || `${product.product_name || "produkt"}-${index}`}>
            <h3>{product.product_name || "Nieznany produkt"}</h3>

            <p>
              Kalorie:{" "}
              {product.nutriments?.["energy-kcal_100g"] ?? "Brak danych"}{" "}
              kcal / 100 g
            </p>

            <p>
              Białko: {product.nutriments?.proteins_100g ?? "Brak danych"} g
            </p>

            <p>
              Węglowodany:{" "}
              {product.nutriments?.carbohydrates_100g ?? "Brak danych"} g
            </p>

            <p>
              Tłuszcze: {product.nutriments?.fat_100g ?? "Brak danych"} g
            </p>

            <button onClick={() => handleSelectProduct(product)}>
              Dodaj do dziennika
            </button>
          </div>
        ))}
      </div>


      {selectedProduct && (
        <div className="modal-overlay">
          <div
            className="quantity-form"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-product-title"
          >
            {modalStep === 1 ? (
              <>
                <h2 id="add-product-title">Dodaj produkt do dziennika</h2>

                <h3>{selectedProduct.product_name || "Nieznany produkt"}</h3>

                <label htmlFor="quantity">Ilość w gramach:</label>

                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  step="any"
                  onChange={(event) => setQuantity(event.target.value)}
                />

                <p>Wybrano: {quantity || 0} g</p>

                <div className="modal-buttons">
                  <button
                    className="cancel-button"
                    onClick={() => {
                      setSelectedProduct(null);
                      setModalStep(1);
                    }}
                  >
                    Anuluj
                  </button>

                  <button
                    className="continue-button"
                    disabled={!Number.isFinite(Number(quantity)) || Number(quantity) <= 0}
                    onClick={() => setModalStep(2)}
                  >
                    Dalej
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>Wybierz posiłek</h2>

                <div className="meal-options">
                  {["Śniadanie", "Drugie śniadanie", "Obiad", "Podwieczorek", "Kolacja"].map(
                    (meal) => (
                      <button
                        key={meal}
                        className={selectedMeal === meal ? "meal-option active" : "meal-option"}
                        onClick={() => setSelectedMeal(meal)}
                      >
                        {meal}
                      </button>
                    )
                  )}
                </div>

                <div className="modal-buttons">
                  <button
                    className="cancel-button"
                    onClick={() => setModalStep(1)}
                  >
                    Wstecz
                  </button>

                  <button
                    className="continue-button"
                    disabled={!Number.isFinite(Number(quantity)) || Number(quantity) <= 0}
                    onClick={() => {
                      const numericQuantity = Number(quantity);

                      if (!Number.isFinite(numericQuantity) || numericQuantity <= 0) {
                        return;
                      }

                      const entry = {
                        id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
                        product: selectedProduct,
                        quantity: numericQuantity,
                        meal: selectedMeal,
                        date: getLocalDateKey(),
                      };

                      dispatch({
                        type: "ADD_ENTRY",
                        payload: entry,
                      });

                      setSelectedProduct(null);
                      setModalStep(1);
                    }}
                  >
                    Dodaj
                  </button>
                </div>
              </>
            )}
          </div>

        </div>
      )}

    </main>
  );
}

export default Products;
