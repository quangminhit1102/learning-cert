window.CH02 = {
  quiz: [
    { id: "a2q1v2", type: "mcq",
      q: "A policy assistant answers every question but ignores the mandatory disclaimer and runs far too long. Which prompt change is most likely to fix both issues?",
      options: [
        "State the required disclaimer and maximum length as constraints",
        "Provide more examples of a general, friendly tone",
        "Raise the model temperature so the wording varies more",
        "Switch to a larger model to increase overall general intelligence"
      ],
      answer: 0,
      explain: "Constraints (length, required content, tone) directly shape the output. Examples influence style but do not enforce a rule, and a larger model or higher temperature does not add missing instructions, which is the strongest distractor's mistake.",
      ref: "#ghi-chu-prompt" },
    { id: "a2q2v2", type: "mcq",
      q: "A support bot must answer only from the current product catalogue, which changes weekly. Which approach keeps answers current without retraining?",
      options: [
        "Ground responses in the current catalogue via retrieval at query time",
        "Fine-tune the model on the catalogue every week",
        "Use a larger pretrained model with no catalogue access",
        "Write the catalogue into a one-time prompt and never refresh it again"
      ],
      answer: 0,
      explain: "RAG/grounding retrieves the current content at query time, so answers track changes without retraining. Weekly fine-tuning is slow and stale between runs, and a one-time prompt goes out of date; the fine-tuning option is the strongest misconception.",
      ref: "#ghi-chu-rag" },
    { id: "a2q3v2", type: "mcq",
      q: "In a retrieval-augmented generation system, what happens between the user's question and the generated answer?",
      options: [
        "Relevant content is retrieved and inserted as context before generation",
        "The model is retrained on the question, then answers",
        "An answer is generated first, then documents are searched to justify it",
        "The question is translated, then stored in the knowledge base"
      ],
      answer: 0,
      explain: "RAG retrieves relevant content, adds it to the prompt, then generates a grounded answer. Retraining per question and generating before searching are close misconceptions; RAG does neither.",
      ref: "#ghi-chu-rag" },
    { id: "a2q4v2", type: "multi",
      q: "Which prompt-engineering techniques does the chapter recommend? (Select all that apply.)",
      options: [
        "State the goal, audience, and desired format",
        "Attach relevant context or documents",
        "Show an example of the desired output (few-shot)",
        "Remove all length and tone constraints so the model is free"
      ],
      answer: [0, 1, 2],
      explain: "Specific goals, relevant context, and examples improve results, as does setting constraints. Removing constraints makes output less predictable, so it is the plausible but incorrect option.",
      ref: "#ghi-chu-prompt" },
    { id: "a2q5v2", type: "mcq",
      q: "A regulated team needs answers it can trace back to an approved source. Which property of grounding most directly serves this need?",
      options: [
        "Answers trace to trusted sources and can be audited",
        "It permanently disables any creative or open-ended output",
        "It lowers the per-token price",
        "It guarantees every answer is correct"
      ],
      answer: 0,
      explain: "Grounding ties answers to identified source content, which supports auditability. It reduces fabrication but does not guarantee correctness, and it does not affect creativity or token price; the correctness overclaim is the strongest distractor.",
      ref: "#ghi-chu-grounding" },
    { id: "a2q6v2", type: "mcq",
      q: "A RAG assistant gives weak, contradictory answers. Investigation shows the knowledge base has duplicate, outdated policy PDFs and poor indexing. What is the most accurate diagnosis?",
      options: [
        "Source quality: stale and poorly indexed content caps RAG",
        "Model size: a larger model would reconcile the contradictions",
        "Temperature: lowering it would remove the outdated content",
        "Licensing: the edition does not include retrieval"
      ],
      answer: 0,
      explain: "RAG quality is bounded by the knowledge source, so stale and duplicated documents are the root cause. A larger model cannot fix bad source content, which is the strongest distractor, and temperature does not change what was indexed.",
      ref: "#ghi-chu-rag" },
    { id: "a2q7v2", type: "multi",
      q: "Which data attributes directly shape AI output quality and fairness? (Select all that apply.)",
      options: [
        "Data quality such as accuracy, completeness, and currency",
        "Whether the dataset is representative of the real population",
        "Data type and its fit to the pipeline",
        "Whether the dataset uses the newest file format"
      ],
      answer: [0, 1, 2],
      explain: "Quality, representativeness, and data type all shape output quality and fairness. File format is a storage detail, not a quality or fairness attribute, so it is the plausible but incorrect option.",
      ref: "#ghi-chu-du-lieu" },
    { id: "a2q8v2", type: "mcq",
      q: "A RAG assistant is about to surface an HR document to an employee who lacks access to it. What must the design guarantee?",
      options: [
        "Retrieved content honors the same permissions as direct access",
        "All indexed documents are made public so retrieval is consistent",
        "Access logs are disabled to protect employee privacy",
        "Users share a service credential to simplify retrieval"
      ],
      answer: 0,
      explain: "Grounding and RAG must enforce access so users never see content they could not already access. Making documents public, disabling logs, or sharing credentials are security anti-patterns that appear convenient but break the model.",
      ref: "#ghi-chu-du-lieu" },
    { id: "a2q9v2", type: "mcq",
      q: "A demand model trained only on peak-season data underperforms in quiet months. Which data problem is this?",
      options: [
        "Data is not representative of the full population and period",
        "The dataset contains too many tokens",
        "The model is over-encrypted",
        "The prompt lacks few-shot examples of the desired answer"
      ],
      answer: 0,
      explain: "Training only on peak-season examples makes the dataset unrepresentative, producing blind spots. Few-shot examples are a prompting technique and do not repair training-data coverage, which is the strongest distractor.",
      ref: "#ghi-chu-du-lieu" },
    { id: "a2q10v2", type: "fill",
      q: "The pattern that retrieves source documents, adds them to the prompt, then generates is abbreviated ___.",
      answer: ["rag"],
      explain: "RAG = retrieval-augmented generation.",
      ref: "#ghi-chu-rag" },
    { id: "a2q11v2", type: "mcq",
      q: "Which statement about grounding's business value is accurate?",
      options: [
        "It improves factuality and auditability only",
        "It removes the need for human review entirely",
        "It eliminates licensing costs",
        "It removes all bias from outputs"
      ],
      answer: 0,
      explain: "Grounding improves factuality and auditability while other controls remain necessary. Claiming it removes review, cost, or bias overstates it; removing review is the strongest distractor because grounding reduces, but does not eliminate, the need to check.",
      ref: "#ghi-chu-grounding" },
    { id: "a2q12v2", type: "mcq",
      q: "A first prompt produces off-target output. According to the chapter, what is the recommended practice after that first attempt?",
      options: [
        "Iterate on the prompt and evaluate each result",
        "Assume the model is broken and replace it immediately",
        "Remove the examples so the model is less constrained",
        "Increase prompt length without changing the goal"
      ],
      answer: 0,
      explain: "The chapter treats prompting as iterative: refine the prompt and evaluate results. Replacing the model or removing examples discards useful guidance, and padding length without a clearer goal does not address why the output was off target.",
      ref: "#ghi-chu-prompt" }
  ],
  cards: [
    { id: "a2f1v2", front: "Prompt engineering is?", back: "Writing requests that reliably produce the desired output", hint: "how you ask" },
    { id: "a2f2v2", front: "Prompt missing a hard rule?", back: "Add explicit constraints (disclaimer, length, tone)", hint: "constraints" },
    { id: "a2f3v2", front: "Grounding is?", back: "Anchoring answers in trusted, authoritative content", hint: "facts" },
    { id: "a2f4v2", front: "Grounding reduces?", back: "Fabrication and makes answers auditable", hint: "auditable" },
    { id: "a2f5v2", front: "RAG stands for?", back: "Retrieval-augmented generation", hint: "retrieve" },
    { id: "a2f6v2", front: "RAG flow?", back: "Retrieve → add context → generate", hint: "3 steps" },
    { id: "a2f7v2", front: "Does RAG retrain the model?", back: "No — it inserts retrieved context at query time", hint: "no" },
    { id: "a2f8v2", front: "RAG quality depends on?", back: "The knowledge source: current, complete, well indexed", hint: "source" },
    { id: "a2f9v2", front: "Data attributes that matter?", back: "Type · quality · representativeness", hint: "T Q R" },
    { id: "a2f10v2", front: "Non-representative data causes?", back: "Bias and blind spots", hint: "bias" },
    { id: "a2f11v2", front: "RAG security rule?", back: "Retrieved content must honor user permissions", hint: "access" },
    { id: "a2f12v2", front: "Better data vs bigger model?", back: "Better data usually beats a bigger model", hint: "data" }
  ]
};
