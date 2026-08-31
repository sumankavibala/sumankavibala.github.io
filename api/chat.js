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

    // Call NVIDIA NIM API using Llama-3.3-70B model
    const nvidiaResponse = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${nvidiaApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta/llama-3.3-70b-instruct",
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

    if (!nvidiaResponse.ok) {
      const errorText = await nvidiaResponse.text();
      return res.status(nvidiaResponse.status).json({
        error: `NVIDIA API Error: ${nvidiaResponse.statusText}`,
        details: errorText
      });
    }

    const data = await nvidiaResponse.json();
    const answer = data.choices?.[0]?.message?.content || "No response received from NVIDIA model.";

    return res.status(200).json({
      answer,
      modelUsed: "meta/llama-3.3-70b-instruct (NVIDIA NIM)",
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Internal server error." });
  }
}
