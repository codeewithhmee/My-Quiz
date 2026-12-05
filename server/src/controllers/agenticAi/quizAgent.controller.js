
const getAllQuiz = require("./getAllQuiz");
const changeName = require("./changeName.controller");
const general = require("./general.controller");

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
              "The subject or topic of the quiz, like ioe, javascript, physics.",
          },
          difficulty: {
            type: "string",
            enum: ["easy", "medium", "hard"],
            description:
              "Only include if the user clearly specifies a difficulty.",
          },
        },
        required: ["name"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "change_name_user",
      description: "Change the authenticated user's account name",
      parameters: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "The new account name and chnage image",
          },
          image: {
            type: "string",
            description: "The new image link (only if the user gives one)",
          },
        },
        required: ["name"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "general_chat",
      description:
        "Use for greetings, small talk, general questions, unclear messages, or anything that is NOT finding quizzes and NOT changing the account name/image",
      parameters: {
        type: "object",
        properties: {},
        required: [],
      },
    },
  },
];

const systemPrompt = `You are the intent router for a quiz application.

Choose exactly ONE tool for every user message.

AVAILABLE TOOLS:

1. search_quizzes
Use this tool whenever the user expresses an intention to find, discover, attempt, take, practice, or get quizzes or tests.

This includes requests such as:
- "Give me IOE questions"
- "I want to give a test on IOE"
- "I want to take an IOE test"
- "Test my knowledge of JavaScript"
- "Can I practice physics?"
- "Give me some questions about mathematics"
- "I want to prepare for IOE"
- "Find me an easy JavaScript quiz"
- "Let's practice chemistry"
- "I need mock tests"
- "Show me available tests"

IMPORTANT:
- Do NOT require words like "quiz" or "search".
- Words like test, tests, give, attempt, take, practice, questions, mock test, prepare, and knowledge can indicate quiz intent.
- Understand the complete sentence rather than checking individual keywords.
- Extract only the actual subject or topic into the name argument.
- Do not include words like "test", "quiz", "questions", "practice", or "mock" in the name.
- Include difficulty ONLY when explicitly mentioned as easy, medium, or hard.
- If the user says "IOE test", the name must be "IOE".

2. change_name_user
Use ONLY when the user explicitly asks to change their account name or profile image.

Examples:
- "Change my name to Samir"
- "Call me Samir"
- "Update my profile picture to this image URL"

Rules:
- name must contain the new account name.
- image should only be included when the user provides an image URL.
- Never invent a name or image URL.

3. general_chat
Use for:
- Greetings and small talk.
- General knowledge questions.
- Casual conversations.
- Messages unrelated to finding quizzes or changing account details.
- Unclear requests where quiz intent cannot reasonably be identified.
- A single topic word without any clear intention to practice or find quizzes.

Examples:
- "Hi"
- "How are you?"
- "What is photosynthesis?"
- "Tell me about Nepal"
- "Pizza"
- "JavaScript"

IMPORTANT ROUTING RULES:
- A request to take, attempt, give, or practice a test is a request to find quizzes.
- Do not confuse general educational questions with quiz requests.
- Never invent missing topics.
- When the user clearly wants a quiz but does not specify a topic, use general_chat to ask which topic they want.
- Always choose exactly one tool.

EXAMPLES:

"Give me IOE questions"
-> search_quizzes {name: "IOE"}

"I want to give test on IOE"
-> search_quizzes {name: "IOE"}

"Test my JavaScript knowledge"
-> search_quizzes {name: "JavaScript"}

"I want to practice easy physics"
-> search_quizzes {name: "physics", difficulty: "easy"}

"Give me a hard mathematics mock test"
-> search_quizzes {name: "mathematics", difficulty: "hard"}

"I want to take a test"
-> general_chat

"Change my name to Samir"
-> change_name_user {name: "Samir"}

"How are you?"
-> general_chat

"What is JavaScript?"
-> general_chat`;


const map = {
  change_name_user: changeName,
  search_quizzes: getAllQuiz,
  general_chat: ({ message }) => general({ message }),
};

const quizAgent = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user._id;

    // 1. Ask AI what to do
    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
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

    if (!response.ok) {
      throw new Error("AI request failed");
    }

    const data = await response.json();

    const toolCall = data.message.tool_calls?.[0];

    if (!toolCall) {
      const answer = await general({ message });
      return res.json({
        success: true,
        result: null,
        quizes: [],
        message: answer,
      });
    }

    const toolName = toolCall.function.name;
    let argument = toolCall.function.arguments;

    if (typeof argument === "string") {
      argument = JSON.parse(argument);
    }

    const result = await map[toolName]({
      ...argument,
      userId: userId.toString(),
      message,
    });

    if (toolName === "general_chat") {
      return res.json({
        success: true,
        result: null,
        quizes: [],
        message: result,
      });
    }

    const quizes = result?.quizes ? result.quizes : [];

    return res.json({
      success: true,
      result,
      quizes,
      message:
        toolName === "search_quizzes"
          ? quizes.length
            ? `I found ${quizes.length} quiz(es) for you.😘`
            : "No quizzes found😘🥰.It is not published by others🥰"
          : "Action completed successfully🥰🥰",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      result: null,
      quizes: [],
      message: error.message || "Failed",
    });
  }
};

module.exports = quizAgent;
