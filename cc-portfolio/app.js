/**
 * Credit Card Portfolio Manager - Core Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM element bindings
  const cardForm = document.getElementById('card-form');
  const cardNameInput = document.getElementById('card-name');
  const cardLimitInput = document.getElementById('card-limit');
  const cardNetworkSelect = document.getElementById('card-network');
  const cardThemeSelect = document.getElementById('card-theme');
  const portfolioList = document.getElementById('portfolio-list');
  const totalLimitDisplay = document.getElementById('total-limit-display');

  // Scraped Card dynamic elements
  const scrapedCardSelect = document.getElementById('scraped-card-select');
  const scrapedDetailsBox = document.getElementById('scraped-details-box');
  const scrapedFeeVal = document.getElementById('scraped-fee-val');
  const scrapedBenefitsUl = document.getElementById('scraped-benefits-ul');
  const scrapedSourceLink = document.getElementById('scraped-source-link');

  // Validation message containers
  const nameError = document.getElementById('name-error');
  const limitError = document.getElementById('limit-error');

  // Application State
  let portfolio = [];
  let scrapedCardsList = [];

  // 1. Initialize and Load data
  function init() {
    loadPortfolio();
    renderPortfolio();
    loadScrapedCards();
  }

  // 2. Load portfolio from localStorage
  function loadPortfolio() {
    const rawData = localStorage.getItem('cc_portfolio_cards');
    try {
      portfolio = rawData ? JSON.parse(rawData) : [];
      if (!Array.isArray(portfolio)) {
        portfolio = [];
      }
    } catch (e) {
      console.error('Failed to parse portfolio data. Initializing to empty list.', e);
      portfolio = [];
    }
  }

  // 3. Load scraped card details from locally saved JSON
  async function loadScrapedCards() {
    try {
      const response = await fetch('scraped_cards.json');
      if (response.ok) {
        scrapedCardsList = await response.json();
        populateScrapedSelect();
      }
    } catch (e) {
      console.error('Failed to load scraped cards list.', e);
    }
  }

  // Populate scraped card options in the dropdown
  function populateScrapedSelect() {
    scrapedCardSelect.innerHTML = '<option value="">-- Select a card to auto-fill --</option>';
    scrapedCardsList.forEach(card => {
      const opt = document.createElement('option');
      opt.value = card.id;
      opt.textContent = `${card.bank} - ${card.name}`;
      scrapedCardSelect.appendChild(opt);
    });
  }

  // Handle scraped card dropdown selections
  scrapedCardSelect.addEventListener('change', () => {
    const selectedCardId = scrapedCardSelect.value;
    if (!selectedCardId) {
      scrapedDetailsBox.style.display = 'none';
      return;
    }

    const card = scrapedCardsList.find(c => c.id === selectedCardId);
    if (card) {
      // Auto-fill values
      cardNameInput.value = card.name;
      cardLimitInput.value = card.default_limit;
      cardNetworkSelect.value = card.network;
      cardThemeSelect.value = card.theme;

      // Populate and show details box
      scrapedFeeVal.textContent = card.fee;
      scrapedBenefitsUl.innerHTML = '';
      card.benefits.forEach(benefit => {
        const li = document.createElement('li');
        li.textContent = benefit;
        scrapedBenefitsUl.appendChild(li);
      });
      scrapedSourceLink.href = card.url;
      scrapedDetailsBox.style.display = 'flex';
    }
  });

  // 4. Save portfolio to localStorage
  function savePortfolio() {
    localStorage.setItem('cc_portfolio_cards', JSON.stringify(portfolio));
    updateTotalLimit();
  }

  // 5. Calculate and Update Total Portfolio Credit Limit (using Indian currency formatting)
  function updateTotalLimit() {
    const total = portfolio.reduce((sum, card) => sum + card.limit, 0);
    // Format limit to Indian Rupee formatting (Lakhs/Crores grouping)
    totalLimitDisplay.textContent = total.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  // 6. Render list of cards on the UI
  function renderPortfolio() {
    portfolioList.innerHTML = '';
    updateTotalLimit();

    if (portfolio.length === 0) {
      renderEmptyState();
      return;
    }

    portfolio.forEach(card => {
      const cardEl = createCardElement(card);
      portfolioList.appendChild(cardEl);
    });
  }

  // 7. Renders friendly empty state when portfolio is empty
  function renderEmptyState() {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = `
      <div class="empty-icon">💳</div>
      <h3>Your Portfolio is Empty</h3>
      <p>Add your Indian credit cards using the form to build your portfolio view.</p>
    `;
    portfolioList.appendChild(emptyState);
  }

  // 8. Helper to map network identifiers to printable labels (Indian variants)
  function getNetworkLabel(network) {
    const networks = {
      visa: 'Visa',
      mastercard: 'Mastercard',
      rupay: 'RuPay',
      amex: 'American Express'
    };
    return networks[network] || 'Card';
  }

  // 9. Create and structure the visual credit card DOM element
  function createCardElement(card) {
    const cardDiv = document.createElement('div');
    cardDiv.className = `cc-visual-card card-${card.theme}`;
    cardDiv.setAttribute('data-card-id', card.id);

    const formattedLimit = card.limit.toLocaleString('en-IN');

    cardDiv.innerHTML = `
      <div class="cc-visual-header">
        <span class="cc-visual-network">${getNetworkLabel(card.network)}</span>
        <span class="cc-visual-chip"></span>
      </div>
      <div class="cc-visual-body">
        <div class="cc-visual-bank">${escapeHTML(card.bank || 'Credit Card')}</div>
        <div class="cc-visual-name">${escapeHTML(card.name)}</div>
        ${card.fee ? `<div class="cc-visual-fee">Fee: ${escapeHTML(card.fee)}</div>` : ''}
      </div>
      <div class="cc-visual-footer">
        <div>
          <div class="cc-visual-limit-label">Limit</div>
          <div class="cc-visual-limit">₹${formattedLimit}</div>
        </div>
        <button class="cc-delete-btn" aria-label="Delete card" data-action="delete" data-card-id="${card.id}">&times;</button>
      </div>
    `;

    // Bind delete button handler
    const deleteBtn = cardDiv.querySelector('.cc-delete-btn');
    deleteBtn.addEventListener('click', () => {
      deleteCard(card.id, cardDiv);
    });

    return cardDiv;
  }

  // 10. Validation helper
  function validateInputs(name, limitStr) {
    let isValid = true;

    // Validate Name
    if (!name.trim()) {
      cardNameInput.parentElement.classList.add('invalid');
      nameError.textContent = 'Card name is required.';
      isValid = false;
    } else if (name.length > 50) {
      cardNameInput.parentElement.classList.add('invalid');
      nameError.textContent = 'Card name must be under 50 characters.';
      isValid = false;
    } else {
      cardNameInput.parentElement.classList.remove('invalid');
    }

    // Validate Limit
    const limit = parseFloat(limitStr);
    if (limitStr.trim() === '' || isNaN(limit)) {
      cardLimitInput.parentElement.classList.add('invalid');
      limitError.textContent = 'Credit limit must be a number.';
      isValid = false;
    } else if (limit < 0) {
      cardLimitInput.parentElement.classList.add('invalid');
      limitError.textContent = 'Credit limit cannot be negative.';
      isValid = false;
    } else {
      cardLimitInput.parentElement.classList.remove('invalid');
    }

    return isValid;
  }

  // 11. Handle Add Card submission
  cardForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = cardNameInput.value;
    const limitStr = cardLimitInput.value;
    const network = cardNetworkSelect.value;
    const theme = cardThemeSelect.value;

    if (!validateInputs(name, limitStr)) {
      return;
    }

    const limit = Math.floor(parseFloat(limitStr));

    // Capture bank and fee details if auto-filled from scraped data
    const selectedCardId = scrapedCardSelect.value;
    let bank = 'Credit Card';
    let fee = '';
    if (selectedCardId) {
      const matched = scrapedCardsList.find(c => c.id === selectedCardId);
      if (matched) {
        bank = matched.bank;
        fee = matched.fee;
      }
    }

    // Generate unique card entity
    const newCard = {
      id: crypto.randomUUID ? crypto.randomUUID() : 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      name: name.trim(),
      limit: limit,
      network: network,
      theme: theme,
      bank: bank,
      fee: fee
    };

    // Update state & UI
    portfolio.push(newCard);
    savePortfolio();
    
    // Clear empty state if adding first card
    const emptyStateEl = portfolioList.querySelector('.empty-state');
    if (emptyStateEl) {
      emptyStateEl.remove();
    }

    const cardEl = createCardElement(newCard);
    portfolioList.appendChild(cardEl);

    // Reset inputs
    cardForm.reset();
    scrapedDetailsBox.style.display = 'none';
  });

  // 12. Handle Delete Card with visual transition delay
  function deleteCard(id, cardElement) {
    // Add visual exit animation class
    cardElement.classList.add('card-exit');

    // Wait for transition duration (300ms) before modifying state and redrawing
    setTimeout(() => {
      portfolio = portfolio.filter(card => card.id !== id);
      savePortfolio();
      renderPortfolio();
    }, 300);
  }

  // Helper utility to escape HTML input injections
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // Start the application
  init();
});
