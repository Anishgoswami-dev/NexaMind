// ============================================================
// NexaMind — Workflow Builder Module
// ============================================================

const WorkflowModule = (() => {
  let steps = [];
  let stepIdCounter = 0;
  let isRunning = false;

  const stepTemplates = {
    trigger: {
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/></svg>`,
      color: '#f59e0b',
      names: [
        'New Form Submission',
        'Incoming Email Received',
        'Scheduled Timer (Daily)',
        'Webhook Triggered',
        'New Customer Sign-up',
        'Payment Received',
        'API Request Received'
      ],
      descs: [
        'Fires when a new form is submitted on the site',
        'Activates when an incoming email hits the mailbox',
        'Runs automatically every day at the scheduled time',
        'Triggered by external webhook POST request',
        'Fires when a customer creates a new account',
        'Activates when a payment is confirmed',
        'Triggered by an incoming REST API call'
      ]
    },
    action: {
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
      color: '#6c63ff',
      names: [
        'Send Email Notification',
        'Update Database Record',
        'Call External API',
        'Generate AI Report',
        'Add to CRM Pipeline',
        'Process Payment',
        'Create Support Ticket'
      ],
      descs: [
        'Sends an automated email to the specified recipients',
        'Updates a record in the database with new values',
        'Makes a REST call to an external service',
        'Uses AI to generate a summary or report',
        'Adds a new entry to the CRM pipeline',
        'Processes and validates a payment transaction',
        'Creates a new ticket in the helpdesk system'
      ]
    },
    condition: {
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" stroke-width="2"/></svg>`,
      color: '#00d4ff',
      names: [
        'If Priority is High',
        'If Amount > $1000',
        'If Customer is VIP',
        'If Sentiment is Negative',
        'If Region is North America',
        'If Response Time > 24h',
        'If Lead Score > 80'
      ],
      descs: [
        'Checks if the item priority level is set to high',
        'Evaluates if the monetary value exceeds threshold',
        'Determines if the customer has VIP status',
        'Uses AI sentiment analysis to check negativity',
        'Filters by geographic region: North America',
        'Checks if response exceeds SLA threshold',
        'Evaluates if AI-scored lead quality passes cutoff'
      ]
    },
    notify: {
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
      color: '#10b981',
      names: [
        'Slack Notification',
        'SMS Alert to Manager',
        'Push Notification to App',
        'Dashboard Alert',
        'Teams Channel Message',
        'Email Digest Summary',
        'Webhook Callback'
      ],
      descs: [
        'Sends a formatted message to the Slack channel',
        'Delivers an SMS alert to the assigned manager',
        'Pushes a notification to the mobile app',
        'Shows an alert on the monitoring dashboard',
        'Posts a message to the Microsoft Teams channel',
        'Sends a compiled email digest to stakeholders',
        'Fires a webhook to a registered callback URL'
      ]
    }
  };

  function addStep(type) {
    const template = stepTemplates[type];
    if (!template) return;

    const idx = Math.floor(Math.random() * template.names.length);
    const id = ++stepIdCounter;

    const step = {
      id,
      type,
      name: template.names[idx],
      desc: template.descs[idx],
      color: template.color,
      icon: template.icon
    };

    steps.push(step);
    renderSteps();

    DashboardModule.incrementStat('workflows');
    DashboardModule.addActivity('workflow', `Added ${type} step: "${step.name}"`);
    showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} step added!`);
  }

  function removeStep(id) {
    steps = steps.filter(s => s.id !== id);
    renderSteps();
  }

  function moveStep(id, direction) {
    const idx = steps.findIndex(s => s.id === id);
    if (idx < 0) return;
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= steps.length) return;
    [steps[idx], steps[newIdx]] = [steps[newIdx], steps[idx]];
    renderSteps();
  }

  function renderSteps() {
    const container = document.getElementById('workflow-steps');
    const empty = document.getElementById('workflow-empty');
    if (!container) return;

    if (steps.length === 0) {
      container.innerHTML = '';
      if (empty) empty.style.display = 'flex';
      return;
    }

    if (empty) empty.style.display = 'none';

    container.innerHTML = steps.map((step, i) => `
      <div class="workflow-step" data-id="${step.id}">
        <div class="step-card" style="--step-color:${step.color}" id="step-card-${step.id}">
          <div class="step-icon">${step.icon}</div>
          <div class="step-body">
            <div class="step-type">${step.type}</div>
            <input class="step-name" value="${step.name}" onchange="WorkflowModule.renameStep(${step.id}, this.value)" />
            <div class="step-desc">${step.desc}</div>
          </div>
          <div class="step-actions">
            ${i > 0 ? `<button class="step-action-btn" onclick="WorkflowModule.moveStep(${step.id}, -1)" title="Move Up"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : ''}
            ${i < steps.length - 1 ? `<button class="step-action-btn" onclick="WorkflowModule.moveStep(${step.id}, 1)" title="Move Down"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : ''}
            <button class="step-action-btn step-delete" onclick="WorkflowModule.removeStep(${step.id})" title="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
          </div>
        </div>
        ${i < steps.length - 1 ? `<div class="step-connector" style="--step-color:${step.color}"></div><div class="step-connector-arrow">▼</div>` : ''}
      </div>
    `).join('');
  }

  function renameStep(id, name) {
    const step = steps.find(s => s.id === id);
    if (step) step.name = name;
  }

  function clearAll() {
    steps = [];
    renderSteps();
    const statusEl = document.getElementById('workflow-status');
    if (statusEl) {
      statusEl.textContent = 'Draft';
      statusEl.className = 'workflow-status';
    }
    showToast('Workflow cleared');
  }

  function clearLog() {
    const logBody = document.getElementById('workflow-log-body');
    if (logBody) logBody.innerHTML = '<span class="log-empty">Workflow log will appear here after running</span>';
  }

  function addLogEntry(message, type = 'info') {
    const logBody = document.getElementById('workflow-log-body');
    if (!logBody) return;
    const empty = logBody.querySelector('.log-empty');
    if (empty) empty.remove();

    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    entry.textContent = `[${now}] ${message}`;
    logBody.appendChild(entry);
    logBody.scrollTop = logBody.scrollHeight;
  }

  async function run() {
    if (isRunning || steps.length === 0) {
      if (steps.length === 0) showToast('Add workflow steps first!');
      return;
    }

    isRunning = true;
    const statusEl = document.getElementById('workflow-status');
    const runBtn = document.getElementById('run-workflow-btn');
    if (statusEl) { statusEl.textContent = 'Running'; statusEl.className = 'workflow-status running'; }
    if (runBtn) runBtn.disabled = true;

    clearLog();
    addLogEntry('Workflow execution started', 'info');
    DashboardModule.addActivity('workflow', 'Workflow execution started');

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const card = document.getElementById(`step-card-${step.id}`);
      if (card) card.classList.add('step-running');

      addLogEntry(`Running [${step.type.toUpperCase()}]: ${step.name}`, 'info');

      // Simulate execution time
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));

      if (card) {
        card.classList.remove('step-running');
        card.classList.add('step-done');
      }

      addLogEntry(`✓ Completed [${step.type.toUpperCase()}]: ${step.name}`, 'success');
    }

    addLogEntry('Workflow execution completed successfully!', 'success');
    addLogEntry(`Total steps executed: ${steps.length}`, 'info');

    if (statusEl) { statusEl.textContent = 'Completed'; statusEl.className = 'workflow-status running'; }
    if (runBtn) runBtn.disabled = false;
    isRunning = false;

    DashboardModule.addActivity('workflow', `Workflow completed — ${steps.length} steps executed`);
    showToast('Workflow executed successfully! ✓');

    // Reset step visuals after a delay
    setTimeout(() => {
      steps.forEach(step => {
        const card = document.getElementById(`step-card-${step.id}`);
        if (card) card.classList.remove('step-done');
      });
    }, 3000);
  }

  return { addStep, removeStep, moveStep, renameStep, clearAll, clearLog, run };
})();

// Global functions
function addWorkflowStep(type) { WorkflowModule.addStep(type); }
function runWorkflow() { WorkflowModule.run(); }
function clearWorkflow() { WorkflowModule.clearAll(); }
function clearLog() { WorkflowModule.clearLog(); }
