window.CH05 = {
  quiz: [
    { id: "a5q1v2", type: "mcq",
      q: "An HR team wants an internal agent that answers only from approved policy documents and is used inside Teams. Which approach fits the chapter's guidance?",
      options: [
        "Buy an unrelated HR product and rebuild the policy corpus",
        "Build a new foundation model trained only on the policy text",
        "Extend with a Copilot Studio agent grounded in the policy source and published to Teams",
        "Extend Microsoft Graph so that it publishes the agent into Teams"
      ],
      answer: 2,
      explain: "A low-code Copilot Studio agent grounded in a knowledge source is the extend path; Studio also handles channel publishing. The strongest distractor is Graph: Graph supplies permission-aware organizational data, but it does not publish agents to Teams.",
      ref: "#ghi-chu-studio" },
    { id: "a5q2v2", type: "mcq",
      q: "A payroll process is standard across the industry and a certified vendor product already covers 95% of requirements. Leadership wants fast time-to-value. Which choice matches the build/buy/extend guidance?",
      options: [
        "Build a custom system to close the remaining 5% gap",
        "Buy the proven product and accept the small gap",
        "Extend Copilot with a brand-new foundation model",
        "Defer all AI until a product covers 100% of requirements"
      ],
      answer: 1,
      explain: "Buy is preferred when a proven product already fits, because it is fast and usually cheaper. Building gives more control but carries higher cost and effort, so the strongest distractor, custom-building for a 5% gap in a standard process, is not justified.",
      ref: "#ghi-chu-build-buy" },
    { id: "a5q3v2", type: "mcq",
      q: "An organization already uses prebuilt Copilot but needs it to reference project files in SharePoint and act on tickets in a service system. Which option is the best fit?",
      options: [
        "Build a separate model platform and migrate the content",
        "Buy a new copilot and re-onboard every user",
        "Replace Graph with a custom search index",
        "Extend Copilot using connectors and Graph connections"
      ],
      answer: 3,
      explain: "Extending reuses the existing platform while adding custom reach into your data and systems. The strongest distractor, replacing Graph with a custom index, is unnecessary and does not supply Graph's permission-aware context.",
      ref: "#ghi-chu-build-buy" },
    { id: "a5q4v2", type: "mcq",
      q: "A custom agent built on Graph returns a confidential memo to an intern who lacks access. According to the chapter, why should this not happen?",
      options: [
        "The agent intentionally caches all content for every user",
        "Graph enforces the user's existing permissions, surfacing only permitted content",
        "Graph strips permissions when it indexes organizational content",
        "The extensibility framework disables per-user access control"
      ],
      answer: 1,
      explain: "Graph enforces the same permissions as the underlying content, so the agent exposes only what the user may see. The strongest distractor is the belief that indexing removes permissions; in fact Graph preserves and enforces them.",
      ref: "#ghi-chu-graph" },
    { id: "a5q5v2", type: "multi",
      q: "Which statements describe the extensibility framework as defined in this chapter? (Select all that apply.)",
      options: [
        "Connectors and plugins let Copilot act on external systems and data",
        "Agents are specialized copilots for a domain or workflow",
        "Graph connections bring organizational content into context safely",
        "The framework removes the need to secure or govern extensions centrally"
      ],
      answer: [0, 1, 2],
      explain: "Connectors/plugins, agents, and Graph connections are the framework's pieces. The strongest incorrect option reverses its purpose: the framework exists precisely to govern how extensions are added, secured, and governed consistently.",
      ref: "#ghi-chu-extensibility" },
    { id: "a5q6v2", type: "mcq",
      q: "Which situation best justifies choosing build over buy or extend?",
      options: [
        "The process is unique and differentiating for the business",
        "A proven product already covers the need",
        "You only need to connect Copilot to existing systems",
        "The workflow is standard and a vendor already supports it"
      ],
      answer: 0,
      explain: "Build is for unique, differentiating processes where the value clearly justifies the higher cost and effort. The strongest distractor is connecting Copilot to existing systems, which is the extend path, not build.",
      ref: "#ghi-chu-build-buy" },
    { id: "a5q7v2", type: "mcq",
      q: "What is the main trade-off leadership accepts when choosing the build option?",
      options: [
        "Faster deployment, but a weaker fit for unique processes",
        "Lower cost, but a total loss of control",
        "More control, but higher cost and effort",
        "Platform reuse, but limited custom reach"
      ],
      answer: 2,
      explain: "Building gives more control at higher cost and effort. The strongest distractor describes the buy trade-off (fast, but may miss unique processes); platform reuse with limited custom reach is closer to extending.",
      ref: "#ghi-chu-build-buy" },
    { id: "a5q8v2", type: "mcq",
      q: "After a maker builds an internal agent in Copilot Studio, how does it reach employees who work in Teams?",
      options: [
        "Export it as a Graph connection",
        "Publish it to channels such as Teams or the web",
        "Convert it into a connector",
        "Register it in the Foundry model catalog"
      ],
      answer: 1,
      explain: "Copilot Studio publishes agents to channels such as Teams or the web. The strongest distractor confuses Graph with publishing: Graph is a data-context layer, not a distribution channel for agents.",
      ref: "#ghi-chu-studio" },
    { id: "a5q9v2", type: "fill",
      q: "The low-code environment for building custom copilots and agents is Copilot ___.",
      answer: ["studio"],
      explain: "Copilot Studio is the low-code builder for custom copilots and agents.",
      ref: "#ghi-chu-studio" },
    { id: "a5q10v2", type: "multi",
      q: "A Copilot Studio agent can do which of the following? (Select all that apply.)",
      options: [
        "Guarantee error-free output for every request",
        "Answer questions from a specific knowledge source",
        "Automate a workflow such as triage or approvals",
        "Connect to business systems through connectors"
      ],
      answer: [1, 2, 3],
      explain: "Agents can answer from knowledge sources, automate workflows, and connect to business systems. The strongest incorrect option confuses assistance with a guarantee; no system ensures zero errors.",
      ref: "#ghi-chu-studio" },
    { id: "a5q11v2", type: "mcq",
      q: "Two teams independently add plugins with different security reviews. What does adopting an extensibility framework primarily address?",
      options: [
        "It increases the number of connectors available to makers",
        "It removes the need for Graph permission checks",
        "It reduces model response latency",
        "It governs how extensions are added, secured, and governed consistently"
      ],
      answer: 3,
      explain: "The framework provides consistent, secure governance for extensions across the organization. The strongest distractor is about adding more connectors; the framework does not create connectors, it controls how connectors, agents, and Graph connections are introduced.",
      ref: "#ghi-chu-extensibility" },
    { id: "a5q12v2", type: "mcq",
      q: "A leader proposes building custom for every AI request to maximize control. Which guidance corrects this?",
      options: [
        "Default to buy or extend; build only when the value clearly justifies the cost",
        "Always build, because maximum control is the priority",
        "Always buy, because custom work is never justified",
        "Avoid extending, because it duplicates the platform"
      ],
      answer: 0,
      explain: "The default is to buy or extend, reserving build for unique, high-value needs. The strongest distractor, always build, ignores the higher cost and effort that build carries.",
      ref: "#ghi-chu-build-buy" }
  ],
  cards: [
    { id: "a5f1v2", front: "Copilot Studio role?", back: "Low-code builder for custom agents; connects data and automates workflows", hint: "low-code" },
    { id: "a5f2v2", front: "Buy vs build trigger?", back: "Buy = proven fit; build = unique, differentiating process", hint: "fit vs unique" },
    { id: "a5f3v2", front: "When to extend?", back: "Connect Copilot to your own data and systems", hint: "connect" },
    { id: "a5f4v2", front: "Build trade-off?", back: "More control, but higher cost and effort", hint: "cost" },
    { id: "a5f5v2", front: "Buy trade-off?", back: "Fast, but may miss unique processes", hint: "fast" },
    { id: "a5f6v2", front: "Extend trade-off?", back: "Reuse the platform, add custom reach", hint: "reuse" },
    { id: "a5f7v2", front: "Graph permission behavior?", back: "Enforces the user's existing permissions", hint: "same perms" },
    { id: "a5f8v2", front: "Extensibility pieces?", back: "Connectors/plugins, agents, Graph connections", hint: "3" },
    { id: "a5f9v2", front: "Framework purpose?", back: "Govern how extensions are added, secured, and governed", hint: "govern" },
    { id: "a5f10v2", front: "Publish an agent where?", back: "Channels such as Teams or the web", hint: "channels" },
    { id: "a5f11v2", front: "Agent capabilities?", back: "Answer, automate workflows, connect systems", hint: "3 verbs" },
    { id: "a5f12v2", front: "Default build guidance?", back: "Buy/extend first; build only if value justifies cost", hint: "default" }
  ]
};
