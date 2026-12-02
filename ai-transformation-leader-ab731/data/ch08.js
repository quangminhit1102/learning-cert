window.CH08 = {
  quiz: [
    { id: "a8q1v2", type: "mcq",
      q: "A firm is about to deploy Copilot and needs one group to own rollout, training, communications, and feedback. Which group fits?",
      options: [
        "The AI council",
        "The legal department alone",
        "The adoption team",
        "The Foundry model catalog"
      ],
      answer: 2,
      explain: "The adoption team owns the change: rollout, training, communications, and feedback. The strongest distractor, the AI council, sets strategy and oversight rather than executing rollout and training.",
      ref: "#ghi-chu-team" },
    { id: "a8q2v2", type: "multi",
      q: "Which are barriers to AI adoption named in this chapter? (Select all that apply.)",
      options: [
        "Skills gaps",
        "Trust and uncertainty",
        "Cost concerns",
        "Strong executive sponsorship"
      ],
      answer: [0, 1, 2],
      explain: "Skills gaps, trust/uncertainty, and cost concerns are barriers, along with change resistance and data/security worries. The strongest incorrect option is actually an enabler, not a barrier.",
      ref: "#ghi-chu-barriers" },
    { id: "a8q3v2", type: "mcq",
      q: "Adoption is stalling in regional offices despite central training. What does the chapter recommend?",
      options: [
        "Recruit enthusiastic early adopters in each team to mentor peers and share wins",
        "Centralize all support further at headquarters",
        "Replace the adoption team with external auditors",
        "Wait for usage to grow on its own"
      ],
      answer: 0,
      explain: "An AI champions program recruits early adopters in each team to mentor peers and share success stories, multiplying adoption. The strongest distractor, centralizing further, ignores the local-peer effect the chapter describes.",
      ref: "#ghi-chu-barriers" },
    { id: "a8q4v2", type: "mcq",
      q: "An employee already has an eligible Microsoft 365 subscription. Which Copilot capability may be included without a separate paid Copilot subscription?",
      options: [
        "Pay-as-you-go agents only",
        "Chat included with eligible Microsoft 365 subscriptions",
        "Commitment-tier Foundry Tools",
        "A one-time lifetime Copilot license"
      ],
      answer: 1,
      explain: "Chat is included with eligible Microsoft 365 subscriptions; agents can also be billed pay-as-you-go. The strongest distractor, Foundry commitment tiers, belongs to Foundry Tools rather than Copilot chat.",
      ref: "#ghi-chu-licensing" },
    { id: "a8q5v2", type: "multi",
      q: "Which are Copilot licensing or billing options named in the chapter? (Select all that apply.)",
      options: [
        "Paid subscriptions",
        "Chat included with eligible Microsoft 365 subscriptions",
        "Pay-as-you-go for agents",
        "One lifetime license covering unlimited agents"
      ],
      answer: [0, 1, 2],
      explain: "Paid subscriptions, included chat, and pay-as-you-go agents are the Copilot options. The strongest incorrect option invents a lifetime license, which is not one of the models described.",
      ref: "#ghi-chu-licensing" },
    { id: "a8q6v2", type: "multi",
      q: "Which are Foundry Tools subscription models? (Select all that apply.)",
      options: [
        "Pay-as-you-go",
        "Commitment tiers",
        "Seat-based perpetual licenses",
        "A free tier with unlimited usage"
      ],
      answer: [0, 1],
      explain: "Foundry Tools use pay-as-you-go and commitment tiers. The strongest incorrect option borrows a traditional software licensing model that the chapter does not list.",
      ref: "#ghi-chu-licensing" },
    { id: "a8q7v2", type: "mcq",
      q: "A pilot uses pay-as-you-go agents and usage triples in a month. What does the chapter say prevents surprise spend?",
      options: [
        "A one-time purchase that removes future billing",
        "Relying on the vendor to cap all spending automatically",
        "Choosing the largest commitment tier without forecasting",
        "Forecasts, budgets, and monitoring of usage-based spend"
      ],
      answer: 3,
      explain: "Usage-based models can grow quickly, so forecasts, budgets, and monitoring are required. The strongest distractor, buying a large commitment without forecasting, can lock in cost without controlling actual consumption.",
      ref: "#ghi-chu-licensing" },
    { id: "a8q8v2", type: "mcq",
      q: "A new Copilot agent will read HR records and send summaries externally. Which impact area covers the new access paths and threat surface?",
      options: [
        "Data",
        "Privacy",
        "Security",
        "Cost"
      ],
      answer: 2,
      explain: "Security impacts cover new access paths and the expanded threat surface. The strongest distractor, privacy, concerns personal data handling and compliance rather than access paths and threats.",
      ref: "#ghi-chu-impacts" },
    { id: "a8q9v2", type: "mcq",
      q: "A department expects steady, heavy agent usage for the next two years. Which model often fits best?",
      options: [
        "Pure pay-as-you-go for every request",
        "A subscription or commitment tier",
        "No licensing at all",
        "Random per-request billing"
      ],
      answer: 1,
      explain: "Predictable, heavy use often suits subscriptions or commitment tiers, while variable or experimental use suits pay-as-you-go. The strongest distractor, pure pay-as-you-go, fits variable usage rather than steady high volume.",
      ref: "#ghi-chu-licensing" },
    { id: "a8q10v2", type: "fill",
      q: "An AI ___ program recruits early adopters to mentor peers and share success stories.",
      answer: ["champions"],
      explain: "An AI champions program uses early adopters to mentor peers and accelerate adoption.",
      ref: "#ghi-chu-barriers" },
    { id: "a8q11v2", type: "multi",
      q: "Which impacts should an adoption plan address? (Select all that apply.)",
      options: [
        "Data",
        "Security",
        "Privacy",
        "Job title changes"
      ],
      answer: [0, 1, 2],
      explain: "Data, security, and privacy are impacts to plan for, alongside cost. The strongest incorrect option is a plausible organizational change, but the chapter's impact list does not include job titles.",
      ref: "#ghi-chu-impacts" },
    { id: "a8q12v2", type: "mcq",
      q: "Which statement about pay-as-you-go for agents is correct?",
      options: [
        "It replaces all Copilot subscriptions",
        "It applies only to Foundry Tools, not Copilot",
        "It is a Copilot billing option for agents and still needs cost monitoring",
        "It eliminates the need for budgets"
      ],
      answer: 2,
      explain: "Pay-as-you-go for agents is a Copilot billing option, and usage-based spend still needs monitoring. The strongest distractor, that it applies only to Foundry Tools, ignores that Copilot agents also support pay-as-you-go.",
      ref: "#ghi-chu-licensing" }
  ],
  cards: [
    { id: "a8f1v2", front: "Adoption team owns?", back: "Rollout, training, communications, feedback", hint: "change" },
    { id: "a8f2v2", front: "Adoption team includes?", back: "Business, IT, security, change management", hint: "cross-fn" },
    { id: "a8f3v2", front: "Five adoption barriers?", back: "Skills, trust, cost, change resistance, data/security", hint: "5" },
    { id: "a8f4v2", front: "Champions program?", back: "Early adopters mentor peers and share wins", hint: "multiply" },
    { id: "a8f5v2", front: "Impacts to plan?", back: "Data, security, privacy, cost", hint: "4" },
    { id: "a8f6v2", front: "Copilot options?", back: "Subscriptions, chat in M365, PAYG agents", hint: "3" },
    { id: "a8f7v2", front: "Foundry models?", back: "Pay-as-you-go and commitment tiers", hint: "2" },
    { id: "a8f8v2", front: "Heavy predictable use?", back: "Subscription or commitment tier", hint: "commit" },
    { id: "a8f9v2", front: "Variable/experimental use?", back: "Pay-as-you-go", hint: "PAYG" },
    { id: "a8f10v2", front: "Why cost governance?", back: "Usage spend can grow fast without forecasts", hint: "budget" },
    { id: "a8f11v2", front: "Chat included with?", back: "Eligible Microsoft 365 subscriptions", hint: "M365" },
    { id: "a8f12v2", front: "Security vs privacy impact?", back: "Access paths/threats vs personal data handling", hint: "trap" }
  ]
};
