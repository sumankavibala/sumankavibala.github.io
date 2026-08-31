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

    const nvidiaApiKey = process.env.NVIDIA_API_KEY;
    if (!nvidiaApiKey) {
      return res.status(500).json({
        error: "NVIDIA_API_KEY environment variable is not configured on Vercel backend."
      });
    }

    // Active NVIDIA NIM model IDs catalog (user requested priority list)
    const activeModels = [
      "nvidia/nemotron-3.5-lightning-30b-a3b",
      "nvidia/nemotron-3-super-120b-a12b",
      "nvidia/nemotron-3-ultra-550b-a55b",
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "nvidia/llama-3.1-nemotron-70b-instruct",
      "meta/llama-3.1-8b-instruct",
      "meta/llama-3.1-70b-instruct",
      "deepseek-ai/deepseek-r1"
    ];

    let nvidiaResponse = null;
    let selectedModel = activeModels[0];
    let lastErrorDetail = "";

    // Attempt calling active models until successful
    for (const modelId of activeModels) {
      selectedModel = modelId;
      try {
        nvidiaResponse = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${nvidiaApiKey.trim()}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: modelId,
            messages: [
              {
                role: "system",
                content: `You are Suman K B's official AI Portfolio Assistant. Use the retrieved resume context below to answer the user's question accurately, concisely, and professionally. If the user question is outside the context, answer politely based on Suman's general background as a Full Stack & Cloud Developer.\n\nRetrieved Resume Context:\n${context || "No explicit context retrieved."}`
              },
              {
                role: "user",
                content: prompt
              }
            ],
            temperature: 0.2,
            top_p: 0.7,
            max_tokens: 1024
          })
        });

        if (nvidiaResponse.ok) break;

        const errTxt = await nvidiaResponse.text();
        lastErrorDetail = `[Model ${modelId} (${nvidiaResponse.status})]: ${errTxt}`;
      } catch (err) {
        lastErrorDetail = err.message;
      }
    }

    if (!nvidiaResponse || !nvidiaResponse.ok) {
      return res.status(nvidiaResponse ? nvidiaResponse.status : 500).json({
        error: `NVIDIA API Error: ${nvidiaResponse ? nvidiaResponse.statusText : 'Failed'}`,
        details: lastErrorDetail || "404 page not found - check if NVIDIA API Key starts with nvapi- and has access to public endpoints on build.nvidia.com"
      });
    }

    const data = await nvidiaResponse.json();
    const answer = data.choices?.[0]?.message?.content || "No response received from NVIDIA model.";

    return res.status(200).json({
      answer,
      modelUsed: `${selectedModel} (NVIDIA NIM)`,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Internal server error." });
  }
}
