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

    // Ultra-Fast Low-Latency NVIDIA NIM Models List (Ordered by speed)
    const activeModels = [
      "meta/llama-3.1-8b-instruct",            // Ultra-fast (~300ms)
      "nvidia/llama-3.1-nemotron-70b-instruct", // Fast 70B
      "nvidia/nemotron-3.5-lightning-30b-a3b",
      "meta/llama-3.1-70b-instruct"
    ];

    let nvidiaResponse = null;
    let selectedModel = activeModels[0];
    let lastErrorDetail = "";

    // Attempt calling models with strict 4s fast timeout per attempt
    for (const modelId of activeModels) {
      selectedModel = modelId;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      try {
        nvidiaResponse = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${nvidiaApiKey.trim()}`,
            "Content-Type": "application/json"
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: modelId,
            messages: [
              {
                role: "system",
                content: `You are Suman K B's official AI Portfolio Assistant. Use the retrieved context to answer accurately, concisely, and professionally.\n\nContext:\n${context || "No context."}`
              },
              {
                role: "user",
                content: prompt
              }
            ],
            temperature: 0.2,
            top_p: 0.7,
            max_tokens: 300
          })
        });

        clearTimeout(timeoutId);
        if (nvidiaResponse.ok) break;

        const errTxt = await nvidiaResponse.text();
        lastErrorDetail = `[Model ${modelId} (${nvidiaResponse.status})]: ${errTxt}`;
      } catch (err) {
        clearTimeout(timeoutId);
        lastErrorDetail = err.name === 'AbortError' ? `[Model ${modelId}]: Request timed out (4s)` : err.message;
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
