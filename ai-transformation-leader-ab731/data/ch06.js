window.CH06 = {
  quiz: [
    { id: "a6q1v2", type: "mcq",
      q: "A team must build, evaluate, and deploy a custom generative AI app on Azure while comparing several models. Which offering is the platform for this work?",
      options: [
        "Azure AI Vision",
        "Microsoft Foundry",
        "Azure AI Search",
        "Copilot Studio"
      ],
      answer: 1,
      explain: "Foundry is the platform for building, evaluating, and deploying AI apps and models on Azure. The strongest distractor, Azure AI Vision, is one Foundry tool for image analysis, not the build/evaluate/deploy platform.",
      ref: "#ghi-chu-foundry" },
    { id: "a6q2v2", type: "mcq",
      q: "A claims team needs to extract text from scanned receipts and identify objects in damage photos. Which Foundry Tool fits?",
      options: [
        "Azure AI Vision",
        "Azure AI Search",
        "Foundry model catalog",
        "Microsoft Graph"
      ],
      answer: 0,
      explain: "Azure AI Vision analyzes images to detect objects, read text, and describe scenes. The strongest distractor, Search, indexes and retrieves text for grounding rather than analyzing image content.",
      ref: "#ghi-chu-tools" },
    { id: "a6q3v2", type: "mcq",
      q: "An assistant must answer from 50,000 internal policy PDFs and ground each response in the documents. Which tool supplies the retrieval layer?",
      options: [
        "Azure AI Vision",
        "Foundry model catalog",
        "Azure AI Search",
        "Copilot Studio"
      ],
      answer: 2,
      explain: "Azure AI Search indexes and retrieves your content, which powers RAG grounding. The strongest distractor is Vision, which handles images rather than text retrieval over documents.",
      ref: "#ghi-chu-tools" },
    { id: "a6q4v2", type: "multi",
      q: "Which factors belong in a Foundry model decision? (Select all that apply.)",
      options: [
        "Task fit, such as generate, classify, or extract",
        "Quality versus cost",
        "Scale and latency",
        "The largest model available, regardless of task fit"
      ],
      answer: [0, 1, 2],
      explain: "Task fit, quality versus cost, and scale/latency (plus security and compliance) drive model choice. The strongest incorrect option mistakes raw size for value; the most capable model is not automatically the right one.",
      ref: "#ghi-chu-chon-model" },
    { id: "a6q5v2", type: "mcq",
      q: "A high-volume classification job has a clear accuracy threshold. A much larger model scores slightly higher but costs far more. What does the chapter recommend?",
      options: [
        "Pick the smallest model that meets the quality bar",
        "Pick the largest model, since capability always wins",
        "Pick the model with the lowest latency even if it misses the bar",
        "Pick the model with the largest context window regardless of task"
      ],
      answer: 0,
      explain: "Right-sizing means choosing the smallest model that meets requirements, which usually gives the best value. The strongest distractor, always choosing the largest model, ignores cost and can overspend for marginal gain.",
      ref: "#ghi-chu-chon-model" },
    { id: "a6q6v2", type: "mcq",
      q: "Why does Foundry's evaluation capability matter to a business leader choosing a model?",
      options: [
        "It ensures the largest model is automatically selected",
        "It lets teams compare models on evidence before committing",
        "It replaces security and data-residency checks",
        "It removes the need to define task fit"
      ],
      answer: 1,
      explain: "Foundry supports evaluation so model decisions are evidence-based rather than guesswork. The strongest distractor assumes evaluation picks the biggest model; in fact it lets teams compare against their own task and cost criteria.",
      ref: "#ghi-chu-chon-model" },
    { id: "a6q7v2", type: "mcq",
      q: "A regulated bank likes Foundry's Azure scale but assumes compliance is automatic. What is the accurate position?",
      options: [
        "It inherits Azure scale and security, but residency and compliance still need verification",
        "Inheriting Azure security means data-residency checks can be skipped",
        "Azure scale guarantees compliance with every local law",
        "Security inheritance removes the need for governance"
      ],
      answer: 0,
      explain: "Foundry inherits Azure scale and security, yet teams must still verify data residency, access, and compliance. The strongest distractor confuses inherited security with automatic residency compliance.",
      ref: "#ghi-chu-foundry" },
    { id: "a6q8v2", type: "mcq",
      q: "A RAG assistant must cite internal documents. Which pairing correctly separates retrieval from generation?",
      options: [
        "Azure AI Vision reads the documents, and a model indexes them",
        "The model catalog retrieves documents, and Search generates answers",
        "Copilot Studio alone, with no data source",
        "Azure AI Search retrieves relevant content, and a model generates the grounded answer"
      ],
      answer: 3,
      explain: "Search supplies the retrieval/grounding layer, and the model generates the answer from that context. The strongest distractor swaps the roles of the model catalog and Search, which would break the RAG design.",
      ref: "#ghi-chu-tools" },
    { id: "a6q9v2", type: "fill",
      q: "Azure AI ___ indexes and retrieves your content to ground RAG answers.",
      answer: ["search"],
      explain: "Azure AI Search is the indexing and retrieval service behind RAG grounding.",
      ref: "#ghi-chu-tools" },
    { id: "a6q10v2", type: "multi",
      q: "Which are Foundry Tools or components named in this chapter? (Select all that apply.)",
      options: [
        "Azure AI Vision",
        "Azure AI Search",
        "Foundry model catalog",
        "Microsoft Graph as the image-analysis engine"
      ],
      answer: [0, 1, 2],
      explain: "Vision, Search, and the model catalog are Foundry Tools/components. The strongest incorrect option confuses Microsoft Graph's context role with Foundry's image-analysis capability.",
      ref: "#ghi-chu-tools" },
    { id: "a6q11v2", type: "mcq",
      q: "Before deploying a Foundry solution in the EU, which checks does the chapter emphasize?",
      options: [
        "Security, data residency, and compliance requirements",
        "Latency benchmarks alone, since residency is handled by Azure",
        "Cost per token alone, since security is inherited automatically",
        "Task fit alone, since compliance is a legal-team formality"
      ],
      answer: 0,
      explain: "Security, data residency, and compliance are the pre-deployment checks. The strongest distractor assumes Azure inheritance eliminates residency work; it does not, so those checks still apply.",
      ref: "#ghi-chu-chon-model" },
    { id: "a6q12v2", type: "mcq",
      q: "How should a leader describe Foundry's relationship to its tools?",
      options: [
        "Foundry is only the model catalog; Vision and Search sit outside it",
        "Foundry is a single prebuilt chatbot, not a platform",
        "Foundry is the platform; Vision, Search, and the catalog are building blocks",
        "Foundry is an Azure billing tier rather than a build environment"
      ],
      answer: 2,
      explain: "Foundry is the platform, and its tools are composable building blocks. The strongest distractor reduces Foundry to just the catalog, missing that Vision and Search are also Foundry Tools.",
      ref: "#ghi-chu-foundry" }
  ],
  cards: [
    { id: "a6f1v2", front: "Foundry role?", back: "Platform to build, evaluate, and deploy AI apps on Azure", hint: "platform" },
    { id: "a6f2v2", front: "Vision does?", back: "Analyze images: objects, text, scenes", hint: "images" },
    { id: "a6f3v2", front: "Search does?", back: "Index and retrieve content to ground RAG", hint: "retrieval" },
    { id: "a6f4v2", front: "Model catalog?", back: "Choose models by capability, cost, and task", hint: "catalog" },
    { id: "a6f5v2", front: "Model choice factors?", back: "Task fit, quality vs cost, scale/latency, security/compliance", hint: "4" },
    { id: "a6f6v2", front: "Right-size rule?", back: "Smallest model that meets the quality bar", hint: "smallest" },
    { id: "a6f7v2", front: "RAG split?", back: "Search retrieves; the model generates", hint: "split" },
    { id: "a6f8v2", front: "Evaluation value?", back: "Evidence-based model choice before committing", hint: "evidence" },
    { id: "a6f9v2", front: "Foundry benefit caveat?", back: "Azure scale + security, but verify residency/compliance", hint: "verify" },
    { id: "a6f10v2", front: "Vision vs Search trap?", back: "Vision = images; Search = retrieval", hint: "trap" },
    { id: "a6f11v2", front: "Pre-deploy checks?", back: "Security, residency, compliance", hint: "3" },
    { id: "a6f12v2", front: "Foundry and tools?", back: "Platform plus composable building blocks", hint: "blocks" }
  ]
};
