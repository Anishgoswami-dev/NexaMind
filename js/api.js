// ============================================================
// NexaMind — AI API Service (Live Integration)
// ============================================================

const AIService = (() => {
  const STORAGE_KEY = 'nexamind_gemini_key';
  
  function getApiKey() {
    return localStorage.getItem(STORAGE_KEY) || '';
  }

  function setApiKey(key) {
    localStorage.setItem(STORAGE_KEY, key.trim());
  }

  function hasApiKey() {
    return !!getApiKey();
  }

  // Generic function to call Gemini API
  async function generateContent(prompt, systemInstruction = null) {
    const apiKey = getApiKey();
    if (!apiKey) {
      throw new Error("No API key configured");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const payload = {
      contents: [{
        parts: [{ text: prompt }]
      }]
    };

    if (systemInstruction) {
      payload.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error?.message || "API request failed");
      }

      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }

  return { getApiKey, setApiKey, hasApiKey, generateContent };
})();
