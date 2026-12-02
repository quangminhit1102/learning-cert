window.CH03 = {
  quiz: [
    { id: "c3q1v2", type: "mcq",
      q: "An organization member has installed the Copilot extension and signed in to GitHub, but no suggestions appear. Based on the chapter, what should be checked first?",
      options: [
        "Whether an admin has assigned the member a Copilot seat",
        "Whether the IDE theme supports inline suggestions",
        "Whether a second individual plan has been purchased",
        "Whether the repository has been forked"
      ],
      answer: 0,
      explain: "For organization members an admin must assign a seat even when the license is included. Option C is the strongest distractor because people assume they must buy a plan, but the missing step for org members is the admin-assigned seat.",
      ref: "#ghi-chu-enable" },
    { id: "c3q2v2", type: "mcq",
      q: "You give Copilot a goal, and it finds the relevant files, edits several of them, runs commands, then reports back for review. Which trigger did you use?",
      options: [
        "Agent mode",
        "Inline suggestions",
        "Copilot Chat panel",
        "A slash command"
      ],
      answer: 0,
      explain: "Agent mode takes a goal and performs multiple steps, then reports for your review. Option C is the strongest distractor because Chat also accepts questions, but Chat answers conversationally rather than executing multi-step file and command work.",
      ref: "#ghi-chu-trigger" },
    { id: "c3q3v2", type: "mcq",
      q: "After accepting a completion, Copilot proposes the next related change at a nearby location. What is this behavior?",
      options: [
        "Next edit suggestions, part of inline suggestions",
        "Inline chat continuing the conversation",
        "Agent mode delegating a task",
        "A slash command rewriting the file"
      ],
      answer: 0,
      explain: "Next edit suggestions predict the following edit and are grouped under inline suggestions. Option B is the strongest distractor because both happen inline, but inline chat is a conversation, whereas this is a predicted edit.",
      ref: "#ghi-chu-trigger" },
    { id: "c3q4v2", type: "mcq",
      q: "Which set exactly matches the four ways to trigger Copilot covered for the IDE?",
      options: [
        "Inline suggestions, Chat, CLI, Agent mode",
        "Inline suggestions, Chat, Agent mode, Extensions",
        "Chat, CLI, PR review, Agent mode",
        "Inline suggestions, Terminal, Notebook, Agent mode"
      ],
      answer: 0,
      explain: "The four triggers are inline suggestions, Chat, CLI, and Agent mode. Option B is the strongest distractor because extensions are how Copilot is delivered, not a fourth trigger alongside those four.",
      ref: "#ghi-chu-trigger" },
    { id: "c3q5v2", type: "mcq",
      q: "You select a function in the editor and want Copilot to generate unit tests for it. Which slash command fits?",
      options: [
        "/tests",
        "/explain",
        "/fix",
        "/doc"
      ],
      answer: 0,
      explain: "/tests asks Copilot to generate tests for the selected code. Option B is the strongest distractor because /explain also acts on a selection, but it explains code rather than producing tests.",
      ref: "#ghi-chu-chat" },
    { id: "c3q6v2", type: "mcq",
      q: "You want Copilot to add documentation comments to the selected code. Which slash command applies?",
      options: [
        "/doc",
        "/tests",
        "/explain",
        "/fix"
      ],
      answer: 0,
      explain: "/doc generates documentation for the selection. Option C is the strongest distractor because /explain also describes code, but it produces an explanation, not documentation comments.",
      ref: "#ghi-chu-chat" },
    { id: "c3q7v2", type: "mcq",
      q: "In an IDE chat prompt you want to attach a specific open file as context. Which symbol should you use?",
      options: [
        "@ to reference the file or symbol",
        "# to reference the file",
        "@ to reference an issue",
        "# to reference both files and issues"
      ],
      answer: 0,
      explain: "@ attaches files and symbols, while # attaches issues and PRs. Option B is the strongest distractor because # is also used to attach context, but it targets issues/PRs rather than files.",
      ref: "#ghi-chu-chat" },
    { id: "c3q8v2", type: "mcq",
      q: "A Copilot Free user cannot find Copilot Chat skills in the IDE. What is the reason?",
      options: [
        "Chat skills are not available in Copilot Free",
        "Chat skills require the CLI instead of the IDE",
        "Chat skills must first be enabled in editor settings",
        "Chat skills are available only on Enterprise"
      ],
      answer: 0,
      explain: "Copilot Chat skills are not included in Free. Option D is the strongest distractor because it invents a higher-tier restriction, but the chapter ties the absence specifically to Free.",
      ref: "#ghi-chu-chat" },
    { id: "c3q9v2", type: "mcq",
      q: "A sensitive repository path must not be visible to Copilot as context. Which mechanism addresses this?",
      options: [
        "Content exclusions for the file or repository",
        "Organization policy to disable agent mode",
        "The suggestions-matching-public-code filter",
        "Adding the path to .gitignore"
      ],
      answer: 0,
      explain: "Content exclusions block Copilot from reading specified files or repositories. Option D is the strongest distractor because .gitignore also hides files from version control, but it does not control what Copilot reads as context.",
      ref: "#ghi-chu-enable" },
    { id: "c3q10v2", type: "fill",
      q: "The slash command used to explain the selected code is /___.",
      answer: ["explain"],
      explain: "/explain produces an explanation of the selected code.",
      ref: "#ghi-chu-chat" },
    { id: "c3q11v2", type: "mcq",
      q: "Inline suggestions are frequently off-topic, and many unrelated files are open in the editor. What is the best adjustment?",
      options: [
        "Close irrelevant files and keep only the relevant ones open",
        "Open even more files so Copilot has a broader choice",
        "Disable inline suggestions and rely on the terminal",
        "Switch to a different IDE to reset the context"
      ],
      answer: 0,
      explain: "Copilot uses open files as context, so closing noise improves accuracy. Option B is the strongest distractor because 'more context' sounds helpful, but irrelevant files dilute the signal rather than improve it.",
      ref: "#ghi-chu-chat" },
    { id: "c3q12v2", type: "mcq",
      q: "You want to ask about and edit the current code without leaving the file or opening the chat panel. Which feature fits?",
      options: [
        "Inline chat",
        "The standalone Copilot CLI",
        "Agent mode over multiple files",
        "A Next edit suggestion"
      ],
      answer: 0,
      explain: "Inline chat lets you converse and request edits right at the code position in the file. Option C is the strongest distractor because it also edits, but agent mode is multi-step work across files, not an in-file conversation.",
      ref: "#ghi-chu-chat" },
    { id: "c3q13v2", type: "mcq",
      q: "An admin wants to turn a Copilot feature off across IDEs and github.com for the whole organization. What is the correct lever?",
      options: [
        "Organization policies that enable or disable features",
        "A content exclusion on each developer's machine",
        "An editor setting changed by every developer",
        "Reassigning seats to different users"
      ],
      answer: 0,
      explain: "Organization policies let admins enable or disable features across IDEs and github.com. Option C is the strongest distractor because editor settings can toggle features locally, but they are per-client and not an organization-wide control.",
      ref: "#ghi-chu-enable" },
    { id: "c3q14v2", type: "mcq",
      q: "Which list correctly names the IDEs that Copilot supports according to the chapter?",
      options: [
        "VS Code, Visual Studio, JetBrains, Xcode, Eclipse",
        "VS Code, Visual Studio, JetBrains, Sublime, Vim",
        "VS Code, Eclipse, IntelliJ, Xcode, Android Studio",
        "VS Code, Visual Studio, Xcode, Atom, Eclipse"
      ],
      answer: 0,
      explain: "The supported set is VS Code, Visual Studio, JetBrains, Xcode, and Eclipse. Option C is the strongest distractor because it swaps JetBrains for its IntelliJ product and adds Android Studio, mixing products and IDEs.",
      ref: "#ghi-chu-enable" }
  ],
  cards: [
    { id: "c3f1v2", front: "Supported IDEs?", back: "VS Code, Visual Studio, JetBrains, Xcode, Eclipse", hint: "5 IDEs" },
    { id: "c3f2v2", front: "Four trigger ways?", back: "Inline suggestions, Chat, CLI, Agent mode", hint: "not extensions" },
    { id: "c3f3v2", front: "Inline includes?", back: "Code completions + Next edit suggestions", hint: "2 things" },
    { id: "c3f4v2", front: "Agent mode?", back: "Goal to multi-step: find files, edit, run commands, report", hint: "multi-step" },
    { id: "c3f5v2", front: "Slash commands?", back: "/fix, /tests, /explain, /doc", hint: "4 commands" },
    { id: "c3f6v2", front: "@ vs #?", back: "@ = files/symbols; # = issues/PRs", hint: "context" },
    { id: "c3f7v2", front: "Chat skills in Free?", back: "Not available", hint: "not Enterprise-only" },
    { id: "c3f8v2", front: "Content exclusions?", back: "Block Copilot from reading specified files/repos", hint: "input" },
    { id: "c3f9v2", front: "Improve suggestion accuracy?", back: "Open relevant files, close irrelevant ones", hint: "context" },
    { id: "c3f10v2", front: "Org member needs?", back: "An admin-assigned seat", hint: "even if licensed" },
    { id: "c3f11v2", front: "Inline chat?", back: "Converse/request edits at the code position", hint: "in the file" },
    { id: "c3f12v2", front: "Next edit suggestions?", back: "Predict the next related edit after accepting one", hint: "part of inline" }
  ]
};
