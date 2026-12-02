window.CH01 = {
  quiz: [
    { id: "a1q1v2", type: "mcq",
      q: "A claims team wants a tool that reads each incoming claim narrative and produces a plain-language summary plus a suggested next step for the adjuster. Which AI capability is the primary fit?",
      options: [
        "Predict each claim's final payout amount from historical outcomes",
        "Generate a summary and suggested next step from the narrative",
        "Classify each claim into a risk tier using labeled history",
        "Route each claim by dollar threshold with fixed rules"
      ],
      answer: 1,
      explain: "Producing new text (a summary and a draft next step) is generative AI. Payout prediction and risk-tier classification are the closest distractors, but they are predictive ML tasks that score or label existing data rather than create new narrative content.",
      ref: "#ghi-chu-khai-niem" },
    { id: "a1q2v2", type: "mcq",
      q: "A general model writes acceptable marketing copy but keeps using the wrong product names and off-brand tone. What is the most appropriate next step?",
      options: [
        "Fine-tune on approved brand examples to fix tone and terminology",
        "Move to a larger pretrained model for higher general capability overall",
        "Paste the entire website into every prompt as context",
        "Train a forecasting model on past campaign sales"
      ],
      answer: 0,
      explain: "Fine-tuning adapts a general model to your style, terminology, and domain, which is exactly the gap here. A larger pretrained model raises general capability but does not teach your specific brand language; the strongest distractor assumes bigger automatically means more on-brand.",
      ref: "#ghi-chu-mo-hinh" },
    { id: "a1q3v2", type: "mcq",
      q: "Monthly generative AI spend jumped after users began attaching 40-page PDFs to their chats. Which cost driver best explains the increase?",
      options: [
        "Input tokens from the large attached documents",
        "A higher per-token price for a premium model",
        "More output tokens from longer generated answers",
        "A rise in the number of licensed seats"
      ],
      answer: 0,
      explain: "Input (prompt plus context) tokens are billed, so large attachments raise input-token cost. A premium per-token price only explains the jump if the model changed, and seat count explains volume, not the effect of attaching long documents.",
      ref: "#ghi-chu-chi-phi" },
    { id: "a1q4v2", type: "multi",
      q: "A leader is judging whether a generative AI rollout is worth it. Which factors belong in the ROI assessment? (Select all that apply.)",
      options: [
        "Time saved on content-heavy tasks",
        "Quality gains in the work output",
        "How widely staff actually adopt it",
        "Whether it uses the most capable model available"
      ],
      answer: [0, 1, 2],
      explain: "ROI weighs time saved, quality gains, and adoption against cost. Choosing the most capable model is a capability question, not proof of value; the chapter notes the most capable model is not always the best value.",
      ref: "#ghi-chu-chi-phi" },
    { id: "a1q5v2", type: "mcq",
      q: "A Copilot draft states a precise refund deadline that appears nowhere in company policy. Which limitation does this best illustrate?",
      options: [
        "Fabrication: confident output not supported by facts",
        "Reliability: the same prompt returns different answers",
        "Bias: output reflects skewed training patterns",
        "Grounding: answers are anchored in policy content"
      ],
      answer: 0,
      explain: "A confident but unsupported specific is fabrication (hallucination). Reliability is run-to-run variation rather than inventing a fact, and grounding would have supplied the real policy, which is precisely the missing control.",
      ref: "#ghi-chu-thach-thuc" },
    { id: "a1q6v2", type: "mcq",
      q: "For a routine, high-volume summarization task, Model A is cheap and meets the quality bar; Model B is premium. What is the most defensible decision rule?",
      options: [
        "Pick A when it meets the bar; B adds cost without needed value",
        "Pick B because a more capable model is always the safer choice",
        "Pick B because premium models use fewer tokens per request",
        "Pick A because the cheapest model is always the best value"
      ],
      answer: 0,
      explain: "Value is quality measured against cost, so a cheap model that meets the bar wins on a low-value task. The strongest distractor assumes capability always justifies cost; the chapter also warns that the cheapest option is not automatically best if it fails the task.",
      ref: "#ghi-chu-chi-phi" },
    { id: "a1q7v2", type: "mcq",
      q: "An insurer wants to auto-deny claims with no human check because the model is highly confident. What is the most appropriate leadership response?",
      options: [
        "Require human accountability and review for this high-stakes decision",
        "Proceed, because a confident model output is reliable enough for approval",
        "Proceed only if the model is the premium edition",
        "Proceed after adding a disclaimer to customers"
      ],
      answer: 0,
      explain: "High-stakes, deterministic decisions require human review and controls; confidence is not correctness. A premium edition or a disclaimer does not replace accountability, and the confidence claim is the strongest misconception.",
      ref: "#ghi-chu-thach-thuc" },
    { id: "a1q8v2", type: "mcq",
      q: "A hiring assistant trained mostly on one demographic's resumes favors candidates resembling past hires. Which limitation is this, and what is its root cause?",
      options: [
        "Bias, reflecting patterns present in the training data",
        "Fabrication, presenting confident but factually false claims",
        "Reliability, varying unpredictably between runs",
        "Data volume, caused by training on too many resumes"
      ],
      answer: 0,
      explain: "Skewed recommendations trace to biased patterns in the training data. Fabrication is invented facts and reliability is run-to-run variance; neither explains a systematic demographic skew.",
      ref: "#ghi-chu-thach-thuc" },
    { id: "a1q9v2", type: "mcq",
      q: "The same prompt returns a correct answer one day and a subtly wrong one the next, with no change to the prompt or data. Which challenge does this best illustrate?",
      options: [
        "Reliability: output can vary between runs or fail edge cases",
        "Bias: the model systematically favors one group over another",
        "Fabrication: the model always invents facts",
        "Cost: tokens are charged on every run"
      ],
      answer: 0,
      explain: "Run-to-run variation with identical input is the reliability challenge. Bias is systematic unfairness and fabrication is invented content; cost is a billing concern, not a correctness symptom.",
      ref: "#ghi-chu-thach-thuc" },
    { id: "a1q10v2", type: "mcq",
      q: "Where is generative AI most likely to create durable business value?",
      options: [
        "Scalable content-heavy work, with checks in place",
        "Fully automated decisions with no human review anywhere",
        "Any task, because its output is guaranteed accurate",
        "Numeric forecasting from labeled historical data"
      ],
      answer: 0,
      explain: "Value comes from scalable content work with controls in place. Full automation without review and guaranteed accuracy are false promises; labeled forecasting is valuable but is traditional ML, the strongest distractor.",
      ref: "#ghi-chu-thach-thuc" },
    { id: "a1q11v2", type: "fill",
      q: "A ___ is the small unit of text a generative AI model processes and bills for.",
      answer: ["token"],
      explain: "Tokens are the processing and billing unit, covering both input and output text.",
      ref: "#ghi-chu-chi-phi" },
    { id: "a1q12v2", type: "multi",
      q: "Which are recognized limitations of generative AI described in this chapter? (Select all that apply.)",
      options: [
        "Fabrication of confident but false details",
        "Reliability that varies between runs",
        "Bias reflecting training-data patterns",
        "Perfect determinism across repeated runs"
      ],
      answer: [0, 1, 2],
      explain: "The core limitations are fabrication, reliability variance, and bias. Perfect determinism contradicts the reliability limitation; a generative model is not guaranteed to reproduce identical output on every run.",
      ref: "#ghi-chu-thach-thuc" }
  ],
  cards: [
    { id: "a1f1v2", front: "GenAI vs traditional AI?", back: "GenAI creates content; traditional AI predicts/classifies/ranks/forecasts", hint: "create vs predict" },
    { id: "a1f2v2", front: "Claims-narrative summarizer is?", back: "Generative AI (it creates new text)", hint: "create text" },
    { id: "a1f3v2", front: "Churn or late-payment prediction is?", back: "Machine learning, not generative AI", hint: "predict" },
    { id: "a1f4v2", front: "Pretrained vs fine-tuned?", back: "General foundation vs adapted to your data for style/domain", hint: "general vs adapted" },
    { id: "a1f5v2", front: "Fine-tuning is for?", back: "Specific style, terminology, format, or domain behavior", hint: "specialize" },
    { id: "a1f6v2", front: "Token cost counts what?", back: "Input tokens (prompt + context) and output tokens", hint: "in + out" },
    { id: "a1f7v2", front: "Three cost drivers?", back: "Tokens · model choice · volume, judged by ROI", hint: "T, M, V" },
    { id: "a1f8v2", front: "Attaching long PDFs raises?", back: "Input-token cost from large context", hint: "context" },
    { id: "a1f9v2", front: "Fabrication is?", back: "Confident but false output", hint: "hallucination" },
    { id: "a1f10v2", front: "Reliability challenge is?", back: "Output varies between runs or fails edge cases", hint: "variance" },
    { id: "a1f11v2", front: "Bias comes from?", back: "Patterns in the training data", hint: "training data" },
    { id: "a1f12v2", front: "High-stakes deterministic decisions?", back: "Require human accountability and review", hint: "human" }
  ]
};
