// ============================================================
// NexaMind — Dashboard Module
// ============================================================

const DashboardModule = (() => {
  // Global counters
  let stats = {
    messages: 0,
    workflows: 0,
    analyses: 0,
    goals: 0
  };

  const activityTypes = {
    chat: { color: '#6c63ff', label: 'AI Chat' },
    workflow: { color: '#00d4ff', label: 'Workflow' },
    analysis: { color: '#10b981', label: 'Data Analysis' },
    goal: { color: '#f59e0b', label: 'Goal Coach' }
  };

  function incrementStat(type) {
    if (type in stats) {
      stats[type]++;
      updateStatDisplay(type);
    }
  }

  function updateStatDisplay(type) {
    const map = {
      messages: 'dash-messages',
      workflows: 'dash-workflows',
      analyses: 'dash-analyses',
      goals: 'dash-goals'
    };
    const el = document.getElementById(map[type]);
    if (el) {
      animateCount(el, parseInt(el.textContent) || 0, stats[type]);
    }
  }

  function animateCount(el, from, to, duration = 400) {
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function addActivity(type, message) {
    const feed = document.getElementById('activity-feed');
    if (!feed) return;

    const info = activityTypes[type] || { color: '#6c63ff', label: type };
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const item = document.createElement('div');
    item.className = 'activity-item activity-new';
    item.innerHTML = `
      <span class="activity-dot" style="background:${info.color}"></span>
      <div class="activity-body">
        <span class="activity-action">${message}</span>
        <span class="activity-time">${timeStr}</span>
      </div>
    `;

    feed.insertBefore(item, feed.firstChild);

    // Remove animation class after animation
    setTimeout(() => item.classList.remove('activity-new'), 600);

    // Keep max 20 items
    const items = feed.querySelectorAll('.activity-item');
    if (items.length > 20) {
      items[items.length - 1].remove();
    }
  }

  function getStats() {
    return { ...stats };
  }

  function init() {
    // Animate initial hero stats on landing page
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      const target = parseInt(el.getAttribute('data-target'));
      setTimeout(() => animateCount(el, 0, target, 1200), 500);
    });
  }

  return { incrementStat, addActivity, getStats, init, animateCount };
})();
