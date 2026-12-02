window.CH03 = {
  quiz: [
    { id: "a3q1v2", type: "mcq",
      q: "A retailer wants to predict which loyalty members will stop buying in the next 90 days, and it has three years of labeled outcomes. Which condition most makes this a strong ML candidate?",
      options: [
        "The outcome is learnable from sufficient labeled historical examples",
        "The task also requires drafting personalized win-back letters to customers",
        "The dataset is small but the chosen model is premium",
        "No success metric is needed because churn is intuitive"
      ],
      answer: 0,
      explain: "ML fits when a clear target is learnable from sufficient labeled history, which this scenario has. Drafting win-back letters is a generative AI task, not the predictive goal; premium models and skipping metrics do not compensate for fit.",
      ref: "#ghi-chu-ml" },
    { id: "a3q2v2", type: "multi",
      q: "Which conditions make machine learning a good fit? (Select all that apply.)",
      options: [
        "A clear objective with a defined success metric",
        "Sufficient, relevant, labeled data",
        "Patterns that can be learned from historical examples",
        "A guarantee that no monitoring will be needed after launch"
      ],
      answer: [0, 1, 2],
      explain: "ML needs a clear objective and metric, good labeled data, learnable patterns, and value that outweighs cost. A no-monitoring guarantee contradicts the lifecycle, because drift means the model must be watched and retrained.",
      ref: "#ghi-chu-ml" },
    { id: "a3q3v2", type: "mcq",
      q: "A team has finished training a model and wants to know the correct next step before release. According to the lifecycle, what comes immediately after training?",
      options: [
        "Evaluate against held-out data and business metrics",
        "Deploy to production and begin monitoring in real time",
        "Frame the problem and choose a success metric",
        "Collect and label the training data"
      ],
      answer: 0,
      explain: "Training is followed by evaluation on held-out data and business metrics. Deploying right after training skips the check that the model works, which is the strongest distractor; framing and data preparation come earlier.",
      ref: "#ghi-chu-lifecycle" },
    { id: "a3q4v2", type: "mcq",
      q: "A credit-risk model performed well at launch, but its approvals drifted within two quarters as customer behavior changed. What does the lifecycle prescribe?",
      options: [
        "Monitor for drift and retrain the model as performance decays",
        "Redeploy the same model, since launch performance proved it correct",
        "Disable monitoring to avoid false alarms",
        "Replace the model with a larger language model for churn"
      ],
      answer: 0,
      explain: "The lifecycle is a loop: drift decays performance, so monitor and retrain. Relying on launch performance is the strongest misconception, because later data changes invalidate that earlier result.",
      ref: "#ghi-chu-lifecycle" },
    { id: "a3q5v2", type: "multi",
      q: "Which security controls does the chapter require across an AI system? (Select all that apply.)",
      options: [
        "Application security for the app and its integrations",
        "Data security: encrypt, classify, and protect sensitive data",
        "Authentication and authorization using least privilege",
        "Disabling audit logs to reduce storage cost"
      ],
      answer: [0, 1, 2],
      explain: "Application security, data security, and authentication/authorization with least privilege are the required controls. Disabling audit logs weakens security to save storage, so it is the plausible but incorrect option.",
      ref: "#ghi-chu-security" },
    { id: "a3q6v2", type: "mcq",
      q: "A service account for an AI pipeline only needs to read one storage container. Which configuration follows least privilege?",
      options: [
        "Grant read access to that one container only",
        "Grant subscription-wide contributor for convenience",
        "Share a human administrator credential with the service",
        "Disable authentication so the pipeline runs unattended"
      ],
      answer: 0,
      explain: "Least privilege grants only the minimum access an identity needs, here read access to one container. Broad contributor rights, shared credentials, and disabled authentication all expand the blast radius and are common shortcuts rather than safe designs.",
      ref: "#ghi-chu-security" },
    { id: "a3q7v2", type: "mcq",
      q: "Why is a data leak from an AI system a business problem rather than only an IT problem?",
      options: [
        "It erodes trust and compliance, turning an AI win into a liability",
        "It raises token costs because leaked data must be re-indexed and re-embedded",
        "It lowers model accuracy until the data is restored",
        "It is handled entirely by the vendor's support team"
      ],
      answer: 0,
      explain: "Security is a business requirement because a leak damages trust, compliance, and the value case. Re-indexing cost and short-term accuracy dips are narrower technical effects, and the vendor does not absorb accountability for your data.",
      ref: "#ghi-chu-vi-sao" },
    { id: "a3q8v2", type: "mcq",
      q: "A team has data and a promising model idea but no agreed success metric. What should happen first?",
      options: [
        "Frame the problem and define the success metric before building",
        "Deploy a prototype so users can define the success metric later",
        "Buy a bigger model to improve results",
        "Skip evaluation because the data is already available"
      ],
      answer: 0,
      explain: "Problem framing and a success metric come first; without them you cannot judge whether the model adds value. Deploying first is the strongest distractor, but it delays the very definition needed to evaluate the work.",
      ref: "#ghi-chu-lifecycle" },
    { id: "a3q9v2", type: "fill",
      q: "Limiting each identity to the minimum access required to do its job is the principle of least ___.",
      answer: ["privilege"],
      explain: "Least privilege.",
      ref: "#ghi-chu-security" },
    { id: "a3q10v2", type: "mcq",
      q: "In the ML lifecycle, what does evaluating a model specifically involve?",
      options: [
        "Testing on held-out data and against business metrics",
        "Deleting the training set to free storage",
        "Turning off monitoring after launch",
        "Rewriting the prompt to get better generative answers"
      ],
      answer: 0,
      explain: "Evaluation tests on held-out data and business metrics to estimate real-world performance. Rewriting a prompt is a generative AI activity and does not measure a trained model, which is the strongest distractor.",
      ref: "#ghi-chu-lifecycle" },
    { id: "a3q11v2", type: "multi",
      q: "Which of these are stages in the ML lifecycle? (Select all that apply.)",
      options: [
        "Prepare data",
        "Train the model",
        "Monitor and retrain",
        "Tune the prompt temperature"
      ],
      answer: [0, 1, 2],
      explain: "Preparing data, training, and monitoring/retraining are lifecycle stages. Prompt temperature belongs to generative AI prompting, not the machine learning lifecycle, so it is the plausible but incorrect choice.",
      ref: "#ghi-chu-lifecycle" },
    { id: "a3q12v2", type: "mcq",
      q: "Which set of practices best protects sensitive training and inference data?",
      options: [
        "Classify and encrypt sensitive data and enforce access controls",
        "Encrypt data at rest only and skip access controls",
        "Anonymize the interface labels but keep raw data open internally",
        "Rely on the model vendor's defaults instead of classifying data"
      ],
      answer: 0,
      explain: "Protection combines classification, encryption, and access controls. At-rest-only encryption leaves access gaps, anonymizing labels does not protect the underlying records, and vendor defaults do not replace your own classification, which is the strongest distractor.",
      ref: "#ghi-chu-security" }
  ],
  cards: [
    { id: "a3f1v2", front: "ML fits when?", back: "Clear objective + good labeled data + learnable patterns + value > cost", hint: "4 conditions" },
    { id: "a3f2v2", front: "Lifecycle stages?", back: "Frame → data → train → evaluate → deploy → monitor/retrain", hint: "6 stages" },
    { id: "a3f3v2", front: "Deployment is?", back: "Not the end — monitor and retrain on drift", hint: "loop" },
    { id: "a3f4v2", front: "Why monitor?", back: "Data/behavior drift decays performance", hint: "drift" },
    { id: "a3f5v2", front: "Security controls?", back: "App + data security + authentication/authorization", hint: "4" },
    { id: "a3f6v2", front: "Least privilege?", back: "Minimum access each identity needs", hint: "minimum" },
    { id: "a3f7v2", front: "Secure AI is?", back: "A business requirement, designed in early", hint: "by design" },
    { id: "a3f8v2", front: "First lifecycle step?", back: "Frame the problem + success metric", hint: "frame" },
    { id: "a3f9v2", front: "Evaluate means?", back: "Test on held-out data + business metrics", hint: "test" },
    { id: "a3f10v2", front: "Authentication vs authorization?", back: "Verify identity vs grant least-privilege access", hint: "2 A's" },
    { id: "a3f11v2", front: "Data drift causes?", back: "Model decay → retrain", hint: "decay" },
    { id: "a3f12v2", front: "Why secure AI matters to business?", back: "Leaks break trust, compliance, and value", hint: "trust" }
  ]
};
