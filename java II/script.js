const form = document.querySelector('#searchForm');
const input = document.querySelector('#countryCode');
const statusMessage = document.querySelector('#status');
const results = document.querySelector('#results');
const themeToggle = document.querySelector('#themeToggle');
let latestSearch = 0;

themeToggle.addEventListener('click', () => {
  const light = document.body.classList.toggle('light-theme');
  themeToggle.textContent = light ? 'Dark mode' : 'Light mode';
});

function displayCountry(country) {
  const card = document.createElement('article');
  card.className = 'country-card';

  const code = (country.alpha2Code || '').toLowerCase();
  const flagUrl = (country.flags && (country.flags.svg || country.flags.png)) ||
    (typeof country.flag === 'string' && country.flag.startsWith('https://') ? country.flag : '') ||
    (/^[a-z]{2}$/.test(code) ? 'https://flagcdn.com/w160/' + code + '.png' : '');
  const flag = document.createElement('div');
  flag.className = 'flag-display';
  const emoji = typeof country.flag === 'string' && !country.flag.startsWith('http')
    ? country.flag : '';
  flag.textContent = emoji;
  if (flagUrl) {
    const image = document.createElement('img');
    image.alt = 'Flag of ' + country.name;
    image.addEventListener('load', () => { flag.textContent = ''; flag.append(image); });
    image.addEventListener('error', () => {
      if (!emoji && /^[a-z]{2}$/.test(code)) {
        flag.textContent = String.fromCodePoint(...Array.from(code.toUpperCase(), c => 127397 + c.charCodeAt(0)));
      } else {
        flag.textContent = emoji || 'Flag unavailable';
      }
    }, { once: true });
    image.src = flagUrl;
  }
  card.append(flag);

  const title = document.createElement('h2');
  title.textContent = country.name;
  card.append(title);
  const details = document.createElement('dl');
  const rows = [
    ['Capital', country.capital],
    ['Region', country.region],
    ['Population', typeof country.population === 'number' ? country.population.toLocaleString() : null],
    ['Currency', (country.currencies || []).map(item => item.name).join(', ')],
    ['Languages', (country.languages || []).map(item => item.name).join(', ')]
  ];
  rows.forEach(([label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value || 'Unknown';
    row.append(term, description);
    details.append(row);
  });
  card.append(details);
  results.append(card);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const name = input.value.trim();
  const search = ++latestSearch;
  results.replaceChildren();
  if (!name) {
    statusMessage.textContent = 'Enter a country name.';
    return;
  }
  statusMessage.textContent = 'Searching…';
  try {
    const response = await fetch('https://countries.dev/name/' + encodeURIComponent(name));
    if (response.status === 404) throw new Error('Country not found. Check the spelling.');
    if (!response.ok) throw new Error('The country service is unavailable. Try again later.');
    const data = await response.json();
    if (search !== latestSearch) return;
    const countries = Array.isArray(data) ? data : [data];
    if (!countries.length) throw new Error('Country not found. Check the spelling.');
    countries.forEach(displayCountry);
    statusMessage.textContent = countries.length + (countries.length === 1 ? ' country found.' : ' countries found.');
  } catch (error) {
    if (search !== latestSearch) return;
    statusMessage.textContent = error instanceof TypeError
      ? 'Could not connect. Check your internet connection and try again.'
      : error.message;
  }
});
