/* DARK MODE */
let isDarkMode = JSON.parse(localStorage.getItem('isDarkMode')) || false;

if (isDarkMode) {
  darkMode();
} else {
  lightMode();
}

document.querySelector('.toggle-button').addEventListener('click', () => {
  if (document.body.classList.contains('dark-mode')) {
    lightMode();
  } else {
    darkMode();
  }

  localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
});

function darkMode() {
  document.body.classList.add('dark-mode');
  document.querySelector('.moon-icon').style.backgroundImage = 'url(../images/Path.svg)';
}

function lightMode() {
  document.body.classList.remove('dark-mode');
  document.querySelector('.moon-icon').style.backgroundImage = 'url(../images/moon-icon.svg)';
}

const params = new URLSearchParams(window.location.search);
const countryCode = params.get("code");

let allCountries = [];

// FETCH ALL COUNTRIES
async function getAll() {
  try {
    const response = await fetch(
      "https://countries-api-steel-theta.vercel.app/api/countries/"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch countries");
    }

    const result = await response.json();
    allCountries = result.data;

  } catch (error) {
    console.error(error);
    throw error;
  }
}

// FETCH SELECTED COUNTRY
async function getCountry() {
  try {
    const response = await fetch(
      `https://countries-api-steel-theta.vercel.app/api/countries/${encodeURIComponent(countryCode)}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch country");
    }

    const result = await response.json();
    return result.data;

  } catch (error) {
    console.error(error);
    throw error;
  }
}

// GENERATE COUNTRY HTML
function generateHTML(country) {

  // CURRENCIES
  const currenciesHTML = country.currencies?.length
    ? country.currencies.map(currency => `
        <span>${currency.name}</span>
      `).join(", ")
    : "No currencies available";

  // LANGUAGES
  const languagesHTML = country.languages?.length
    ? country.languages.map(language => `
        <span>${language}</span>
      `).join(", ")
    : "No languages available";

  // BORDER COUNTRIES
  const bordersHTML = country.borders?.length
    ? country.borders.map(code => {

        const borderingCountry = allCountries.find(
          item => item.alpha3Code === code
        );

        return `
          <div class="card-border">
            ${borderingCountry ? borderingCountry.name : code}
          </div>
        `;

      }).join("")
    : "<span>No bordering countries</span>";

  // INSERT HTML
  document.querySelector(".info-wrapper").innerHTML = `
    <img
      src="${country.flag}"
      class="country-flag"
      alt="${country.name} flag"
    >

    <div class="country-info">

      <h2>${country.name}</h2>

      <div class="details">

        <div class="detalis__left">

          <p>
            <span>Native name:</span>
            ${country.nativeName ?? "N/A"}
          </p>

          <p>
            <span>Population:</span>
            ${country.population.toLocaleString()}
          </p>

          <p>
            <span>Region:</span>
            ${country.region ?? "N/A"}
          </p>

          <p>
            <span>Sub Region:</span>
            ${country.subregion ?? "N/A"}
          </p>

          <p>
            <span>Capital:</span>
            ${country.capital ?? "N/A"}
          </p>

        </div>

        <div class="detalis__right">

          <p>
            <span>Top Level Domain:</span>
            .${country.code.toLowerCase()}
          </p>

          <p>
            <span>Currencies:</span>
            ${currenciesHTML}
          </p>

          <p>
            <span>Languages:</span>
            ${languagesHTML}
          </p>

        </div>

      </div>

      <div class="border-countries">

        <p>Border Countries:</p>

        <div class="border-cards">
          ${bordersHTML}
        </div>

      </div>

    </div>
  `;
}

// INITIALIZE
async function init() {
  try {

    if (!countryCode) {
      throw new Error("Country code is missing from URL");
    }

    // First fetch all countries
    await getAll();

    // Then fetch selected country
    const country = await getCountry();

    // Finally generate HTML
    generateHTML(country);

  } catch (error) {
    console.error(error);

    document.querySelector(".info-wrapper").textContent =
      "Unable to load country information.";
  }
}

init();
