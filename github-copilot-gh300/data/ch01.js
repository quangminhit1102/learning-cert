window.CH01 = {
  quiz: [
    { id: "c1q1v2", type: "mcq",
      q: "A candidate scores 690 on GH-300. Which statement about the result and retake is correct?",
      options: [
        "Fail; the first retake becomes available after 24 hours",
        "Pass; the 1,000-point scale rounds the score up",
        "Fail; a retake is only allowed after 30 days",
        "Pass; 690 clears the 600 point minimum"
      ],
      answer: 0,
      explain: "The pass mark is 700 out of 1,000, so 690 fails, and the first retake is allowed after 24 hours. Option B is the strongest distractor because it assumes rounding, but no rounding rule exists on the reported score.",
      ref: "#ghi-chu-exam" },
    { id: "c1q2v2", type: "mcq",
      q: "A manager asks how long the GH-300 appointment lasts and how long the credential stays valid after passing. Which pair is correct?",
      options: [
        "100 minutes to sit; valid for 2 years",
        "90 minutes to sit; valid for 3 years",
        "100 minutes to sit; valid for 3 years",
        "120 minutes to sit; valid indefinitely"
      ],
      answer: 0,
      explain: "The exam runs 100 minutes and the credential is valid for 2 years before recertification. Option D is the strongest distractor because it keeps the correct duration idea but wrongly treats the credential as permanent.",
      ref: "#ghi-chu-exam" },
    { id: "c1q3v2", type: "mcq",
      q: "Why does the chapter recommend registering for GH-300 with a personal Microsoft account (MSA)?",
      options: [
        "So exam records are not lost if you leave an organization",
        "So Copilot Free features unlock on the account",
        "Because Pearson VUE accepts no other account type",
        "Because interactive components require an MSA"
      ],
      answer: 0,
      explain: "An MSA keeps your records with you even if your organizational access changes. Option C is the strongest distractor because Pearson VUE is the scheduling vendor, but the reason given for an MSA is record ownership, not vendor policy.",
      ref: "#ghi-chu-exam" },
    { id: "c1q4v2", type: "mcq",
      q: "Which pair correctly distinguishes the Assistive and Agentic capability groups?",
      options: [
        "Assistive suggests while you work; Agentic works multiple steps toward a goal",
        "Assistive runs multi-step tasks; Agentic suggests code as you type",
        "Assistive only works in the CLI; Agentic only works in the IDE",
        "Assistive uses third-party models; Agentic uses only first-party models"
      ],
      answer: 0,
      explain: "Assistive responds while you work and you review each item, whereas Agentic takes a goal and performs several steps such as researching the repo and preparing a PR. Option B is the strongest distractor because it simply swaps the two definitions.",
      ref: "#ghi-chu-copilot" },
    { id: "c1q5v2", type: "mcq",
      q: "A team adopts an instructions file, a reusable prompt, a custom agent, and an MCP server. Which categorization is correct?",
      options: [
        "The first three are Customizations; the MCP server is External AI",
        "All four are Customizations because the team configured them",
        "All four are External AI because they are optional add-ons",
        "Only the MCP server is Customizations; the rest are External AI"
      ],
      answer: 0,
      explain: "Customizations covers instructions, reusable prompts, repo context, tools, agent skills, and custom agents, while third-party tools such as MCP servers belong to External AI. Option B is the strongest distractor because 'we configured it' feels like customization, but the group is defined by what the capability is, not who enabled it.",
      ref: "#ghi-chu-copilot" },
    { id: "c1q6v2", type: "mcq",
      q: "A growing company wants the cheapest seat-based plan that still provides centralized management and policy control. Which plan fits?",
      options: [
        "Copilot Business at $19/seat/month",
        "Copilot Enterprise at $39/seat/month",
        "Copilot Pro at $10/month",
        "Copilot Pro+ at $39/month"
      ],
      answer: 0,
      explain: "Business is the entry organization plan with centralized management at $19/seat/month; Enterprise adds a larger credit pool and enterprise-grade capabilities at a higher price. Option B is the strongest distractor because it also offers centralized management, but it is not the cheapest fit for the stated need.",
      ref: "#ghi-chu-plans" },
    { id: "c1q7v2", type: "mcq",
      q: "A Copilot Free user tries to switch to a different model and to use Copilot Chat skills. What is the accurate outcome?",
      options: [
        "Neither works; Free uses auto model selection and has no Chat skills",
        "Model switching works, but Chat skills are unavailable",
        "Chat skills work, but model switching is unavailable",
        "Both work, limited only by the monthly credit allowance"
      ],
      answer: 0,
      explain: "Free (like Student) uses auto model selection only and lacks Copilot Chat skills. Option A is right for both; option B is the strongest distractor because it assumes paid-style model choice is the only gap.",
      ref: "#ghi-chu-plans" },
    { id: "c1q8v2", type: "fill",
      q: "Copilot Free is limited to roughly ___ inline completions per month.",
      answer: ["2000", "2,000"],
      explain: "Free is capped at about 2,000 completions per month, alongside auto-only model selection and no Chat skills.",
      ref: "#ghi-chu-plans" },
    { id: "c1q9v2", type: "mcq",
      q: "A Pro subscriber sees 'Base 1,000 (+500 flex)' AI Credits. What does this mean?",
      options: [
        "Credits meter model usage, with flex credits added to the base allowance",
        "Credits are a speed boost applied to IDE completions",
        "Credits buy additional private repositories",
        "Credits apply only to Free and Student plans"
      ],
      answer: 0,
      explain: "AI Credits measure model usage within a monthly allowance, and Pro lists a base pool plus flex credits. Option B is the strongest distractor because it confuses unit-of-usage with a performance feature.",
      ref: "#ghi-chu-plans" },
    { id: "c1q10v2", type: "mcq",
      q: "Business and Enterprise are both seat-based. Which statement about their difference is accurate?",
      options: [
        "Enterprise costs more per seat and adds a larger credit pool plus enterprise-grade capabilities",
        "Business includes everything in Enterprise but at a lower price",
        "Enterprise targets individuals while Business targets organizations",
        "Business provides more AI Credits per seat than Enterprise"
      ],
      answer: 0,
      explain: "Enterprise is priced higher, carries more credits per user, and adds enterprise-grade capabilities on top of Business. Option D is the strongest distractor because it reverses the credit relationship.",
      ref: "#ghi-chu-plans" },
    { id: "c1q11v2", type: "mcq",
      q: "A company standardizes on GitHub Enterprise Server and asks whether Copilot can be deployed there. What is correct?",
      options: [
        "Copilot is not currently available on GitHub Enterprise Server",
        "Copilot is available there but only on the Free plan",
        "Copilot is available there at a discount versus Cloud",
        "Copilot is available there only through MCP servers"
      ],
      answer: 0,
      explain: "The chapter states Copilot is not currently available on GitHub Enterprise Server. Option C is the strongest distractor because it invents a pricing difference instead of an availability gap.",
      ref: "#ghi-chu-plans" },
    { id: "c1q12v2", type: "mcq",
      q: "A verified student compares Copilot Student with Copilot Free using the plan table. Which comparison is accurate?",
      options: [
        "Both are free; Student is for verified students and both use auto model selection",
        "Student allows manual model selection while Free does not",
        "Free is for students while Student is the general trial",
        "Student carries more AI Credits than Pro"
      ],
      answer: 0,
      explain: "Free and Student are both free and both use auto model selection only; Student is simply aimed at verified students. Option B is the strongest distractor because it assumes the student tier unlocks manual model choice.",
      ref: "#ghi-chu-plans" },
    { id: "c1q13v2", type: "mcq",
      q: "Which exam detail is stated correctly for GH-300?",
      options: [
        "Proctored, 100 minutes, first retake after 24 hours",
        "Unproctored, 100 minutes, retake immediately",
        "Proctored, 90 minutes, retake after 7 days",
        "Proctored, 120 minutes, retake after 24 hours"
      ],
      answer: 0,
      explain: "The exam is proctored, lasts 100 minutes, and allows a first retake after 24 hours. Option D is the strongest distractor because it preserves the retake timing but distorts the duration.",
      ref: "#ghi-chu-exam" },
    { id: "c1q14v2", type: "mcq",
      q: "An AI power user needs roughly 3,900 base AI Credits at the lowest individual price. Which plan matches?",
      options: [
        "Copilot Pro+ at $39/month",
        "Copilot Pro at $10/month plus flex credits",
        "Copilot Max at $100/month",
        "Copilot Business at $19/seat/month"
      ],
      answer: 0,
      explain: "Pro+ offers a 3,900 base credit pool targeted at AI power users at $39/month. Option C is the strongest distractor because Max has more credits, but it is not the lowest-price plan meeting the stated need.",
      ref: "#ghi-chu-plans" }
  ],
  cards: [
    { id: "c1f1v2", front: "GH-300 pass score?", back: ">= 700 out of 1,000 (not 600)", hint: "690 fails" },
    { id: "c1f2v2", front: "Exam duration and format?", back: "100 minutes, proctored, may include interactive components", hint: "1h40" },
    { id: "c1f3v2", front: "Credential validity?", back: "2 years, then Microsoft recertification", hint: "not forever" },
    { id: "c1f4v2", front: "GH-300 languages?", back: "EN, ES, PT(BR), KO, JA", hint: "no Vietnamese" },
    { id: "c1f5v2", front: "Retake rule?", back: "First retake after 24 hours; later retakes wait longer", hint: "24h" },
    { id: "c1f6v2", front: "Four capability groups?", back: "Assistive, Agentic, Customizations, External AI", hint: "A A C E" },
    { id: "c1f7v2", front: "Assistive vs Agentic?", back: "Assistive = suggest as you work; Agentic = multi-step toward a goal", hint: "you review each vs goal" },
    { id: "c1f8v2", front: "What does Customizations cover?", back: "Instructions, reusable prompts, repo context, tools, agent skills, custom agents", hint: "shape responses" },
    { id: "c1f9v2", front: "What is External AI?", back: "Third-party agents/models/tools (incl. MCP) under the same protections", hint: "not Customizations" },
    { id: "c1f10v2", front: "Plan prices?", back: "Pro $10, Pro+ $39, Max $100, Business $19/seat, Enterprise $39/seat", hint: "seat vs individual" },
    { id: "c1f11v2", front: "Copilot Free limits?", back: "Auto model only, ~2,000 completions/month, no Chat skills", hint: "3 limits" },
    { id: "c1f12v2", front: "Free vs Student?", back: "Both free + auto model; Student is for verified students", hint: "no manual model" },
    { id: "c1f13v2", front: "Copilot on GitHub Enterprise Server?", back: "Not currently available", hint: "Cloud only" },
    { id: "c1f14v2", front: "AI Credits?", back: "Unit measuring model usage; Pro adds flex to a base pool", hint: "not a speed boost" }
  ]
};
