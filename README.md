# NutriTrack

NutriTrack to aplikacja do prowadzenia dziennika żywieniowego. Pozwala wyszukiwać produkty, dodawać je do posiłków i sprawdzać, ile kalorii oraz makroskładników spożywa się w ciągu dnia.

Dane produktów pobierane są z Open Food Facts. Dodane posiłki, cele żywieniowe i wybrany motyw zapisywane są w przeglądarce.

Aplikacja nie ma własnego backendu ani systemu kont użytkowników.

**Demo:** [Otwórz NutriTrack](https://nutritrack-liard-five.vercel.app/)

## Funkcje

### Dashboard
- Podsumowanie dziennej liczby kalorii.
- Informacje o ilości białka, węglowodanów i tłuszczów.
- Porównanie wyników z ustawionymi celami.
- Paski postępu i wykres makroskładników.
- Informacja o brakujących danych odżywczych.

### Produkty
- Wyszukiwanie produktów w bazie Open Food Facts.
- Wyświetlanie dostępnych wartości odżywczych na 100 g.
- Informacja o ładowaniu, błędach i braku wyników.
- Dodawanie produktów do dziennika.
- Możliwość podania gramatury i wyboru posiłku.

### Dziennik
- Lista produktów dodanych w ciągu dnia.
- Podział na pięć posiłków: śniadanie, drugie śniadanie, obiad, podwieczorek i kolację.
- Podsumowanie kalorii i makroskładników.
- Możliwość usuwania wpisów.
- Zachowanie zapisanych danych po odświeżeniu strony.

### Profil
- Ustawianie dziennego celu kalorii.
- Zmiana udziału procentowego makroskładników.
- Przeliczanie ilości makroskładników w gramach.
- Walidacja wprowadzanych wartości.
- Zmiana jasnego i ciemnego motywu.

## Wykorzystane technologie

| Technologia | Zastosowanie |
|---|---|
| React | Tworzenie interfejsu aplikacji |
| JavaScript | Logika aplikacji |
| Vite | Uruchamianie i budowanie projektu |
| React Router | Przełączanie między podstronami |
| Context API | Przechowywanie wspólnych danych |
| useReducer | Obsługa zmian w dzienniku |
| useState i useEffect | Zarządzanie stanem i efektami |
| useMemo | Ograniczenie zbędnych obliczeń |
| Recharts | Tworzenie wykresu |
| Open Food Facts API | Pobieranie danych produktów |
| Vitest i React Testing Library | Testowanie aplikacji |

## Uruchomienie projektu

Do uruchomienia projektu potrzebne są Node.js i npm.

1. Sklonuj repozytorium:

   ```bash
   git clone https://github.com/wojtekk00/Projekt-React-NutriTrack
   ```

2. Przejdź do folderu projektu:

   ```bash
   cd Projekt-React-NutriTrack
   ```

3. Zainstaluj zależności:

   ```bash
   npm install
   ```

4. Uruchom aplikację:

   ```bash
   npm run dev
   ```

5. Otwórz adres wyświetlony w terminalu. Domyślnie jest to `http://localhost:5173`.

### Dostępne polecenia

| Polecenie | Działanie |
|---|---|
| `npm run dev` | Uruchomienie aplikacji |
| `npm run build` | Przygotowanie wersji produkcyjnej |
| `npm run preview` | Podgląd wersji produkcyjnej |
| `npm run test -- --run` | Uruchomienie testów |
| `npm run lint` | Sprawdzenie kodu |

## Struktura projektu

```text
NutriTrack/
├── public/                 # ikony i pliki publiczne
├── src/
│   ├── assets/             # grafiki
│   ├── components/         # komponenty aplikacji
│   │   ├── CalorieCard.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Navbar.jsx
│   │   ├── NutritionChart.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── CalorieCard.test.jsx
│   │   └── ProgressBar.test.jsx
│   ├── context/            # wspólny stan aplikacji
│   │   ├── DiaryContext.jsx
│   │   ├── SettingsContext.jsx
│   │   └── ThemeContext.jsx
│   ├── hooks/
│   │   └── useDailyNutrition.js
│   ├── pages/              # główne widoki
│   │   ├── Dashboard.jsx
│   │   ├── Diary.jsx
│   │   ├── Products.jsx
│   │   └── Profile.jsx
│   ├── services/
│   │   └── foodService.js
│   ├── test/
│   │   └── setup.js
│   ├── utils/
│   │   ├── date.js
│   │   ├── date.test.js
│   │   ├── nutrition.js
│   │   └── nutrition.test.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Jak działa aplikacja?

Aplikacja jest podzielona na kilka części. Widoki znajdują się w folderze `pages`, a komponenty wykorzystywane w różnych miejscach w `components`.

Za wspólne dane odpowiadają konteksty znajdujące się w folderze `context`. Dzięki temu np. Dashboard i Dziennik mogą korzystać z tych samych wpisów bez przekazywania ich przez wiele poziomów komponentów.

### Przykład dodawania produktu

1. Użytkownik wyszukuje produkt w zakładce Produkty.
2. Aplikacja pobiera wyniki z Open Food Facts.
3. Użytkownik wybiera produkt, podaje gramaturę i wybiera posiłek.
4. Produkt trafia do dziennika.
5. Dane są zapisywane w `localStorage`.
6. Hook `useDailyNutrition` oblicza dzienne wartości odżywcze.
7. Wyniki są wyświetlane na Dashboardzie i w Dzienniku.

## Najważniejsze pliki

| Plik | Do czego służy |
|---|---|
| `App.jsx` | Ustawia ścieżki aplikacji i ładuje widoki |
| `main.jsx` | Uruchamia aplikację i ustawia konteksty |
| `DiaryContext.jsx` | Przechowuje wpisy dziennika |
| `SettingsContext.jsx` | Przechowuje cele żywieniowe |
| `ThemeContext.jsx` | Obsługuje jasny i ciemny motyw |
| `useDailyNutrition.js` | Oblicza dzienne spożycie kalorii i makro |
| `foodService.js` | Pobiera produkty z API |
| `nutrition.js` | Przelicza wartości odżywcze dla wybranej gramatury |
| `date.js` | Obsługuje daty |
| `ErrorBoundary.jsx` | Wyświetla ekran awaryjny w przypadku błędu renderowania |
| `CalorieCard.jsx` | Wyświetla wartość kalorii lub makroskładnika |
| `ProgressBar.jsx` | Pokazuje postęp realizacji celu |
| `NutritionChart.jsx` | Wyświetla wykres makroskładników |
| `Navbar.jsx` | Odpowiada za nawigację |

### Obliczanie wartości odżywczych

W pliku `nutrition.js` znajduje się funkcja `calculateNutrition`. Przelicza ona wartości podane dla 100 g produktu na ilość wybraną przez użytkownika.

Przykładowo, jeśli produkt ma 200 kcal na 100 g, a użytkownik dodaje 150 g, aplikacja obliczy 300 kcal.

Jeśli API nie udostępnia którejś wartości, aplikacja obsługuje brakujące dane zamiast traktować je automatycznie jako zero.

## Open Food Facts API

Do wyszukiwania produktów wykorzystuję API Open Food Facts.

Adres używanego endpointu:

`https://world.openfoodfacts.org/cgi/search.pl`

Aplikacja wysyła żądanie GET z nazwą produktu i pobiera wyniki w formacie JSON.

Wykorzystywane są między innymi:
- nazwa produktu;
- kod produktu;
- kalorie;
- białko;
- węglowodany;
- tłuszcze.

Wartości odżywcze są pobierane w przeliczeniu na 100 g, a następnie przeliczane na gramaturę wybraną przez użytkownika.

Dokumentacja API: [Open Food Facts API](https://openfoodfacts.github.io/openfoodfacts-server/api/)

API służy tylko do pobierania danych produktów. Wpisy dziennika i ustawienia nie są do niego wysyłane.

## Zapisywanie danych

Dane użytkownika są przechowywane w `localStorage` przeglądarki.

W projekcie wykorzystywane są trzy klucze:

| Klucz | Co przechowuje |
|---|---|
| `nutritrack-entries` | Produkty dodane do dziennika |
| `nutritrack-goals` | Cele kalorii i makroskładników |
| `nutritrack-theme` | Wybrany motyw |

Dzięki temu dane pozostają zapisane po zamknięciu lub odświeżeniu strony. Są jednak przypisane do konkretnej przeglądarki i urządzenia. Aplikacja nie synchronizuje ich z innymi urządzeniami.

## Testy

Do testowania wykorzystuję Vitest i React Testing Library.

Testy sprawdzają między innymi:
- przeliczanie kalorii i makroskładników dla różnych gramatur;
- obsługę brakujących danych;
- wyświetlanie wartości w komponencie `CalorieCard`;
- działanie paska postępu;
- obsługę lokalnej daty.

Testy można uruchomić poleceniem:

```bash
npm run test -- --run
```

Budowanie wersji produkcyjnej:

```bash
npm run build
```

## Podjęte decyzje

**Open Food Facts**

Wybrałem to API, ponieważ udostępnia dużą bazę produktów i pozwala uniknąć tworzenia własnej bazy od początku.

**localStorage**

Zdecydowałem się na lokalny zapis danych, ponieważ projekt nie wymaga własnego backendu. Dzięki temu dziennik i ustawienia pozostają zapisane po odświeżeniu strony.

Minusem tego rozwiązania jest brak synchronizacji między urządzeniami.

**Context API i useReducer**

Dziennik jest wykorzystywany w kilku widokach, dlatego przechowuję go we wspólnym kontekście. `useReducer` pozwala uporządkować operacje, takie jak dodawanie i usuwanie produktów.

**Lazy loading**

Widoki są ładowane dopiero wtedy, gdy użytkownik przechodzi do danej podstrony. Wykorzystuję do tego `lazy` i `Suspense` z Reacta.

## Ograniczenia projektu

- Aplikacja nie ma własnego backendu ani logowania.
- Dane są przechowywane tylko lokalnie.
- Wyszukiwanie produktów wymaga połączenia z Internetem.
- Kompletność informacji o produktach zależy od bazy Open Food Facts.
- Aplikacja nie uzupełnia automatycznie brakujących wartości odżywczych.
- Testy obejmują wybrane funkcje i komponenty, a nie wszystkie możliwe scenariusze.
- Error Boundary obsługuje błędy renderowania komponentów, ale nie zastępuje obsługi błędów API.

## Pomysły na dalszy rozwój

W przyszłości można rozbudować aplikację o:
- edycję dodanych produktów;
- przeglądanie dziennika z poprzednich dni;
- filtrowanie i sortowanie produktów;
- eksport danych;
- synchronizację danych po dodaniu backendu;
- dodatkowe testy integracyjne.

## Najtrudniejsze problemy podczas tworzenia

### Przechowywanie danych w różnych podstronach

Jednym z problemów było zapewnienie, żeby dane dodane w Dzienniku były widoczne również na Dashboardzie. Nie chciałem przekazywać ich ręcznie przez wiele komponentów.

Rozwiązałem to, wykorzystując Context API. Dzięki temu różne widoki mogą korzystać ze wspólnych danych.

### Przeliczanie wartości odżywczych

Produkty z Open Food Facts mają wartości odżywcze podane zazwyczaj na 100 g, a użytkownik może dodać dowolną gramaturę. Trzeba było więc przeliczać kalorie i makroskładniki dla wybranej ilości.

Wydzieliłem do tego funkcję `calculateNutrition` w pliku `nutrition.js`. Dodałem też obsługę brakujących wartości, żeby aplikacja nie traktowała ich automatycznie jako zera.

### Formularz ustawiania celów żywieniowych

Jednym z trudniejszych elementów było przygotowanie formularza, w którym użytkownik może ustawić dzienną liczbę kalorii i procentowy udział białka, węglowodanów oraz tłuszczów. Ważne było dla mnie, żeby te wartości były ze sobą zgodne.

Każdy makroskładnik dostarcza inną ilość kalorii: białko i węglowodany po 4 kcal na gram, a tłuszcze 9 kcal na gram. Na tej podstawie aplikacja przelicza procentowy udział makroskładników na ich ilość w gramach.

Dodatkowym wyzwaniem było automatyczne dostosowywanie pozostałych procentów po zmianie jednej wartości. Dzięki temu ich suma pozostaje równa 100%. Dodałem również walidację, która sprawdza poprawność wpisanych danych, oraz podgląd obliczonych wartości przed zapisaniem celów.

## Rozszerzanie aplikacji

### Dodanie nowej podstrony

1. Utwórz nowy plik w folderze `src/pages`.
2. Dodaj import widoku przez `lazy()` w `App.jsx`.
3. Dodaj nową trasę w `Routes`.
4. Jeśli widok ma być dostępny z menu, dodaj odpowiedni link w `Navbar.jsx`.

### Dodanie nowej operacji na dzienniku

1. Otwórz `DiaryContext.jsx`.
2. Dodaj odpowiednią akcję w reducerze.
3. Określ, w jaki sposób ma zmieniać się stan dziennika.
4. Wywołaj akcję przez `dispatch` w odpowiednim komponencie.
5. Sprawdź, czy nowa funkcja działa i dodaj test.

### Zmiana pobierania produktów

Kod odpowiedzialny za komunikację z Open Food Facts znajduje się w `src/services/foodService.js`. Dzięki temu zmiany dotyczące API można wprowadzać w jednym miejscu.

## Zrzuty ekranu

### Dashboard

![Dashboard](docs/screenshots/Dashboard.PNG)

### Produkty

![Produkty](docs/screenshots/Products.PNG)

### Dziennik

![Dziennik](docs/screenshots/Diary.PNG)

### Profil

![Profil](docs/screenshots/Profile.PNG)

### Widok mobilny

![Widok mobilny](docs/screenshots/MobilePreview.PNG)

### Tryb ciemny

![Tryb ciemny](docs/screenshots/DarkTheme.PNG)

## Autor

Wojciech Kozielski, 5pt
