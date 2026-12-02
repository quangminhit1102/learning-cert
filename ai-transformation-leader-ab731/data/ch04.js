window.CH04 = {
  quiz: [
    { id: "a4q1v2", type: "mcq",
      q: "A product team wants to turn a messy sales spreadsheet into a trend summary and then a leadership slide deck. Which pairing best matches Copilot experiences to those steps?",
      options: [
        "Copilot in Excel for the analysis, then in PowerPoint for the deck",
        "Copilot in Teams for the analysis, then in Outlook for the final deck",
        "Copilot in Word for the analysis, then in Excel for the deck",
        "Copilot Chat alone, because it replaces all the apps"
      ],
      answer: 0,
      explain: "Analysis and visualization map to Excel and PowerPoint. Teams handles meetings and Outlook handles email, so pairing those with analysis is the strongest misdirection; Copilot Chat supports Q&A but does not replace the app experiences.",
      ref: "#ghi-chu-map" },
    { id: "a4q2v2", type: "mcq",
      q: "Why can Copilot summarize a file a user has open but refuse to surface a different file the user cannot access?",
      options: [
        "Microsoft Graph enforces the same permissions as direct access",
        "Copilot caches only the files that are currently open",
        "The premium edition removes permission checks for speed",
        "Graph indexes only public content and skips all private files"
      ],
      answer: 0,
      explain: "Graph grounds Copilot in organizational data while enforcing the user's existing permissions, so inaccessible content stays hidden. Caching open files and premium editions overriding permissions are misconceptions; the strongest distractor invents a licensing shortcut that does not exist.",
      ref: "#ghi-chu-graph" },
    { id: "a4q3v2", type: "mcq",
      q: "An employee uses Copilot Chat without a license that provides work context. What should they expect?",
      options: [
        "General assistance, without grounding in their work data",
        "Full organizational context because Chat always reads Graph",
        "No answers at all until a license is purchased",
        "Access to colleagues' calendars for scheduling"
      ],
      answer: 0,
      explain: "Without the licensing that supplies work context, Copilot Chat behaves like a general assistant. Assuming it always reads Graph is the strongest distractor; the chapter says organizational grounding depends on the license.",
      ref: "#ghi-chu-phien-ban" },
    { id: "a4q4v2", type: "mcq",
      q: "Two departments report very different Copilot capabilities. What is the most likely explanation?",
      options: [
        "Licenses/editions differ in features and data access",
        "Copilot changes behavior based on the user's screen size",
        "All editions are identical, so one department must be mistaken",
        "The newer browser version always unlocks every feature"
      ],
      answer: 0,
      explain: "Feature availability and work-data grounding depend on the license or edition. Screen size and browser version do not grant capabilities, and the claim that all editions are identical is the strongest misconception the chapter warns against.",
      ref: "#ghi-chu-phien-ban" },
    { id: "a4q5v2", type: "multi",
      q: "Which measures mitigate Copilot risk as described in the chapter? (Select all that apply.)",
      options: [
        "Review and minimize permissions using least privilege",
        "Apply responsible AI and content safety controls",
        "Keep humans in the loop for sensitive outputs",
        "Disable usage monitoring to protect privacy"
      ],
      answer: [0, 1, 2],
      explain: "Least privilege, responsible AI controls, and human review reduce risk; the chapter also calls for monitoring and validating against trusted sources. Disabling monitoring removes oversight rather than protecting it, so it is the plausible but incorrect option.",
      ref: "#ghi-chu-researcher" },
    { id: "a4q6v2", type: "mcq",
      q: "A finance analyst needs an agent that performs advanced data analysis across large datasets, and a strategist needs deep multi-source research. Which agents fit?",
      options: [
        "Analyst for the data analysis; Researcher for the deep research",
        "Researcher for the data analysis; Analyst for the deep research",
        "Word and Excel, because they are the only agents",
        "Graph and Entra, because they handle analysis"
      ],
      answer: 0,
      explain: "Analyst handles advanced data analysis and Researcher handles deep research. Swapping them is the strongest distractor, since both names sound plausible but cover different work; Word, Excel, Graph, and Entra are not these agents.",
      ref: "#ghi-chu-researcher" },
    { id: "a4q7v2", type: "mcq",
      q: "After launch, a team wants to keep Copilot answers trustworthy. Which practice does the chapter recommend?",
      options: [
        "Monitor usage and validate answers against trusted sources",
        "Trust the answers once the correct premium license is purchased",
        "Rely on content safety filters and skip validation",
        "Remove human review to speed up sensitive workflows"
      ],
      answer: 0,
      explain: "Mitigation continues after launch: monitor usage and validate answers against trusted sources. A license enables features but does not guarantee accuracy, and content filtering alone is the strongest partial measure but does not replace validation.",
      ref: "#ghi-chu-researcher" },
    { id: "a4q8v2", type: "mcq",
      q: "A sales director wants automatic recaps and action items after client calls. Which Copilot experience fits, and why?",
      options: [
        "Copilot in Teams, which produces recaps and action items",
        "Copilot in Excel, because the calls contain numeric data",
        "Copilot in PowerPoint, because recaps become slides",
        "Microsoft Graph, because it stores the transcript"
      ],
      answer: 0,
      explain: "Teams Copilot is the meeting experience for recaps, action items, and follow-ups. Graph is the context layer rather than an app experience, which is the strongest distractor, and Excel or PowerPoint do not own meeting recaps.",
      ref: "#ghi-chu-map" },
    { id: "a4q9v2", type: "fill",
      q: "Microsoft ___ is the permission-aware context layer that exposes organizational data to Copilot.",
      answer: ["graph"],
      explain: "Microsoft Graph.",
      ref: "#ghi-chu-graph" },
    { id: "a4q10v2", type: "multi",
      q: "Which tasks are appropriate for Copilot as described in the chapter? (Select all that apply.)",
      options: [
        "Drafting a document in Word",
        "Summarizing an email thread in Outlook",
        "Creating a slide outline in PowerPoint",
        "Approving a sensitive customer refund with no human review"
      ],
      answer: [0, 1, 2],
      explain: "Drafting, summarizing, and slide creation match Copilot's app capabilities. A sensitive refund approval with no human review conflicts with the requirement to keep humans in the loop, so it is the plausible but incorrect option.",
      ref: "#ghi-chu-map" },
    { id: "a4q11v2", type: "mcq",
      q: "Copilot drafts a sensitive customer communication. What should happen before it is sent?",
      options: [
        "A human reviews and validates it against trusted sources",
        "It is sent automatically once content-safety filters pass",
        "It is escalated to the vendor for approval",
        "It is sent with a disclaimer instead of any review"
      ],
      answer: 0,
      explain: "Sensitive outputs need a human in the loop to review and validate against trusted sources. Passing a content filter is the strongest distractor, but filtering checks safety, not factual accuracy or business appropriateness.",
      ref: "#ghi-chu-researcher" },
    { id: "a4q12v2", type: "mcq",
      q: "A procurement lead asks which brand now covers Microsoft 365 Copilot. What is the accurate answer?",
      options: [
        "It has been consolidated under the Microsoft Copilot brand",
        "It was renamed to Copilot Studio Pro",
        "It is now sold as Azure Analyst",
        "It remains a separate brand from the main Microsoft Copilot brand"
      ],
      answer: 0,
      explain: "Product naming has consolidated Microsoft 365 Copilot under the Microsoft Copilot brand. Copilot Studio Pro and Azure Analyst are invented names, and treating it as a separate brand is the strongest distractor because naming has changed.",
      ref: "#ghi-chu-phien-ban" }
  ],
  cards: [
    { id: "a4f1v2", front: "Copilot in Teams does?", back: "Meeting recaps, action items, follow-ups", hint: "meetings" },
    { id: "a4f2v2", front: "Copilot Chat is?", back: "Web/mobile chat; uses work context only when licensed", hint: "chat" },
    { id: "a4f3v2", front: "Context layer?", back: "Microsoft Graph, enforcing permissions", hint: "Graph" },
    { id: "a4f4v2", front: "Why editions differ?", back: "Different features and data access by license", hint: "license" },
    { id: "a4f5v2", front: "Researcher / Analyst?", back: "Deep research / advanced data analysis agents", hint: "2 agents" },
    { id: "a4f6v2", front: "Mitigate risk how?", back: "Least privilege · RAI controls · human review · validate", hint: "controls" },
    { id: "a4f7v2", front: "Can Copilot show unpermitted content?", back: "No — Graph enforces the same permissions", hint: "no" },
    { id: "a4f8v2", front: "First mapping step?", back: "Break process into steps → match Copilot experiences", hint: "map" },
    { id: "a4f9v2", front: "M365 Copilot brand?", back: "Consolidated under Microsoft Copilot", hint: "brand" },
    { id: "a4f10v2", front: "Sensitive outputs?", back: "Human review before use", hint: "review" },
    { id: "a4f11v2", front: "Drafting/summarizing lives in?", back: "Word and Outlook", hint: "W/O" },
    { id: "a4f12v2", front: "Analysis/visualization lives in?", back: "Excel and PowerPoint", hint: "E/P" }
  ]
};
