(() => {
  const cityInput = document.getElementById('city-input');
  const addBtn = document.getElementById('add-btn');
  const cityList = document.getElementById('city-list');
  const canvas = document.getElementById('overlap-canvas');
  const ctx = canvas.getContext('2d');

  let cities = [];

  // Add city
  addBtn.addEventListener('click', () => {
    const name = cityInput.value.trim();
    if (name) {
      cities.push(name);
      cityInput.value = '';
      renderCityList();
      renderOverlapGrid();
    }
  });

  // Enter key
  cityInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') addBtn.click();
  });

  // Render city list
  function renderCityList() {
    cityList.innerHTML = '';
    cities.forEach(city => {
      const li = document.createElement('li');
      li.textContent = city;
      cityList.appendChild(li);
    });
  }

  // Fetch RevvedUpCars data (public)
  async function fetchRevvedUpCars() {
    try {
      const response = await fetch('https://revvedupcars.com/developers');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      // Process data (example: show top car cost)
      console.log('RevvedUpCars data:', data);
      // For demo, we just log; could integrate into UI later
    } catch (err) {
      console.warn('Failed to fetch RevvedUpCars data:', err);
    }
  }

  // Load static Correios data
  async function loadCorreiosData() {
    try {
      const response = await fetch('data/correios.json');
      if (!response.ok) throw new Error('Failed to load Correios data');
      const data = await response.json();
      console.log('Correios data:', data);
      // Integrate data into UI (example: show shipment status)
    } catch (err) {
      console.warn('Failed to load Correios data:', err);
    }
  }

  // Render overlap grid on canvas
  function renderOverlapGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Simple grid: draw vertical lines for each city's timezone offset (placeholder)
    ctx.strokeStyle = '#4de1ff';
    ctx.lineWidth = 2;
    cities.forEach((_, i) => {
      const x = (i + 1) * (canvas.width / (cities.length + 1));
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    });
    // Add labels
    ctx.fillStyle = '#4de1ff';
    ctx.font = '12px var(--font-text)';
    cities.forEach((city, i) => {
      const x = (i + 1) * (canvas.width / (cities.length + 1));
      ctx.fillText(city, x - 20, canvas.height - 20);
    });
  }

  // Initial load
  fetchRevvedUpCars();
  loadCorreiosData();
  renderCityList();
  renderOverlapGrid();
})();