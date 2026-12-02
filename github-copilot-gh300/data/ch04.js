window.CH04 = {
  quiz: [
    { id: "c4q1v2", type: "mcq",
      q: "The GitHub CLI is installed, but `gh copilot` reports that you are not authenticated. Which command should you run?",
      options: [
        "gh auth login",
        "gh copilot login",
        "gh auth status",
        "gh copilot suggest"
      ],
      answer: 0,
      explain: "The Copilot CLI ships with the GitHub CLI, and you authenticate to GitHub with gh auth login. Option B is the strongest distractor because it looks Copilot-specific, but there is no separate Copilot login command in this workflow.",
      ref: "#ghi-chu-cli" },
    { id: "c4q2v2", type: "mcq",
      q: "You found a cryptic shell command and want to know what it does. Which command fits?",
      options: [
        "gh copilot explain &lt;command&gt;",
        "gh copilot suggest &lt;command&gt;",
        "gh copilot run &lt;command&gt;",
        "gh copilot review &lt;command&gt;"
      ],
      answer: 0,
      explain: "explain describes what a shell command does, while suggest proposes a command from a description. Option B is the strongest distractor because both are real Copilot CLI commands, but suggest goes the opposite direction.",
      ref: "#ghi-chu-cli" },
    { id: "c4q3v2", type: "mcq",
      q: "You know you want to list files sorted by size but do not know the exact shell command. Which CLI command should you use?",
      options: [
        "gh copilot suggest \"list files by size\"",
        "gh copilot explain \"list files by size\"",
        "gh copilot create \"list files by size\"",
        "gh auth login \"list files by size\""
      ],
      answer: 0,
      explain: "suggest turns a description into a proposed shell command. Option B is the strongest distractor because it is the sibling command, but explain takes an existing command, not a goal description.",
      ref: "#ghi-chu-cli" },
    { id: "c4q4v2", type: "mcq",
      q: "In an interactive Copilot CLI session you want to attach issue 42 as context. Which token do you use?",
      options: [
        "#42",
        "@42",
        "@/42",
        "#path/42"
      ],
      answer: 0,
      explain: "In interactive sessions #number attaches an issue or PR. Option B is the strongest distractor because @ is the attachment symbol, but @path targets files, not issues.",
      ref: "#ghi-chu-cli" },
    { id: "c4q5v2", type: "mcq",
      q: "Which command enters the Copilot CLI interactive/chat mode?",
      options: [
        "gh copilot",
        "gh copilot log",
        "gh issue",
        "gh pr"
      ],
      answer: 0,
      explain: "Running gh copilot with no subcommand enters interactive/chat mode. Option B is the strongest distractor because it looks like a Copilot subcommand, but log is not the interactive entry point.",
      ref: "#ghi-chu-cli" },
    { id: "c4q6v2", type: "mcq",
      q: "You must rename a function across many files, preview every change as a diff, and accept or reject before applying. Which feature fits best?",
      options: [
        "Copilot Edits",
        "Agent Mode",
        "MCP servers",
        "Spaces"
      ],
      answer: 0,
      explain: "Copilot Edits changes multiple files in one pass, previews the diff, and lets you accept or reject. Option B is the strongest distractor because Agent Mode is also multi-step, but Edits specifically provides the coordinated multi-file diff review.",
      ref: "#ghi-chu-agent" },
    { id: "c4q7v2", type: "mcq",
      q: "You hand Copilot a high-level goal and watch it find files, edit them, and run commands before reporting back. What did you use?",
      options: [
        "Agent Mode",
        "Copilot Edits",
        "The Copilot CLI",
        "Spark"
      ],
      answer: 0,
      explain: "Agent Mode proposes and performs multiple steps from a goal, then you review the result. Option B is the strongest distractor because Edits also touches many files, but it does not autonomously find files and run commands.",
      ref: "#ghi-chu-agent" },
    { id: "c4q8v2", type: "mcq",
      q: "A long agent task is filling the context window with unrelated detail. According to the chapter, which mechanism helps keep context focused?",
      options: [
        "Delegate separate tasks to Sub-Agents",
        "Switch the session to an MCP server",
        "Raise the plan's AI Credit allowance",
        "Save the task as a prompt file"
      ],
      answer: 0,
      explain: "Sub-Agents take separate tasks so the main context stays focused. Option C is the strongest distractor because credits sound like a resource limit, but credits control usage, not context size or task delegation.",
      ref: "#ghi-chu-agent" },
    { id: "c4q9v2", type: "mcq",
      q: "You want Copilot to call an external tool server to extend what it can do. Which feature provides this?",
      options: [
        "MCP (Model Context Protocol)",
        "Spaces",
        "A prompt file",
        "A Sub-Agent"
      ],
      answer: 0,
      explain: "MCP connects Copilot to external tool servers to extend its capabilities. Option D is the strongest distractor because both extend agent behavior, but Sub-Agents delegate tasks within the agent, not connect external tool servers.",
      ref: "#ghi-chu-agent" },
    { id: "c4q10v2", type: "mcq",
      q: "Which pair correctly matches these two features to their purposes?",
      options: [
        "Spaces = share code as context; Spark = build an app from natural language",
        "Spaces = build an app; Spark = share code as context",
        "Spaces = connect external tools; Spark = summarize PRs",
        "Spaces = save reusable prompts; Spark = review code"
      ],
      answer: 0,
      explain: "Spaces is a place to share code as context, and Spark builds apps from a natural-language description. Option B is the strongest distractor because it just swaps the two definitions.",
      ref: "#ghi-chu-features" },
    { id: "c4q11v2", type: "mcq",
      q: "A team wants Copilot code review to enforce their own standards on every PR. What should they configure?",
      options: [
        "Instructions files that customize code review",
        "Prompt files for reusable one-off prompts",
        "A README section describing the standards",
        "A .gitconfig entry in each developer's environment"
      ],
      answer: 0,
      explain: "Copilot code review is customizable via instructions files. Option B is the strongest distractor because prompt files also configure Copilot, but they store reusable prompts rather than review standards.",
      ref: "#ghi-chu-features" },
    { id: "c4q12v2", type: "mcq",
      q: "A maintainer wants a human-readable summary of what a large pull request changed, not a line-by-line critique. Which feature matches?",
      options: [
        "PR summaries",
        "Copilot code review",
        "Copilot Edits",
        "Spark"
      ],
      answer: 0,
      explain: "PR summaries auto-summarize the changes in a pull request. Option B is the strongest distractor because it also operates on PRs, but code review suggests improvements rather than summarizing the change set.",
      ref: "#ghi-chu-features" },
    { id: "c4q13v2", type: "fill",
      q: "Reusable prompts saved for consistent responses are stored in ___ files.",
      answer: ["prompt", "prompt file"],
      explain: "Prompt files hold reusable prompts so responses stay consistent.",
      ref: "#ghi-chu-features" },
    { id: "c4q14v2", type: "mcq",
      q: "An organization admin needs to review Copilot audit activity and manage subscriptions programmatically. Which combination fits?",
      options: [
        "Audit log events plus the REST API",
        "Copilot Edits plus Sub-Agents",
        "Spaces plus Spark",
        "Content exclusions plus prompt files"
      ],
      answer: 0,
      explain: "Admins review audit log events and manage subscriptions via the REST API. Option D is the strongest distractor because both are real admin-adjacent controls, but exclusions and prompt files do not cover audit review or subscription management.",
      ref: "#ghi-chu-org" }
  ],
  cards: [
    { id: "c4f1v2", front: "Install Copilot CLI?", back: "Install GitHub CLI, run gh auth login, use gh copilot", hint: "no gh copilot login" },
    { id: "c4f2v2", front: "suggest vs explain?", back: "suggest = description to command; explain = command to description", hint: "direction" },
    { id: "c4f3v2", front: "Interactive CLI symbols?", back: "@path attaches a file; #number attaches an issue/PR", hint: "@file #issue" },
    { id: "c4f4v2", front: "Enter CLI chat mode?", back: "gh copilot (no subcommand)", hint: "interactive" },
    { id: "c4f5v2", front: "Agent Mode?", back: "Multi-step goal: find files, edit, run commands, report", hint: "autonomous" },
    { id: "c4f6v2", front: "Sub-Agents?", back: "Delegate separate tasks to optimize context", hint: "context" },
    { id: "c4f7v2", front: "Copilot Edits?", back: "Edit multiple files in one pass, preview diff, accept/reject", hint: "multi-file diff" },
    { id: "c4f8v2", front: "MCP?", back: "Model Context Protocol: connect to external tool servers", hint: "external tools" },
    { id: "c4f9v2", front: "Spaces?", back: "Share code as Copilot context", hint: "context, not app builder" },
    { id: "c4f10v2", front: "Spark?", back: "Build an app from a natural-language description", hint: "app builder" },
    { id: "c4f11v2", front: "Customize code review?", back: "Instructions files", hint: "not prompt files" },
    { id: "c4f12v2", front: "PR summaries vs code review?", back: "Summary = what changed; review = suggest improvements", hint: "summary vs critique" },
    { id: "c4f13v2", front: "Org admin scope?", back: "Policy, Code Review policies, audit logs, REST API subscriptions", hint: "audit + API" }
  ]
};
