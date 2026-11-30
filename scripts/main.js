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

async function getCountries(url) {
  try {
    const response = await fetch(url);
    if (!response) {
      throw new Error("Yuklaşda muammo yuzaga keldi.");
    } 
  } catch (error) {
       
  }
}

getCountries('youtube.com');