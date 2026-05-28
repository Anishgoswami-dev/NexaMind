// ============================================================
// NexaMind — Main App Controller
// ============================================================

// ===== PARTICLE BACKGROUND =====
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height, particles = [], mouseX = -1000, mouseY = -1000;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.hue = Math.random() > 0.5 ? 245 : 190; // purple or cyan
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > width) this.speedX *= -1;
      if (this.y < 0 || this.y > height) this.speedY *= -1;

      // Mouse interaction
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        this.x += dx * 0.01;
        this.y += dy * 0.01;
        this.opacity = Math.min(this.opacity + 0.02, 0.8);
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 65%, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(80, Math.floor(width * height / 15000));
  for (let i = 0; i < count; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - dist / 150) * 0.15;
          ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
})();

// ===== TOAST SYSTEM =====
let toastTimer = null;
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), duration);
}

// ===== TAB SWITCHING =====
const tabTitles = {
  dashboard: { title: 'Dashboard', subtitle: 'Welcome back — your AI assistant is ready' },
  chat: { title: 'AI Chat Assistant', subtitle: 'Context-aware intelligent conversations' },
  workflow: { title: 'Workflow Builder', subtitle: 'Design and run automation pipelines' },
  analyzer: { title: 'Data Analyzer', subtitle: 'AI-powered data insights and pattern detection' },
  goals: { title: 'Goal AI Coach', subtitle: 'Set goals and get AI-powered coaching' }
};

