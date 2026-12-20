// ── Game Data ──
const ICONS = {
  snake: '🐍',
  water: '💧',
  gun:   '🔫'
};

const BEATS = {
  snake: 'water',
  water: 'gun',
  gun:   'snake'
};

const MESSAGES = {
  snake: {
    water: '🐍 Snake drinks the water! You win!',
    gun:   '🔫 Gun shoots the snake! You lose.',
    snake: '🤝 Both picked Snake — draw!'
  },
  water: {
    gun:   '💧 Water rusts the gun! You win!',
    snake: '🐍 Snake drinks the water! You lose.',
    water: '🤝 Both picked Water — draw!'
  },
  gun: {
    snake: '🔫 Gun shoots the snake! You win!',
    water: '💧 Water rusts the gun! You lose.',
    gun:   '🤝 Both picked Gun — draw!'
  }
};

// ── Game State ──
let scores  = { win: 0, draw: 0, lose: 0 };
let history = [];
let playing = false;

// ── Main Play Function ──
function play(choice) {
  if (playing) return;
  playing = true;

  // Highlight the selected button
  document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('btn-' + choice).classList.add('selected');

  const playerIcon = document.getElementById('player-icon');
  const cpuIcon    = document.getElementById('cpu-icon');
  const badge      = document.getElementById('result-badge');

  // Show player's choice immediately
  playerIcon.textContent = ICONS[choice];
  playerIcon.className   = 'arena-icon pop';

  // Computer "thinking" state
  cpuIcon.textContent = '⏳';
  cpuIcon.className   = 'arena-icon';
  badge.textContent   = 'Computer is thinking...';
  badge.className     = 'badge idle';

  // Reveal computer's choice after delay
  setTimeout(() => {
    const options = ['snake', 'water', 'gun'];
    const cpu = options[Math.floor(Math.random() * 3)];

    // Show CPU choice with pop animation
    cpuIcon.textContent = ICONS[cpu];
    cpuIcon.className   = 'arena-icon pop';

    // Determine outcome
    let outcome, cls, pill;
    if (BEATS[choice] === cpu) {
      outcome = 'win';
      cls     = 'win';
      pill    = 'w';
    } else if (BEATS[cpu] === choice) {
      outcome = 'lose';
      cls     = 'lose';
      pill    = 'l';
    } else {
      outcome = 'draw';
      cls     = 'draw';
      pill    = 'd';
    }

    // Shake the loser's icon
    if (outcome === 'win') {
      setTimeout(() => { cpuIcon.className    = 'arena-icon shake'; }, 100);
    }
    if (outcome === 'lose') {
      setTimeout(() => { playerIcon.className = 'arena-icon shake'; }, 100);
    }

    // Update score
    scores[outcome]++;
    const numEl = document.getElementById('s-' + outcome);
    numEl.textContent = scores[outcome];
    numEl.classList.remove('bump');
    void numEl.offsetWidth; // force reflow to restart animation
    numEl.classList.add('bump');

    // Show result message
    badge.textContent = MESSAGES[choice][cpu];
    badge.className   = 'badge ' + cls;

    // Save to history
    history.unshift({ choice, cpu, pill });
    if (history.length > 10) history.pop();
    renderHistory();

    playing = false;
  }, 750);
}

// ── Render History Pills ──
function renderHistory() {
  document.getElementById('history-section').style.display = 'block';
  document.getElementById('history-list').innerHTML = history
    .map((h, i) =>
      `<span class="history-pill ${h.pill}" title="Round ${history.length - i}">
        ${ICONS[h.choice]}${h.pill === 'w' ? '&gt;' : h.pill === 'l' ? '&lt;' : '='}${ICONS[h.cpu]}
      </span>`
    )
    .join('');
}

// ── Reset Game ──
function resetGame() {
  scores  = { win: 0, draw: 0, lose: 0 };
  history = [];

  ['win', 'draw', 'lose'].forEach(k => {
    document.getElementById('s-' + k).textContent = 0;
  });

  const playerIcon = document.getElementById('player-icon');
  const cpuIcon    = document.getElementById('cpu-icon');
  playerIcon.textContent = '🤔';
  cpuIcon.textContent    = '❓';
  playerIcon.className   = 'arena-icon';
  cpuIcon.className      = 'arena-icon';

  const badge       = document.getElementById('result-badge');
  badge.textContent = 'Choose your move below';
  badge.className   = 'badge idle';

  document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));

  document.getElementById('history-section').style.display = 'none';
  document.getElementById('history-list').innerHTML = '';
}

// ── Toggle Rules Panel ──
function toggleRules() {
  const panel = document.getElementById('rules-panel');
  panel.classList.toggle('open');
}
