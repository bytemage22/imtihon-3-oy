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
  document.body.classList.add('dark-mode')
  document.querySelector('select').style.backgroundImage = 'url(../images/expand-more-white.svg)';
  document.querySelector('.search-icon').style.backgroundImage = 'url(../images/search.svg)';
  document.querySelector('.moon-icon').style.backgroundImage = 'url(../images/Path.svg)';
  isDarkMode = true;
}
function lightMode() {
  document.body.classList.remove('dark-mode')
  document.querySelector('select').style.backgroundImage = 'url(../images/expand-more.svg)';
  document.querySelector('.search-icon').style.backgroundImage = 'url(../images/icon-search-black.svg)';
  document.querySelector('.moon-icon').style.backgroundImage = 'url(../images/moon-icon.svg)';
  isDarkMode = false;
}
/* FETCH DATA */

async function getCountries(url, fun) {
  try {
    const response = await fetch(url);

    
    if (!response.ok) {
      throw new Error("Yuklaşda muammo yuzaga keldi");
    }
    
    const jsonData = await response.json();
    const data = jsonData.data;
    
    fun(data);
  } catch (error) {
    document.querySelector('.country-cards').innerHTML = "❌ Yuklaşda muammo yuzaga keldi";
    console.error(error);
  }
}

getCountries('https://countries-api-steel-theta.vercel.app/api/countries', updateUi);

function updateUi(countriesData) {
  let html = '';

  countriesData.forEach(country => {
    html += `
      <div class="card" data-code="${country.code}">
        <img src="${country.flag}" class="card-top">
        <div class="card-bottom">
          <h3>${country.name}</h3>
          <p><span class="bold-text">Population: </span> ${country.population.toLocaleString()}</p>
          <p><span class="bold-text">Region: </span> ${country.region}</p>
          <p><span class="bold-text">Capital: </span> ${country.capital}</p>
        </div>
      </div>
    `;
  });
  document.querySelector('.country-cards').innerHTML = html;
}

const inputElement = document.querySelector('input');
const selectElement = document.querySelector('select');

inputElement.addEventListener('keyup', () => {
  searchCountry();
});

function searchCountry() {
  const name = inputElement.value.toLowerCase();
  const region = selectElement.value;
  getCountries(`https://countries-api-steel-theta.vercel.app/api/countries?name=${name}&region=${region}`, updateUi);
};

selectElement.addEventListener('change', () => {
  searchCountry();
});

document.querySelector(".country-cards").addEventListener("click", (event) => {
  const card = event.target.closest(".card");

  if (!card) return;

  const countryCode = card.dataset.code;

  window.location.href = `../page.html?code=${countryCode}`;
});