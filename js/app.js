// DOM Elements
const searchInput = document.getElementById('searchInput');
const autocompleteList = document.getElementById('autocomplete');
const resultSection = document.getElementById('result');
const noResultSection = document.getElementById('noResult');
const enemyInfo = document.getElementById('enemyInfo');
const counterList = document.getElementById('counterList');
const championGrid = document.getElementById('championGrid');

// Riot CDN for champion images
const CDN_VERSION = '14.10.1';
const getChampionImageUrl = (engName) =>
  `https://ddragon.leagueoflegends.com/cdn/${CDN_VERSION}/img/champion/${engName}.png`;

let selectedIndex = -1;

// Initialize champion grid
function initGrid() {
  championGrid.innerHTML = ALL_CHAMPION_NAMES.map(name => {
    const champ = CHAMPION_DATA[name];
    return `
      <div class="grid-champ" data-name="${name}">
        <img src="${getChampionImageUrl(champ.engName)}" alt="${name}" loading="lazy">
        <span class="name">${name}</span>
      </div>
    `;
  }).join('');

  championGrid.addEventListener('click', (e) => {
    const gridChamp = e.target.closest('.grid-champ');
    if (gridChamp) {
      const name = gridChamp.dataset.name;
      searchInput.value = name;
      showCounter(name);
    }
  });
}

// Search & Autocomplete
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  selectedIndex = -1;

  if (!query) {
    hideAutocomplete();
    hideResult();
    championGrid.classList.remove('hidden');
    return;
  }

  const matches = ALL_CHAMPION_NAMES.filter(name => {
    const champ = CHAMPION_DATA[name];
    return name.includes(query) || champ.engName.toLowerCase().includes(query);
  });

  if (matches.length > 0) {
    showAutocomplete(matches);
  } else {
    hideAutocomplete();
  }
});

searchInput.addEventListener('keydown', (e) => {
  const items = autocompleteList.querySelectorAll('.autocomplete-item');
  if (!items.length) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
    updateSelection(items);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    selectedIndex = Math.max(selectedIndex - 1, 0);
    updateSelection(items);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (selectedIndex >= 0 && items[selectedIndex]) {
      const name = items[selectedIndex].dataset.name;
      searchInput.value = name;
      hideAutocomplete();
      showCounter(name);
    } else {
      // Try exact match
      const query = searchInput.value.trim();
      if (CHAMPION_DATA[query]) {
        showCounter(query);
      }
    }
  }
});

function updateSelection(items) {
  items.forEach((item, i) => {
    item.classList.toggle('selected', i === selectedIndex);
  });
}

function showAutocomplete(matches) {
  autocompleteList.innerHTML = matches.slice(0, 6).map(name => {
    const champ = CHAMPION_DATA[name];
    return `
      <div class="autocomplete-item" data-name="${name}">
        <img src="${getChampionImageUrl(champ.engName)}" alt="${name}">
        <span class="champ-name">${name}</span>
        <span class="champ-role">${champ.role}</span>
      </div>
    `;
  }).join('');

  autocompleteList.classList.add('active');

  autocompleteList.querySelectorAll('.autocomplete-item').forEach(item => {
    item.addEventListener('click', () => {
      const name = item.dataset.name;
      searchInput.value = name;
      hideAutocomplete();
      showCounter(name);
    });
  });
}

function hideAutocomplete() {
  autocompleteList.classList.remove('active');
  autocompleteList.innerHTML = '';
  selectedIndex = -1;
}

// Show counter result
function showCounter(champName) {
  const champ = CHAMPION_DATA[champName];
  if (!champ) {
    resultSection.classList.add('hidden');
    noResultSection.classList.remove('hidden');
    championGrid.classList.add('hidden');
    return;
  }

  noResultSection.classList.add('hidden');
  championGrid.classList.add('hidden');
  hideAutocomplete();

  enemyInfo.innerHTML = `
    <img src="${getChampionImageUrl(champ.engName)}" alt="${champ.name}">
    <div class="enemy-name">${champ.name}</div>
    <div class="enemy-role">${champ.role}</div>
    <div class="section-label">Counter Picks</div>
  `;

  counterList.innerHTML = champ.counters.map((counter, i) => `
    <div class="counter-card">
      <span class="rank rank-${i + 1}">${i + 1}</span>
      <img src="${getChampionImageUrl(counter.engName)}" alt="${counter.name}">
      <div class="info">
        <div class="counter-name">${counter.name}</div>
        <div class="counter-tip">${counter.tip}</div>
      </div>
      <div class="win-rate">${counter.winRate}%</div>
    </div>
  `).join('');

  resultSection.classList.remove('hidden');
}

function hideResult() {
  resultSection.classList.add('hidden');
  noResultSection.classList.add('hidden');
}

// Close autocomplete on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) {
    hideAutocomplete();
  }
});

// Init
initGrid();
searchInput.focus();
