// ============================================================
// NexaMind — AI Chat Module
// ============================================================

const ChatModule = (() => {
  const AI_NAME = 'NexaMind AI';
  const TYPING_DELAY_MIN = 800;
  const TYPING_DELAY_MAX = 2000;

  // Knowledge base for intelligent responses
  const knowledge = {
    greetings: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'howdy', 'greetings'],
    farewell: ['bye', 'goodbye', 'see you', 'later', 'take care'],
    thanks: ['thank', 'thanks', 'appreciate', 'grateful'],
    about: ['what are you', 'who are you', 'tell me about', 'what is nexamind', 'what can you do'],
    automation: ['automate', 'automation', 'workflow', 'pipeline', 'process', 'trigger', 'schedule'],
    sales: ['sales', 'revenue', 'crm', 'leads', 'conversion', 'pipeline', 'prospects'],
    support: ['support', 'customer service', 'helpdesk', 'tickets', 'queries', 'complaints'],
    ai: ['ai', 'artificial intelligence', 'machine learning', 'nlp', 'chatbot', 'model'],
    productivity: ['productivity', 'efficiency', 'team', 'collaboration', 'tools', 'remote'],
    data: ['data', 'analytics', 'insights', 'metrics', 'kpi', 'dashboard', 'report', 'analyze'],
    startup: ['startup', 'scale', 'growth', 'funding', 'mvp', 'launch', 'business'],
    strategy: ['strategy', 'plan', 'roadmap', 'goal', 'objective', 'vision'],
  };

  const responses = {
    greetings: [
      "Hello! I'm NexaMind AI, your intelligent business assistant. I'm ready to help you with workflow automation, data analysis, strategy, and much more. What would you like to explore today?",
      "Hey there! Great to have you here. NexaMind is at your service. Whether you need help with business automation, AI strategy, or data insights — I've got you covered. What's on your mind?",
      "Welcome! I'm NexaMind, built to supercharge your productivity with AI. Ask me anything about business automation, sales strategy, team productivity, or data analysis!"
    ],
    farewell: [
      "Goodbye! NexaMind is always here whenever you need intelligent assistance. Have a productive day! 🚀",
      "Take care! Remember, your AI-powered workflow assistant is just a click away. Come back anytime!",
      "See you soon! NexaMind will be here, ready to help you automate, analyze, and achieve more. 👋"
    ],
    thanks: [
      "You're very welcome! That's exactly what NexaMind is here for — to make your work smarter and more efficient. Is there anything else I can help you with?",
      "Happy to help! If you have more questions or need deeper insights on any topic, feel free to ask. I'm here for you!",
      "Glad I could assist! Don't hesitate to come back with any other questions. Your success is NexaMind's mission."
    ],
    about: [
      `I'm **NexaMind AI** — an intelligent workflow and decision assistant built for the FlowZint AI Hackathon 2026 (Open Innovation category). 

Here's what I can do for you:
• 🤖 **Answer questions** on business, AI, automation, and strategy
• ⚙️ **Guide workflow automation** — help design intelligent pipelines
• 📊 **Provide data insights** — help interpret your business metrics
• 🎯 **Coach you on goals** — AI-powered recommendations for success
• 💡 **Brainstorm solutions** to real-world business problems

I'm designed to replace 3-5 separate tools, giving you one unified intelligent platform. What challenge can I help you tackle today?`,
    ],
    automation: [
      `Great question on automation! Here's a strategic framework to automate your business processes with AI:

**1. Identify High-Value Workflows:**
   • Repetitive data entry → Use RPA + AI
   • Email responses → AI-powered auto-replies
   • Lead qualification → ML-based scoring models

**2. Build Trigger-Based Pipelines:**
   • Time triggers (daily reports, weekly summaries)
   • Event triggers (new lead, support ticket)
   • Condition triggers (if revenue drops > 10%, alert team)

**3. AI-Powered Decision Points:**
   • Route tasks intelligently based on priority
   • Auto-escalate critical issues
   • Predictive action recommendations

**Tools to use:** Zapier for no-code, n8n for open-source, or NexaMind's Workflow Builder for visual automation right here.

Want me to help design a specific automation workflow for your use case?`,

      `Automation is the key to scalable business growth. Here's my AI-driven approach:

**Smart Automation Stack:**
• **Input Layer:** Webhooks, APIs, scheduled triggers
• **Processing Layer:** AI models for classification, extraction, decision-making
• **Output Layer:** Notifications, database updates, external API calls

**Quick Wins to Automate First:**
1. Customer onboarding sequences (saves ~5 hours/week)
2. Invoice generation & payment reminders (saves ~3 hours/week)
3. Social media scheduling (saves ~4 hours/week)
4. Report generation (saves ~6 hours/week)

This alone could save your team 18+ hours weekly. That's 936 hours per year!

Use NexaMind's Workflow Builder to map these out visually. Want to start with one?`
    ],
    sales: [
      `Supercharging sales with AI — here's a comprehensive strategy:

**AI-Powered Sales Pipeline:**

🎯 **Lead Generation:**
• Use AI chatbots on your website to capture and qualify leads 24/7
• LinkedIn automation with personalized outreach (AI-written messages)
• Predictive analytics to identify high-intent prospects

📊 **Lead Scoring:**
• Train ML models on historical conversion data
• Score leads: Behavior + Demographics + Engagement = AI Score
• Auto-route hot leads to your best sales reps

🔄 **Follow-up Automation:**
• AI-driven email sequences personalized per lead
• Automatic meeting scheduling via AI assistants
• Smart reminders triggered by lead behavior

📈 **Forecasting:**
• Use AI to predict monthly revenue with 85%+ accuracy
• Identify at-risk deals before they churn
• Recommend best next actions for each deal

Want me to help build a specific part of this sales automation stack?`,
    ],
    support: [
      `Building an AI-powered customer support system is one of the highest ROI investments. Here's how:

**Tiered AI Support Architecture:**

🤖 **Tier 1 — AI Chatbot (handles 60-70% of queries):**
• FAQ automation using NLP
• Order status, account info, basic troubleshooting
• Available 24/7, responds in <2 seconds

🧠 **Tier 2 — AI-Assisted Human Agents:**
• AI suggests responses to agents in real-time
• Sentiment analysis to detect frustrated customers
• Auto-fill forms, ticket categorization

👨‍💼 **Tier 3 — Expert Escalation:**
• Complex technical issues requiring human judgment
• High-value customer complaints (VIP detection)

**Key Metrics to Track:**
• First Response Time (target: <30 seconds with AI)
• Resolution Rate (target: 70%+ automated)
• CSAT Score (target: 4.5+/5)
• Cost per ticket (typically drops 40-60% with AI)

Which tier would you like to implement first?`,
    ],
    ai: [
      `AI is transforming every industry. Here's what's most impactful for businesses right now:

**Top AI Technologies to Leverage:**

1. **Large Language Models (LLMs):** ChatGPT, Claude, Gemini for content, code, analysis
2. **Computer Vision:** Automate visual inspection, document processing
3. **Predictive Analytics:** Forecast sales, churn, demand with 85%+ accuracy
4. **NLP/Conversational AI:** Build chatbots, sentiment analysis, voice assistants
5. **AI Agents:** Autonomous systems that complete multi-step tasks

**Implementation Roadmap:**
• Month 1: Deploy AI chatbot for customer support
• Month 2: Implement predictive analytics for sales
• Month 3: Automate internal workflows with AI
• Month 4: Build custom AI models on your data

**ROI Expectations:**
• Customer support costs: ↓ 40-60%
• Sales conversion: ↑ 15-25%
• Team productivity: ↑ 30-50%

What specific AI application interests you most?`,
    ],
    productivity: [
      `Boosting team productivity with AI is a game-changer. Here's my proven framework:

**The NexaMind Productivity Stack:**

⚡ **Individual Productivity:**
• AI writing assistants (save 2-3 hours daily on writing tasks)
• Smart scheduling (AI books meetings at optimal times)
• Automated task prioritization based on deadlines & impact

👥 **Team Collaboration:**
• AI-generated meeting summaries and action items
• Smart document collaboration with real-time AI suggestions
• Cross-team dependency tracking with AI alerts

📊 **Measurement:**
• AI-powered time tracking (detects productivity patterns)
• Automated weekly performance reports
• Predictive workload balancing

**Quick Implementation Tips:**
1. Start with one AI tool per workflow (don't overwhelm)
2. Track before/after metrics (time saved, output quality)
3. Run a 2-week pilot with your most tech-comfortable team
4. Expand based on results

Teams using AI tools typically see 30-50% productivity gains within 90 days. Ready to build your AI productivity stack?`,
    ],
    data: [
      `Data analysis with AI — here's how to turn raw data into business gold:

**AI Data Analysis Framework:**

📥 **Data Collection:**
• Unify data from CRM, ERP, marketing tools via APIs
• Real-time streaming data for instant insights
• Auto-cleaning AI removes duplicates, fills gaps

🔍 **Analysis Layers:**
• **Descriptive:** What happened? (dashboards, reports)
• **Diagnostic:** Why did it happen? (drill-down analysis)
• **Predictive:** What will happen? (ML forecasting)
• **Prescriptive:** What should we do? (AI recommendations)

📊 **Key Insights AI Can Uncover:**
• Revenue patterns and seasonal trends
• Customer churn predictors (spot them 60 days early!)
• Product performance anomalies
• Market opportunity gaps

**Tools That Work Great:**
• Google Looker Studio + BigQuery for BI
• Python (pandas + scikit-learn) for custom models
• NexaMind Data Analyzer for quick insights

Try pasting your data in the **Data Analyzer tab** — I can surface insights instantly! What data do you want to analyze?`,
    ],
    startup: [
      `Scaling a startup with AI is the modern founder's superpower. Here's the playbook:

**AI-First Startup Scaling Strategy:**

🚀 **Phase 1: Foundation (Month 1-3)**
• Deploy AI customer support (save hiring 2-3 support agents)
• Automate lead generation with AI outreach tools
• Use AI for content marketing (10x output with same team)
• Estimated savings: $8,000-15,000/month

📈 **Phase 2: Growth (Month 4-6)**
• Build AI-powered personalization (increase conversion 20%)
• Predictive analytics for inventory/capacity planning
• AI-assisted product development (faster iteration cycles)
• Estimated revenue boost: 25-40%

🏆 **Phase 3: Scale (Month 7-12)**
• Custom AI models trained on your data
• Fully automated operations for repetitive tasks
• AI-powered expansion into new markets
• Estimated team efficiency: 3x with same headcount

**Investor-Ready Metrics AI Helps Achieve:**
• CAC (Customer Acquisition Cost): Reduce by 30%
• LTV (Lifetime Value): Increase by 40% via personalization
• Churn: Reduce by 25% with predictive AI

Want to dive deeper into any phase?`,
    ],
    strategy: [
      `Building an AI-powered business strategy is critical for 2026 and beyond. Here's a comprehensive framework:

**Strategic AI Integration Roadmap:**

🎯 **Goal Setting:**
• Define clear KPIs before deploying AI (don't automate the wrong things!)
• Map current workflows → identify automation opportunities
• Calculate ROI for each AI initiative before investing

🔬 **Competitive Analysis:**
• Use AI to monitor competitor pricing, messaging, product updates
• Sentiment analysis of competitor reviews (find their weaknesses)
• AI-powered market trend forecasting

💡 **Innovation Opportunities:**
• Open Innovation: Partner with AI startups
• Internal AI Labs: Dedicate a small team to AI R&D
• Data Monetization: Your data could be valuable to others

📋 **Execution Framework:**
1. Prioritize quick wins (3-4 week implementations)
2. Build internal AI capability (train your team)
3. Measure relentlessly (A/B test everything)
4. Scale what works, kill what doesn't

**The companies winning in 2026 are those using AI not just as a tool — but as a core competitive advantage.** 

What area of your strategy would you like to strengthen with AI?`,
    ],
    default: [
      `That's a great question! Let me share some perspective on that.

As NexaMind AI, I specialize in helping businesses and individuals leverage artificial intelligence for growth, automation, and smarter decision-making.

Here's how I can help you specifically:
• 🤖 **AI Strategy** — How to implement AI for maximum ROI
• ⚙️ **Workflow Automation** — Design intelligent business pipelines
• 📊 **Data Analysis** — Extract insights from your business data
• 🎯 **Goal Achievement** — AI-powered coaching and roadmaps
• 💼 **Business Growth** — Sales, marketing, and operations with AI

Could you tell me more about what you're trying to achieve? The more specific you are, the more tailored my advice can be!`,

      `Interesting topic! Let me provide some AI-powered insights on this.

In today's business landscape, the key to success is combining human creativity with AI efficiency. Here's what I'm seeing as the most impactful trends:

1. **Hyper-personalization at scale** — AI tailors every customer touchpoint
2. **Autonomous business operations** — AI agents handle routine tasks end-to-end
3. **Predictive decision-making** — Act on insights before problems occur
4. **AI-augmented teams** — Humans + AI working in perfect synchrony

Would you like me to dive deeper into any of these? Or feel free to ask about a specific challenge you're facing — I'll give you a concrete, actionable response!`,

      `Great point to explore! NexaMind processes this through multiple analytical layers.

When approaching any business challenge, I recommend the **ARIA framework**:
• **A**nalyze — Understand current state deeply
• **R**edesign — Identify AI-powered improvements
• **I**mplement — Deploy in phases with clear milestones
• **A**daptate — Continuously learn and improve with data

This framework has helped hundreds of teams achieve 40-60% efficiency gains.

What aspect would you like to apply this to? Share more context and I'll give you a detailed action plan!`
    ]
  };

  function classifyMessage(message) {
    const lower = message.toLowerCase();
    for (const [category, keywords] of Object.entries(knowledge)) {
      if (keywords.some(k => lower.includes(k))) {
        return category;
      }
    }
    return 'default';
  }

  function getAIResponse(message) {
    const category = classifyMessage(message);
    const categoryResponses = responses[category] || responses.default;
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
  }

  function formatMessage(text) {
    // Bold **text**
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Bullet points
    text = text.replace(/^• (.*$)/gm, '<div class="chat-bullet">• $1</div>');
    // Line breaks
    text = text.replace(/\n/g, '<br/>');
    return text;
  }

  function appendMessage(role, text, animated = false) {
    const messages = document.getElementById('chat-messages');
    if (!messages) return;

    const welcome = messages.querySelector('.chat-welcome');
    if (welcome) welcome.remove();

    const div = document.createElement('div');
    div.className = `chat-message ${role}`;

    const avatarText = role === 'ai' ? '⚡' : 'U';
    div.innerHTML = `
      <div class="chat-avatar">${avatarText}</div>
      <div class="chat-bubble">${formatMessage(text)}</div>
    `;

    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const messages = document.getElementById('chat-messages');
    if (!messages) return;

    const div = document.createElement('div');
    div.className = 'chat-message ai';
    div.id = 'typing-indicator';
    div.innerHTML = `
      <div class="chat-avatar">⚡</div>
      <div class="chat-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideTyping() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
  }

  async function sendMessage(userMessage) {
    if (!userMessage || !userMessage.trim()) return;

    appendMessage('user', userMessage);

    // Disable input
    const input = document.getElementById('chat-input');
    const btn = document.getElementById('chat-send-btn');
    if (input) { input.value = ''; input.style.height = 'auto'; }
    if (btn) btn.disabled = true;

    // Show typing
    showTyping();

    if (AIService.hasApiKey()) {
      try {
        const historyContext = `You are NexaMind AI, an intelligent business assistant. Keep responses concise, professional, and formatted in markdown (use bolding, and bullet points where helpful). User asks: ${userMessage}`;
        const responseText = await AIService.generateContent(historyContext);
        
        hideTyping();
        appendMessage('ai', responseText);
        if (btn) btn.disabled = false;
        
        DashboardModule.incrementStat('messages');
        DashboardModule.addActivity('chat', `Live AI responded to: "${userMessage.slice(0, 40)}..."`);
        updateChatHistory(userMessage);
      } catch (error) {
        hideTyping();
        appendMessage('ai', `**Error:** Failed to connect to Gemini API. ${error.message}`);
        if (btn) btn.disabled = false;
      }
    } else {
      // Simulate AI thinking time
      const delay = TYPING_DELAY_MIN + Math.random() * (TYPING_DELAY_MAX - TYPING_DELAY_MIN);

      setTimeout(() => {
        hideTyping();
        const response = getAIResponse(userMessage);
        appendMessage('ai', response);
        if (btn) btn.disabled = false;

        // Update dashboard
        DashboardModule.incrementStat('messages');
        DashboardModule.addActivity('chat', `Simulated AI responded to: "${userMessage.slice(0, 40)}${userMessage.length > 40 ? '...' : ''}"`);

        // Update chat history
        updateChatHistory(userMessage);
      }, delay);
    }
  }

  function updateChatHistory(message) {
    const history = document.getElementById('chat-history');
    if (!history) return;
    const existing = history.querySelectorAll('.chat-history-item');
    if (existing.length === 1 && existing[0].textContent.trim() === 'New Conversation') {
      existing[0].innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" stroke-width="2"/></svg> ${message.slice(0,22)}...`;
    }
  }

  return { sendMessage, appendMessage };
})();

// Global functions (called from HTML)
function sendMessage() {
  const input = document.getElementById('chat-input');
  if (input) ChatModule.sendMessage(input.value);
}

function sendSuggestedMessage(msg) {
  ChatModule.sendMessage(msg);
  switchTab('chat');
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResizeTextarea(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}
