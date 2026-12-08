
const generateEmbedding = async ({ name, description = "" }) => {
  try {
    const text = `${name}. ${description}`.trim();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch("http://localhost:11434/api/embed", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "nomic-embed-text",
          input: text
        }),
        signal: controller.signal
      });

      if (!res.ok) {
        throw new Error(`Ollama error: ${res.status}`);
      }

      const data = await res.json();

      const embedding = data.embeddings?.[0];

      if (!Array.isArray(embedding) || embedding.length === 0) {
        throw new Error("Invalid embedding response from Ollama");
      }

      return embedding;

    } finally {
      clearTimeout(timeout);
    }

  } catch (error) {
    console.error("Embedding generation failed:", error.message);
    throw error;
  }
};

module.exports = generateEmbedding;
