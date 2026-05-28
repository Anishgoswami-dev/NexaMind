// ============================================================
// NexaMind — Data Analyzer Module
// ============================================================

const AnalyzerModule = (() => {
  let currentDataType = 'text';

  const sampleCSV = `Name,Sales,Region,Quarter
Alice Johnson,45000,North,Q1
Bob Smith,38000,South,Q1
Charlie Lee,52000,East,Q1
Diana Park,41000,West,Q1
Eva Chen,47000,North,Q2
Frank Ross,35000,South,Q2
Grace Kim,58000,East,Q2
Henry Wu,43000,West,Q2
Ivy Moore,51000,North,Q3
Jack Reed,39500,South,Q3
Kate Silva,61000,East,Q3
Leo Turner,44200,West,Q3`;

  const sampleJSON = `[
  {"product": "AI Chatbot Pro", "users": 12400, "revenue": 186000, "rating": 4.7},
  {"product": "Workflow Engine", "users": 8900, "revenue": 134000, "rating": 4.5},
  {"product": "Data Insights", "users": 6700, "revenue": 98000, "rating": 4.8},
  {"product": "Smart CRM", "users": 15200, "revenue": 228000, "rating": 4.3},
  {"product": "Support Hub", "users": 11000, "revenue": 165000, "rating": 4.6}
]`;

  const sampleText = `Monthly Performance Report - NexaMind Analytics

January: Revenue $125,000 | Users 8,400 | Churn 2.1% | NPS 72
February: Revenue $138,000 | Users 9,200 | Churn 1.8% | NPS 75
March: Revenue $142,000 | Users 10,100 | Churn 2.3% | NPS 71
April: Revenue $156,000 | Users 11,500 | Churn 1.5% | NPS 78
May: Revenue $163,000 | Users 12,800 | Churn 1.2% | NPS 82
June: Revenue $178,000 | Users 14,200 | Churn 1.0% | NPS 85

Key observations: Revenue has grown steadily. Churn rate is declining. 
Customer satisfaction (NPS) is trending upward.
Strongest growth in Q2. East region outperforms other regions.`;

  function setDataType(type) {
    currentDataType = type;
    document.querySelectorAll('.data-type-btn').forEach(btn => {
      btn.classList.toggle('active', btn.id === `dtype-${type}`);
    });
  }

  function loadSample() {
    const input = document.getElementById('data-input');
    if (!input) return;
    switch (currentDataType) {
      case 'csv': input.value = sampleCSV; break;
      case 'json': input.value = sampleJSON; break;
      default: input.value = sampleText;
    }
    showToast('Sample data loaded!');
  }

  function parseCSV(text) {
    const lines = text.trim().split('\n').filter(l => l.trim());
    if (lines.length < 2) return null;
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1).map(l => {
      const vals = l.split(',').map(v => v.trim());
      const obj = {};
      headers.forEach((h, i) => obj[h] = vals[i] || '');
      return obj;
    });
    return { headers, rows };
  }

  function extractNumbers(text) {
    const numbers = text.match(/[\d,]+\.?\d*/g) || [];
    return numbers.map(n => parseFloat(n.replace(/,/g, ''))).filter(n => !isNaN(n));
  }

  function calculateStats(nums) {
    if (!nums.length) return null;
    const sorted = [...nums].sort((a, b) => a - b);
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / nums.length;
    const median = nums.length % 2 === 0
      ? (sorted[nums.length / 2 - 1] + sorted[nums.length / 2]) / 2
      : sorted[Math.floor(nums.length / 2)];
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const range = max - min;
    const variance = nums.reduce((s, n) => s + Math.pow(n - mean, 2), 0) / nums.length;
    const stddev = Math.sqrt(variance);
    return { count: nums.length, sum, mean, median, min, max, range, stddev };
  }

  function generateInsights(data, stats, text) {
    const insights = [];
    const anomalies = [];
    const suggestions = [];

    if (stats) {
      if (stats.stddev / stats.mean > 0.5) {
        anomalies.push('High variance detected — data values are widely spread. This may indicate outliers or inconsistent performance across segments.');
      }
      if (stats.max > stats.mean * 2) {
        anomalies.push(`Maximum value ($${stats.max.toLocaleString()}) is more than 2x the average — investigate this outlier for strategic opportunities.`);
      }
      if (stats.min < stats.mean * 0.5) {
        anomalies.push(`Minimum value ($${stats.min.toLocaleString()}) is less than half the average — this segment may need attention or investment.`);
      }

      insights.push(`Dataset contains ${stats.count} numeric values with a total sum of $${stats.sum.toLocaleString()}.`);
      insights.push(`Average value is $${stats.mean.toLocaleString(undefined, { maximumFractionDigits: 0 })} with a standard deviation of $${stats.stddev.toLocaleString(undefined, { maximumFractionDigits: 0 })}.`);
      insights.push(`Range spans from $${stats.min.toLocaleString()} to $${stats.max.toLocaleString()}, a spread of $${stats.range.toLocaleString()}.`);

      suggestions.push('Focus resources on the top-performing segments to maximize ROI.');
      suggestions.push('Investigate underperforming areas — small improvements in low values can yield disproportionate gains.');
      suggestions.push('Set up automated monitoring to track when values deviate beyond 1 standard deviation from the mean.');
    }

    const lower = text.toLowerCase();
    if (lower.includes('revenue') || lower.includes('sales')) {
      insights.push('Revenue/sales data detected — this appears to be financial performance data.');
      suggestions.push('Consider implementing AI-powered demand forecasting to predict future revenue with 85%+ accuracy.');
    }
    if (lower.includes('churn') || lower.includes('retention')) {
      insights.push('Customer retention metrics detected — churn analysis in progress.');
      suggestions.push('Deploy predictive churn models to identify at-risk customers 60 days before they leave.');
    }
    if (lower.includes('customer') || lower.includes('user')) {
      insights.push('Customer/user data identified — growth trajectory analysis possible.');
      suggestions.push('Segment users by behavior and value to create targeted engagement campaigns.');
    }
    if (lower.includes('nps') || lower.includes('satisfaction') || lower.includes('rating')) {
      insights.push('Satisfaction/NPS metrics found — sentiment trend analysis available.');
      suggestions.push('Correlate NPS changes with product releases to identify what drives customer happiness.');
    }
    if (lower.includes('region') || lower.includes('north') || lower.includes('south') || lower.includes('east') || lower.includes('west')) {
      insights.push('Regional segmentation detected — geographic performance comparison enabled.');
      suggestions.push('Run an AI-powered regional optimization to reallocate resources where demand is growing fastest.');
    }

    if (insights.length === 0) {
      insights.push('Data successfully ingested and analyzed by NexaMind AI engine.');
      insights.push(`Processed ${text.split('\n').length} lines of data input.`);
    }
    if (suggestions.length === 0) {
      suggestions.push('Structure your data with clear headers and consistent formatting for deeper analysis.');
      suggestions.push('Add more historical data points to enable trend prediction and forecasting.');
    }
    if (anomalies.length === 0) {
      anomalies.push('No significant anomalies detected — data appears consistent and well-distributed.');
    }

    return { insights, anomalies, suggestions };
  }

  async function analyze() {
    const input = document.getElementById('data-input');
    const resultsEl = document.getElementById('analyzer-results');
    const btn = document.getElementById('analyze-btn');
    if (!input || !resultsEl) return;

    const text = input.value.trim();
    if (!text) {
      showToast('Please paste some data first!');
      return;
    }

    // Show loading state
    if (btn) btn.disabled = true;
    resultsEl.innerHTML = `
      <div class="analyzer-placeholder">
        <div class="typing-indicator" style="justify-content:center">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
        <p>NexaMind AI is analyzing your data...</p>
      </div>
    `;

    const nums = extractNumbers(text);
    const stats = calculateStats(nums);

    let metricsHtml = '';
    if (stats) {
      metricsHtml = `
        <div class="analysis-metrics">
          <div class="metric-card">
            <div class="metric-val">${stats.count}</div>
            <div class="metric-label">Data Points</div>
          </div>
          <div class="metric-card">
            <div class="metric-val">$${stats.mean.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div class="metric-label">Average Value</div>
          </div>
          <div class="metric-card">
            <div class="metric-val">$${stats.sum.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div class="metric-label">Total Sum</div>
          </div>
        </div>
      `;
    }

    function renderResults(mHtml, ins, ano, sug) {
      resultsEl.innerHTML = `
        <div class="analysis-result">
          <div class="analysis-header">
            <h3>AI Analysis Complete</h3>
            <span class="analysis-tag">✓ Analyzed</span>
          </div>

          ${mHtml}

          <div class="analysis-section">
            <div class="analysis-section-title">🔍 Key Insights</div>
            <div class="analysis-list">
              ${ins.map((item, i) => `<div class="analysis-item insight" style="animation-delay:${i * 0.1}s"><span class="analysis-item-dot"></span>${item}</div>`).join('')}
            </div>
          </div>

          <div class="analysis-section">
            <div class="analysis-section-title">⚠️ Anomalies & Patterns</div>
            <div class="analysis-list">
              ${ano.map((item, i) => `<div class="analysis-item anomaly" style="animation-delay:${(ins.length + i) * 0.1}s"><span class="analysis-item-dot"></span>${item}</div>`).join('')}
            </div>
          </div>

          <div class="analysis-section">
            <div class="analysis-section-title">💡 AI Recommendations</div>
            <div class="analysis-list">
              ${sug.map((item, i) => `<div class="analysis-item suggestion" style="animation-delay:${(ins.length + ano.length + i) * 0.1}s"><span class="analysis-item-dot"></span>${item}</div>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (AIService.hasApiKey()) {
      try {
        const prompt = `Analyze this data:\n${text.slice(0, 2000)}\n\nRespond EXACTLY in this JSON format:\n{\n"insights": ["insight 1", "insight 2"],\n"anomalies": ["anomaly 1"],\n"suggestions": ["suggestion 1", "suggestion 2"]\n}\nMake sure it is valid JSON. Keep points concise.`;
        const responseStr = await AIService.generateContent(prompt);
        const jsonStr = responseStr.replace(/```json/g, '').replace(/```/g, '').trim();
        const aiData = JSON.parse(jsonStr);

        renderResults(metricsHtml, aiData.insights || [], aiData.anomalies || [], aiData.suggestions || []);
        if (btn) btn.disabled = false;
        DashboardModule.incrementStat('analyses');
        DashboardModule.addActivity('analysis', 'Live AI data analysis completed');
        showToast('Live AI Analysis complete!');
        return;
      } catch (e) {
        console.error(e);
        showToast('Live AI error. Falling back to simulated AI.');
      }
    }

    setTimeout(() => {
      const { insights, anomalies, suggestions } = generateInsights(null, stats, text);
      renderResults(metricsHtml, insights, anomalies, suggestions);
      
      if (btn) btn.disabled = false;

      DashboardModule.incrementStat('analyses');
      DashboardModule.addActivity('analysis', 'Data analysis completed — insights generated');
      showToast('Analysis complete! Insights ready.');
    }, 1500);
  }

  return { setDataType, loadSample, analyze };
})();

// Global functions
function setDataType(type) { AnalyzerModule.setDataType(type); }
function loadSampleData() { AnalyzerModule.loadSample(); }
function analyzeData() { AnalyzerModule.analyze(); }
