const getAllQuiz = require("./getAllQuiz");

const tools = [
  {
    type: "function",
    function: {
      name: "search_quizzes",
      description: "Search quizzes by name and difficulty",
      parameters: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description:
              "The subject or topic of the quiz, like ioe, javascript, physics. Never words like quiz, question, questions, give, find.",
          },
          difficulty: {
            type: "string",
            enum: ["easy", "medium", "hard"],
            description:
              "Only if the user clearly says easy, medium or hard. Otherwise leave it out.",
          },
        },
      },
    },
  },
];

const systemPrompt = `You help users find quizzes. Call search_quizzes.
Rules:
- name = ONLY the subject/topic (example: ioe, javascript, physics).
- NEVER put the words quiz, quizzes, question, questions, give, find, me in name.
- difficulty: ONLY set it if the user wrote easy, medium or hard. If not written, do NOT include difficulty at all.

Examples:
"give me ioe questions" -> name: "ioe"
"easy javascript quiz" -> name: "javascript", difficulty: "easy"
"physics questions" -> name: "physics"`;

const quizAgent = async (req, res) => {
  try {
    const { message } = req.body;

    // 1. Ask the AI what to do
    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2:3b",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        tools,
        stream: false,
      }),
    });
    const data = await response.json();
    const toolCall = data.message.tool_calls?.[0];

    // 2. AI wants a search -> run it
    if (toolCall) {
      const { name } = toolCall.function.arguments;

      // Only keep difficulty if the user really typed it
      const match = message.toLowerCase().match(/\b(easy|medium|hard)\b/);
      const difficulty = match ? match[1] : undefined;

      const result = await getAllQuiz({ name, difficulty, page: 1 });
      const quizes = result.quizes || [];

      return res.json({
        success: true,
        quizes,
        message: quizes.length
          ? `Found ${quizes.length} quiz(es) for "${name}"`
          : `No quizzes found for "${name}"`,
      });
    }

    // 3. AI didn't want a search -> return its normal reply
    res.json({ success: true, quizes: [], message: data.message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, quizes: [], message: "Failed" });
  }
};

module.exports = quizAgent;