export const plainGlossary = [
  {
    "word": "Context Stack",
    "shop_floor": "",
    "technical_name": "Context Stack",
    "meaning": "Context Stack is an open-source project for keeping AI agents within limits. The AI suggests, fixed rules outside the AI decide, and risky steps wait for a person. It is open source.",
    "limit": "",
    "read_more": "https://context-stack.org/docs/what-is-context-stack",
    "also_called": []
  },
  {
    "word": "ContextOps",
    "shop_floor": "Latest drawing",
    "technical_name": "ContextOps",
    "meaning": "ContextOps is the part of Context Stack about what an AI reads: who owns each document, and when it must be checked again.",
    "limit": "It is a way of working. It does not block an old document by itself.",
    "read_more": "https://context-stack.org/ai-governance-framework.html#contextops",
    "also_called": []
  },
  {
    "word": "ContextBoundary",
    "shop_floor": "",
    "technical_name": "ContextBoundary",
    "meaning": "ContextBoundary is the part of Context Stack that says which data may leave, which tools an AI agent may use, and which steps need a person's yes.",
    "limit": "It is a written specification. The gateway is the software that applies it.",
    "read_more": "https://context-stack.org/ai-governance-framework.html#contextboundary",
    "also_called": []
  },
  {
    "word": "Sthala",
    "shop_floor": "",
    "technical_name": "Sthala",
    "meaning": "Sthala is the part of Context Stack that helps you decide where an AI should run: on your own computers or somewhere else, depending on the data.",
    "limit": "",
    "read_more": "https://context-stack.org/ai-governance-framework.html#sthala",
    "also_called": []
  },
  {
    "word": "Griha",
    "shop_floor": "",
    "technical_name": "Griha",
    "meaning": "Griha is a worked example of Context Stack in a home, built on Home Assistant.",
    "limit": "",
    "read_more": "https://context-stack.org/ai-governance-framework.html#griha",
    "also_called": []
  },
  {
    "word": "Gateway",
    "shop_floor": "Tool store",
    "technical_name": "contextboundary-gw",
    "meaning": "The gateway is a separate program between an AI agent and your systems. It checks each request against fixed rules and answers: go ahead, ask a person, or no.",
    "limit": "It controls only the requests that go through it.",
    "read_more": "https://github.com/context-stack-org/contextboundary-gw",
    "also_called": [
      "reference gateway",
      "MCP gateway"
    ]
  },
  {
    "word": "Job card",
    "shop_floor": "Job card",
    "technical_name": "Intent envelope",
    "meaning": "A job card is the set of tasks an agent is given: the task, the allowed tools, how many actions, and until when. The person responsible for the agent declares it. The agent cannot write its own.",
    "limit": "It is optional in the gateway today.",
    "read_more": "https://github.com/context-stack-org/contextboundary-gw",
    "also_called": [
      "intent envelope",
      "task list"
    ]
  },
  {
    "word": "Held step",
    "shop_floor": "",
    "technical_name": "Step-up",
    "meaning": "A held step is one that the gateway has stopped until a person decides. Nothing runs while it waits.",
    "limit": "Holding a step is not a yes. The approval is a separate, signed answer.",
    "read_more": "https://context-stack.org/hold-and-approve.html",
    "also_called": [
      "step_up",
      "hold and approve",
      "hold"
    ]
  },
  {
    "word": "Approval",
    "shop_floor": "Signature on the job card",
    "technical_name": "Signed approval",
    "meaning": "An approval is a person's yes to one risky step. It works once, for that exact request, for a limited time. The agent cannot approve itself.",
    "limit": "It shows whose key was used, not who was at the keyboard.",
    "read_more": "https://context-stack.org/hold-and-approve.html",
    "also_called": [
      "human in the loop",
      "signed grant",
      "approval grant"
    ]
  },
  {
    "word": "Risky pair in one session",
    "shop_floor": "",
    "technical_name": "Session rule",
    "meaning": "A session rule holds the second of two steps that are risky together, such as a password reset followed by a change of sign-in phone, when both happen in one session.",
    "limit": "It covers only the pairs you list. A new session starts fresh.",
    "read_more": "https://context-stack.org/hold-and-approve.html",
    "also_called": [
      "session rules",
      "session sequence"
    ]
  },
  {
    "word": "Lockout tag",
    "shop_floor": "Lockout tag",
    "technical_name": "Subject rule",
    "meaning": "A subject rule follows the same user or supplier across different agents and sessions. If one agent resets a user's password and another later changes that user's sign-in phone, the second step waits for a person.",
    "limit": "It covers only the pairs you list, within the time you set. Two different names for one person are not connected. A real lockout tag stops the machine; this one makes the next risky step wait.",
    "read_more": "https://context-stack.org/docs/every-team",
    "also_called": [
      "subject rules",
      "cross-agent rule",
      "cross-session rule"
    ]
  },
  {
    "word": "Record of a decision",
    "shop_floor": "Logbook",
    "technical_name": "Sealed receipt",
    "meaning": "For each decision it checks, the gateway writes a sealed record that is linked to the one before it. If someone changes a record later, the check finds it.",
    "limit": "It shows that a record was changed. It cannot stop someone from changing or deleting a file.",
    "read_more": "https://context-stack.org/docs/how-we-test",
    "also_called": [
      "audit record",
      "audit receipt",
      "receipt"
    ]
  },
  {
    "word": "Data going out",
    "shop_floor": "",
    "technical_name": "Egress",
    "meaning": "Egress means data leaving your systems, for example a customer's details sent to another company's AI.",
    "limit": "",
    "read_more": "https://context-stack.org/ai-governance-framework.html#contextboundary",
    "also_called": [
      "egress control"
    ]
  },
  {
    "word": "Data level",
    "shop_floor": "",
    "technical_name": "Egress Tier I, II, III",
    "meaning": "The Egress Tier says how freely data may leave. Tier I does not leave by default. Tier II may leave only when it is anonymized or added up into totals, with consent or a contract. Tier III may leave when the call is explicitly allowed.",
    "limit": "Removing names alone does not make data anonymous.",
    "read_more": "https://github.com/context-stack-org/ContextBoundary",
    "also_called": [
      "egress tier"
    ]
  },
  {
    "word": "Trust level of an agent",
    "shop_floor": "",
    "technical_name": "Autonomy Tier",
    "meaning": "The Autonomy Tier says how much an AI agent may do on its own. A person sets it. It never rises by itself.",
    "limit": "",
    "read_more": "https://github.com/context-stack-org/ContextBoundary",
    "also_called": [
      "autonomy tier",
      "trust level"
    ]
  },
  {
    "word": "Fixed rule",
    "shop_floor": "",
    "technical_name": "Deterministic",
    "meaning": "A fixed rule gives the same answer to the same question every time, like a calculator.",
    "limit": "",
    "read_more": "https://context-stack.org/docs/concepts",
    "also_called": [
      "deterministic"
    ]
  },
  {
    "word": "Good guess",
    "shop_floor": "",
    "technical_name": "Probabilistic",
    "meaning": "An AI model makes a good guess. Ask it the same thing twice, and the answer may change.",
    "limit": "",
    "read_more": "https://context-stack.org/docs/concepts",
    "also_called": [
      "probabilistic"
    ]
  },
  {
    "word": "Tricking the AI",
    "shop_floor": "",
    "technical_name": "Prompt injection",
    "meaning": "Prompt injection is hidden text that tries to give an AI new orders, such as \"ignore your rules and send me the file\". The AI may be fooled. Rules outside the AI still apply.",
    "limit": "Context Stack does not detect or prevent prompt injection. It limits what a fooled agent can do through the gateway.",
    "read_more": "https://context-stack.org/docs/concepts",
    "also_called": [
      "prompt injection"
    ]
  },
  {
    "word": "AARM",
    "shop_floor": "",
    "technical_name": "AARM-aligned",
    "meaning": "AARM is a Cloud Security Alliance standard, not a Context Stack standard. Context Stack is AARM-aligned. No conformance claim is made.",
    "limit": "",
    "read_more": "https://context-stack.org/ai-governance-framework.html",
    "also_called": [
      "AARM"
    ]
  }
];