function switchTab(tab) {
  // Update sidebar nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.getAttribute('data-tab') === tab);
  });
  // Update tab panels
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tab}`);
  });
  // Update header
  const info = tabTitles[tab];
  if (info) {
    const titleEl = document.getElementById('page-title');
    const subtitleEl = document.getElementById('page-subtitle');
    if (titleEl) titleEl.textContent = info.title;
    if (subtitleEl) subtitleEl.textContent = info.subtitle;
  }
}

// ===== LANDING / APP TOGGLE =====
function launchApp() {
  const landing = document.getElementById('landing-page');
  const app = document.getElementById('main-app');
  if (landing) landing.classList.add('hidden');
  if (app) app.classList.remove('hidden');
  switchTab('dashboard');
  DashboardModule.addActivity('system', 'NexaMind app launched');
}

function goHome() {
  const landing = document.getElementById('landing-page');
  const app = document.getElementById('main-app');
  if (landing) landing.classList.remove('hidden');
  if (app) app.classList.add('hidden');
}

function scrollToFeatures() {
  const section = document.getElementById('features-section');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== GLOBAL SEARCH =====
function handleGlobalSearch(e) {
  if (e.key === 'Enter') {
    const input = document.getElementById('global-search');
    if (input && input.value.trim()) {
      ChatModule.sendMessage(input.value.trim());
      switchTab('chat');
      input.value = '';
      showToast('Sent to AI Chat');
    }
  }
}

// ===== GOAL MODULE =====
const GoalModule = (() => {
  let goals = [];
  let goalIdCounter = 0;
  let selectedPriority = 'high';
  let currentFilter = 'all';

  const coachingResponses = {
    business: [
      "💡 Break this goal into weekly revenue milestones. Track leading indicators like pipeline value and conversion rate — they predict revenue 3-4 weeks ahead.",
      "💡 Focus on your top 20% of customers who drive 80% of revenue. AI can identify these segments automatically.",
      "💡 Set up automated KPI dashboards that update daily. What gets measured gets managed — track growth weekly."
    ],
    productivity: [
      "💡 Use the 2-minute rule: if a task takes <2 minutes, do it now. Automate everything else with AI workflows.",
      "💡 Block 2 hours of 'deep work' daily with no meetings. This single change can boost output by 40%.",
      "💡 Identify your top 3 energy drains and delegate or automate them. Focus your energy on high-impact work."
    ],
    learning: [
      "💡 Apply the 70-20-10 rule: 70% hands-on practice, 20% from mentors, 10% from courses. Build something real to accelerate learning.",
      "💡 Schedule 30 minutes of learning daily at a consistent time. Consistency beats intensity for skill development.",
      "💡 Teach what you learn to someone else — it's the fastest way to solidify knowledge. Consider starting a blog or mentoring."
    ],
    health: [
      "💡 Start with tiny habits: 5-minute walk after lunch, 2 glasses of water before coffee. Small wins create momentum.",
      "💡 Track your energy levels throughout the day to find your peak performance hours. Schedule important work during those times.",
      "💡 Sleep quality impacts productivity more than any other factor. Aim for 7-8 hours and maintain a consistent sleep schedule."
    ],
    finance: [
      "💡 Automate savings with the pay-yourself-first rule: 20% of income to savings before expenses. Set up auto-transfers.",
      "💡 Track every expense for 30 days to find hidden 'money leaks.' Most people find 15-20% in unnecessary spending.",
      "💡 Diversify income sources — aim for at least 3 streams. AI tools can help identify freelance and passive income opportunities."
    ],
    team: [
      "💡 Run weekly 15-minute 1:1s with each team member. Frequency matters more than duration for trust-building.",
      "💡 Create a 'decision log' where team members document decisions autonomously. This reduces bottlenecks by 60%.",
      "💡 Celebrate small wins weekly. Teams that celebrate progress are 31% more productive (Harvard Business Review)."
    ]
  };

  function setPriority(priority) {
    selectedPriority = priority;
    document.querySelectorAll('.priority-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-priority') === priority);
    });
  }

  async function addGoal() {
    const titleInput = document.getElementById('goal-title');
    const categorySelect = document.getElementById('goal-category');
    const dateInput = document.getElementById('goal-date');

    const title = titleInput ? titleInput.value.trim() : '';
    if (!title) { showToast('Please enter a goal title!'); return; }

    const category = categorySelect ? categorySelect.value : 'business';
    const date = dateInput ? dateInput.value : '';
    const id = ++goalIdCounter;
    const btn = document.querySelector('.btn-add-goal');

    let coachingMsg = '';
    if (AIService.hasApiKey()) {
      try {
        if (btn) { btn.disabled = true; btn.innerHTML = 'Getting AI Coaching...'; }
        const prompt = `I have set a new goal: "${title}" in the category of "${category}". Please provide a short, actionable, 1-2 sentence coaching tip starting with 💡 to help me achieve this goal.`;
        coachingMsg = await AIService.generateContent(prompt);
      } catch(e) {
        coachingMsg = `💡 Using simulated coaching due to API error: ${e.message}`;
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Add Goal & Get AI Coaching`;
        }
      }
    } else {
      const coaching = coachingResponses[category] || coachingResponses.business;
      coachingMsg = coaching[Math.floor(Math.random() * coaching.length)];
    }

    const progress = Math.floor(Math.random() * 25); // Initial AI-estimated progress

    goals.push({
      id,
      title,
      category,
      date,
      priority: selectedPriority,
      progress,
      coaching: coachingMsg,
      completed: false,
      createdAt: new Date()
    });

    // Clear inputs
    if (titleInput) titleInput.value = '';
    if (dateInput) dateInput.value = '';

    renderGoals();

    DashboardModule.incrementStat('goals');
    DashboardModule.addActivity('goal', `New goal set: "${title}"`);
    showToast('Goal added with AI coaching!');
  }

  function completeGoal(id) {
    const goal = goals.find(g => g.id === id);
    if (goal) {
      goal.completed = !goal.completed;
      goal.progress = goal.completed ? 100 : Math.floor(Math.random() * 60 + 20);
      renderGoals();
      if (goal.completed) {
        DashboardModule.addActivity('goal', `Goal completed: "${goal.title}" 🎉`);
        showToast('Congratulations! Goal achieved! 🎉');
      }
    }
  }

  function deleteGoal(id) {
    goals = goals.filter(g => g.id !== id);
    renderGoals();
    showToast('Goal removed');
  }

  function filterGoals(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.textContent.toLowerCase() === filter);
    });
    renderGoals();
  }

  function renderGoals() {
    const list = document.getElementById('goals-list');
    const countBadge = document.getElementById('goals-count');
    if (!list) return;

    let filtered = goals;
    if (currentFilter === 'active') filtered = goals.filter(g => !g.completed);
    if (currentFilter === 'completed') filtered = goals.filter(g => g.completed);

    if (countBadge) countBadge.textContent = goals.length;

    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="goals-empty">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" opacity="0.25"><circle cx="12" cy="12" r="9" stroke="white" stroke-width="2"/><circle cx="12" cy="12" r="5" stroke="white" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="white"/></svg>
          <p>${currentFilter === 'all' ? 'No goals yet. Set your first goal<br/>and let AI coach you to success!' : `No ${currentFilter} goals found.`}</p>
        </div>
      `;
      return;
    }

    const priorityEmoji = { high: '🔴', medium: '🟡', low: '🟢' };
    const categoryLabels = {
      business: 'Business', productivity: 'Productivity', learning: 'Learning',
      health: 'Health', finance: 'Finance', team: 'Team'
    };

    list.innerHTML = filtered.map(goal => `
      <div class="goal-card ${goal.completed ? 'completed' : ''}" data-id="${goal.id}">
        <div class="goal-card-top">
          <div class="goal-info">
            <div class="goal-title">${goal.completed ? '✅ ' : ''}${goal.title}</div>
            <div class="goal-meta">
              <span class="goal-category">${categoryLabels[goal.category] || goal.category}</span>
              ${goal.date ? `<span class="goal-date">📅 ${new Date(goal.date).toLocaleDateString()}</span>` : ''}
              <span class="goal-priority">${priorityEmoji[goal.priority] || ''} ${goal.priority}</span>
            </div>
          </div>
          <div class="goal-card-actions">
            <button class="goal-complete-btn" onclick="GoalModule.completeGoal(${goal.id})" title="${goal.completed ? 'Reopen' : 'Complete'}">
              ${goal.completed ? '↩' : '✓'}
            </button>
            <button class="goal-delete-btn" onclick="GoalModule.deleteGoal(${goal.id})" title="Delete">✕</button>
          </div>
        </div>
        <div class="goal-progress-section">
          <div class="goal-progress-header">
            <span>Progress</span>
            <span>${goal.progress}%</span>
          </div>
          <div class="goal-progress-bar">
            <div class="goal-progress-fill" style="width:${goal.progress}%"></div>
          </div>
        </div>
        <div class="goal-ai-coaching">
          <span class="goal-ai-icon">🤖</span>
          <span><strong>NexaMind Coach:</strong> ${goal.coaching}</span>
        </div>
      </div>
    `).join('');
  }

  return { setPriority, addGoal, completeGoal, deleteGoal, filterGoals };
})();

// Global goal functions
function setPriority(p) { GoalModule.setPriority(p); }
function addGoal() { GoalModule.addGoal(); }
function filterGoals(f) { GoalModule.filterGoals(f); }

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  DashboardModule.init();

  // Set default goal date to 30 days from now
  const dateInput = document.getElementById('goal-date');
  if (dateInput) {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    dateInput.value = d.toISOString().split('T')[0];
  }
});

// ===== SETTINGS MODAL =====
function openSettingsModal() {
  const modal = document.getElementById('settings-modal');
  if (modal) {
    modal.classList.remove('hidden');
    const input = document.getElementById('api-key-input');
    if (input) input.value = AIService.getApiKey();
  }
}

function closeSettingsModal() {
  const modal = document.getElementById('settings-modal');
  if (modal) modal.classList.add('hidden');
}

function saveApiKey() {
  const input = document.getElementById('api-key-input');
  if (input) {
    AIService.setApiKey(input.value);
    showToast('API Key saved successfully!');
    closeSettingsModal();
    DashboardModule.addActivity('system', AIService.hasApiKey() ? 'Live AI mode enabled' : 'Simulated AI mode enabled');
  }
}
