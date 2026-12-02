window.CH07 = {
  quiz: [
    { id: "a7q1v2", type: "mcq",
      q: "A hiring model scores one demographic lower even when qualifications are equal. Which responsible AI criterion is most directly violated?",
      options: [
        "Reliability",
        "Safety",
        "Fairness",
        "Privacy"
      ],
      answer: 2,
      explain: "Fairness means treating people equitably and avoiding biased outcomes across groups. The strongest distractor, reliability, is about consistent intended performance, not equitable treatment across groups.",
      ref: "#ghi-chu-rai" },
    { id: "a7q2v2", type: "multi",
      q: "Which of these belong to the eight responsible AI criteria? (Select all that apply.)",
      options: [
        "Inclusiveness",
        "Scalability",
        "Accountability",
        "Transparency"
      ],
      answer: [0, 2, 3],
      explain: "Inclusiveness, accountability, and transparency are three of the eight criteria. The strongest incorrect option, scalability, is a common business goal but is not one of the criteria.",
      ref: "#ghi-chu-rai" },
    { id: "a7q3v2", type: "mcq",
      q: "After a loan model denies an applicant, the bank must name a human owner responsible for the decision and its outcomes. Which criterion does this satisfy?",
      options: [
        "Transparency",
        "Accountability",
        "Fairness",
        "Reliability"
      ],
      answer: 1,
      explain: "Accountability assigns human responsibility for outcomes. The strongest distractor, transparency, makes behavior and limits understandable, but it does not assign ownership.",
      ref: "#ghi-chu-rai" },
    { id: "a7q4v2", type: "mcq",
      q: "Users need to understand what the AI can and cannot do and where its limits lie. Which criterion does this address?",
      options: [
        "Safety",
        "Privacy",
        "Inclusiveness",
        "Transparency"
      ],
      answer: 3,
      explain: "Transparency makes AI behavior and limits understandable. The strongest distractor, safety, is about avoiding harmful outputs and staying within safe bounds, not about explaining limits.",
      ref: "#ghi-chu-rai" },
    { id: "a7q5v2", type: "mcq",
      q: "AI efforts are fragmented, and legal, security, and business teams keep conflicting. Which body does the chapter say sets strategy, provides oversight, and keeps teams aligned?",
      options: [
        "An AI council",
        "An adoption team",
        "A model catalog",
        "An extensibility framework"
      ],
      answer: 0,
      explain: "The AI council is the cross-functional body for strategy, oversight, and alignment. The strongest distractor, an adoption team, drives rollout, training, and feedback rather than strategy and high-risk review.",
      ref: "#ghi-chu-council" },
    { id: "a7q6v2", type: "multi",
      q: "Which are governance principles from this chapter? (Select all that apply.)",
      options: [
        "Approve use cases against a clear risk tier",
        "Require human review for high-impact decisions",
        "Document decisions, sources, and owners",
        "Let teams self-approve high-impact cases to reduce friction"
      ],
      answer: [0, 1, 2],
      explain: "Risk-tier approval, human review, and documentation are governance principles. The strongest incorrect option inverts the high-impact rule: such cases require review, not team self-approval.",
      ref: "#ghi-chu-governance" },
    { id: "a7q7v2", type: "mcq",
      q: "A voice assistant works well for typical users but poorly for people with speech impairments. Which criterion is most directly at stake?",
      options: [
        "Fairness",
        "Inclusiveness",
        "Reliability",
        "Security"
      ],
      answer: 1,
      explain: "Inclusiveness means serving diverse users and accessibility needs, which is exactly the gap here. The strongest distractor, fairness, concerns biased outcomes across groups; inclusiveness specifically covers accessibility and diverse users.",
      ref: "#ghi-chu-rai" },
    { id: "a7q8v2", type: "mcq",
      q: "What does the chapter say turns the eight criteria into actual assurance?",
      options: [
        "Relying on the vendor's certification alone",
        "Skipping review to ship faster",
        "Applying the criteria through reviews, controls, and accountability",
        "Disabling monitoring once the system launches"
      ],
      answer: 2,
      explain: "The criteria become assurance through reviews, controls, and accountability across the lifecycle. The strongest distractor, vendor certification alone, does not replace your own governance and monitoring.",
      ref: "#ghi-chu-governance" },
    { id: "a7q9v2", type: "multi",
      q: "Which of these are among the eight criteria? (Select all that apply.)",
      options: [
        "Privacy",
        "Cost-efficiency",
        "Security",
        "Inclusiveness"
      ],
      answer: [0, 2, 3],
      explain: "Privacy, security, and inclusiveness are criteria. The strongest incorrect option, cost-efficiency, is a valuable business objective but not one of the eight responsible AI criteria.",
      ref: "#ghi-chu-rai" },
    { id: "a7q10v2", type: "fill",
      q: "A cross-functional body that sets AI strategy, provides oversight, and reviews high-risk cases is the AI ___.",
      answer: ["council"],
      explain: "The AI council sets strategy, oversees AI, and reviews high-risk use cases and exceptions.",
      ref: "#ghi-chu-council" },
    { id: "a7q11v2", type: "mcq",
      q: "Which pairing of criterion and business control is correct?",
      options: [
        "Fairness - hide decision logic from affected groups",
        "Privacy - publish personal data to improve transparency",
        "Accountability - spread ownership so no one is responsible",
        "Reliability - test that the system performs consistently as intended"
      ],
      answer: 3,
      explain: "Reliability means performing consistently and as intended, which testing supports. The strongest distractor pairs fairness with hiding logic, the opposite of equitable and transparent treatment.",
      ref: "#ghi-chu-rai" },
    { id: "a7q12v2", type: "mcq",
      q: "A high-impact clinical triage tool is proposed. Under the governance principles, what is required before approval?",
      options: [
        "Immediate deployment because the clinical benefit is obvious",
        "A risk-tier review with human review and documented accountability",
        "Removal of data protections to speed up testing",
        "No documentation so clinicians can adapt freely"
      ],
      answer: 1,
      explain: "High-impact cases need risk-tier review, human review, and documented accountability before approval. The strongest distractor assumes obvious benefit justifies skipping review, which governance principles explicitly reject.",
      ref: "#ghi-chu-governance" }
  ],
  cards: [
    { id: "a7f1v2", front: "Eight criteria (F R S P S I T A)?", back: "Fairness, Reliability, Safety, Privacy, Security, Inclusiveness, Transparency, Accountability", hint: "FRSPSITA" },
    { id: "a7f2v2", front: "Fairness means?", back: "Equitable treatment; avoid bias across groups", hint: "equity" },
    { id: "a7f3v2", front: "Reliability means?", back: "Consistent intended performance", hint: "consistent" },
    { id: "a7f4v2", front: "Safety means?", back: "Avoid harmful outputs; stay in safe bounds", hint: "harm" },
    { id: "a7f5v2", front: "Privacy vs security?", back: "Personal data protection vs threat resistance", hint: "2 P/S" },
    { id: "a7f6v2", front: "Inclusiveness means?", back: "Serve diverse users and accessibility needs", hint: "access" },
    { id: "a7f7v2", front: "Transparency means?", back: "Behavior and limits are understandable", hint: "clarity" },
    { id: "a7f8v2", front: "Accountability means?", back: "Assign human responsibility for outcomes", hint: "owner" },
    { id: "a7f9v2", front: "Governance principles?", back: "Risk tiers, human review, data protection, document, monitor", hint: "rules" },
    { id: "a7f10v2", front: "AI council role?", back: "Strategy, oversight, cross-functional alignment", hint: "3" },
    { id: "a7f11v2", front: "High-impact decisions need?", back: "Risk review + human accountability", hint: "review" },
    { id: "a7f12v2", front: "Criteria vs business goals?", back: "Scalability and cost are goals, not criteria", hint: "trap" }
  ]
};
