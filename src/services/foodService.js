const API_URL = "https://world.openfoodfacts.org/cgi/search.pl";

export async function searchProducts(query) {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
        return [];
    }

    const params = new URLSearchParams({
        search_terms: normalizedQuery,
        json: "true",
        page_size: "10",
    });

    const response = await fetch(`${API_URL}?${params.toString()}`, {
        signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
        throw new Error(`Open Food Facts zwróciło status ${response.status}.`);
    }

    const data = await response.json();

    if (!Array.isArray(data.products)) {
        throw new Error("Otrzymano nieprawidłową odpowiedź z Open Food Facts.");
    }

    return data.products.filter(
        (product) => product && typeof product === "object"
    );
}
