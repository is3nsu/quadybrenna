const activeClasses = ['bg-brand', 'text-black', 'shadow-lg', 'shadow-brand/20'];
const inactiveClasses = ['bg-zinc-900', 'text-zinc-400', 'border', 'border-zinc-800'];

export async function initQuadViewer() {
  const buttons = [...document.querySelectorAll('.quad-tab-btn')];
  const panel = document.querySelector('#quad-display');
  const imageElement = document.querySelector('#quad-display-image');
  const titleElement = document.querySelector('#quad-display-title');
  const badgeElement = document.querySelector('#quad-display-badge');
  const descriptionElement = document.querySelector('#quad-display-desc');
  const specsElement = document.querySelector('#quad-display-specs');

  if (!buttons.length || !titleElement) return;

  let fleetData;
  try {
    const response = await fetch('./data/fleet.json');
    if (!response.ok) throw new Error('Could not load fleet data');
    fleetData = await response.json();
  } catch (error) {
    console.error('Błąd ładowania floty:', error);
    return;
  }

  function renderSpecs(specs) {
    const rows = Object.entries(specs).map(([label, value]) => {
      const row = document.createElement('tr');
      row.className = 'hover:bg-zinc-900/50';

      const labelCell = document.createElement('th');
      labelCell.scope = 'row';
      labelCell.className = 'px-4 py-2.5 font-bold text-zinc-400 uppercase tracking-wider';
      labelCell.textContent = label;

      const valueCell = document.createElement('td');
      valueCell.className = 'px-4 py-2.5 text-right font-semibold text-white';
      valueCell.textContent = value;

      row.append(labelCell, valueCell);
      return row;
    });

    specsElement.replaceChildren(...rows);
  }

  function updateDisplay(key, animate = true) {
    const data = fleetData[key];
    if (!data) return;

    const render = () => {
      imageElement.src = data.image;
      imageElement.alt = data.title;
      titleElement.textContent = data.title;
      badgeElement.textContent = data.badge;
      descriptionElement.textContent = data.desc;
      renderSpecs(data.specs);
      imageElement.style.opacity = '1';
    };

    if (!animate) {
      render();
      return;
    }

    imageElement.style.opacity = '0.3';
    setTimeout(render, 150);
  }

  function selectTab(button, { focus = false } = {}) {
    buttons.forEach((currentButton) => {
      const isActive = currentButton === button;
      currentButton.classList.remove(...(isActive ? inactiveClasses : activeClasses));
      currentButton.classList.add(...(isActive ? activeClasses : inactiveClasses));
      currentButton.setAttribute('aria-selected', String(isActive));
      currentButton.tabIndex = isActive ? 0 : -1;
    });

    if (panel) panel.setAttribute('aria-labelledby', button.id);
    if (focus) button.focus();
    updateDisplay(button.dataset.quadKey);
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => selectTab(button));
    button.addEventListener('keydown', (event) => {
      const offsets = { ArrowRight: 1, ArrowLeft: -1 };
      let nextIndex;
      if (event.key in offsets) nextIndex = (index + offsets[event.key] + buttons.length) % buttons.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = buttons.length - 1;
      else return;

      event.preventDefault();
      selectTab(buttons[nextIndex], { focus: true });
    });
  });

  const initialButton = buttons.find((button) => button.getAttribute('aria-selected') === 'true') || buttons[0];
  updateDisplay(initialButton.dataset.quadKey, false);
}
