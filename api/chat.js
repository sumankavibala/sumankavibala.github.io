export default async function handler(req, res) {
  // Set CORS headers so your GitHub Pages frontend can fetch this endpoint
  const origin = req.headers.origin;
  if (origin === "https://sumankavibala.github.io" || (origin && origin.includes("localhost"))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }

  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle pre-flight browser OPTIONS request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const { prompt, context } = req.body || {};

    if (!prompt) {
      return res.status(400).json({ error: "Missing required 'prompt' field in request body." });
    }

    // Support GROQ_API_KEY (or fallback to NVIDIA_API_KEY if configured as Groq key)
    const groqApiKey = (process.env.GROQ_API_KEY || process.env.NVIDIA_API_KEY || "").trim();
    if (!groqApiKey) {
      return res.status(500).json({
        error: "GROQ_API_KEY environment variable is not configured on Vercel backend."
      });
    }

    // Verified Active Groq Models Catalog (2026)
    const groqModels = [
      "openai/gpt-oss-20b",
      "openai/gpt-oss-120b",
      "llama-3.1-8b-instant"
    ];

    let groqResponse = null;
    let selectedModel = groqModels[0];
    let lastErrorDetail = "";

    // Query Groq LPU API
    for (const modelId of groqModels) {
      selectedModel = modelId;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      try {
        groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${groqApiKey}`,
            "Content-Type": "application/json"
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: modelId,
            messages: [
              {
                role: "system",
                content: `You are Suman K B's friendly, professional AI Portfolio Chatbot. Answer the user's question directly in a clean, natural conversational tone (1-2 short paragraphs). Use clean formatting or bullet points when listing skills. Do NOT output raw unformatted markdown tables unless explicitly asked. Always complete your thoughts fully.\n\nRetrieved Resume Context:\n${context || "No context."}`
              },
              {
                role: "user",
                content: prompt
              }
            ],
            temperature: 0.3,
            max_tokens: 600
          })
        });

        clearTimeout(timeoutId);
        if (groqResponse.ok) break;

        const errTxt = await groqResponse.text();
        lastErrorDetail = `[Groq ${modelId} (${groqResponse.status})]: ${errTxt}`;
      } catch (err) {
        clearTimeout(timeoutId);
        lastErrorDetail = err.name === 'AbortError' ? `[Groq ${modelId}]: Request timed out` : err.message;
      }
    }

    if (!groqResponse || !groqResponse.ok) {
      return res.status(groqResponse ? groqResponse.status : 500).json({
        error: `Groq API Error: ${groqResponse ? groqResponse.statusText : 'Failed'}`,
        details: lastErrorDetail || "Verify GROQ_API_KEY starts with gsk_ in Vercel environment variables."
      });
    }

    const data = await groqResponse.json();
    const answer = data.choices?.[0]?.message?.content || "No response received from Groq LPU.";

    return res.status(200).json({
      answer,
      modelUsed: `${selectedModel} (Groq LPU Engine)`,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Internal server error." });
  }
}

