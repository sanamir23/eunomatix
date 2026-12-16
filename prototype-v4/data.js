/* Content model — rewritten from eunomatix.com for clarity and consistency */
window.EX = {};

EX.colors = { blush: "#F194B9", magenta: "#D13F90", iris: "#7B6FC4", glacier: "#7BC6CC" };

EX.products = [
  {
    id: "llminspect", name: "LLMInspect", full: "LLMInspect Gateway", family: "ai", color: "magenta",
    tag: "GenAI gateway",
    short: "Let your teams use any LLM without leaking what matters. Every prompt and response is inspected, sanitised and logged in real time.",
    hero: "Use any LLM. Leak nothing.",
    intro: "LLMInspect sits transparently between your people and every public or private model. It inspects each prompt and response in real time, swaps sensitive values for safe aliases, enforces your guardrails and logs everything to your SOC.",
    meta: { Deployment: "On-prem · SaaS", Licensing: "Per user", Version: "3.0" },
    kv: [["Deployment", "On-prem or SaaS"], ["Works with", "10+ LLM providers"], ["Guardrails", "8 built-in types"], ["Aligned to", "EU AI Act · ISO 42001"]],
    kpis: [["8+", "guardrail types"], ["10+", "LLM providers"], ["100%", "on-prem option"], ["Real-time", "PII sanitisation"]],
    steps: [
      ["Route", "Prompts flow through the gateway — no change to how people work."],
      ["Inspect", "Guardrails scan for PII, secrets, keywords, prompt injection and policy breaks."],
      ["Sanitise", "Sensitive values are replaced with realistic aliases before leaving your network."],
      ["Restore", "The model's answer comes back with your original values put back in place."],
      ["Record", "Every exchange is logged and streamed to your SIEM and SOC dashboards."]
    ],
    features: [
      ["Multi-provider", "Pick from public and private models per team, with routing to internal LLMs."],
      ["Identity-aware", "LDAP, Active Directory and OpenID — policies follow users and groups."],
      ["Multimodal", "Images, tool-calling agents and external API actions all pass inspection."],
      ["Rate & cost control", "Per-user and per-group limits keep usage and spend predictable."],
      ["Deploy your way", "Forward proxy, reverse proxy or Docker — on-prem, private cloud or SaaS."],
      ["SIEM-native telemetry", "Usage, threats and audit trails flow into the tools you already run."],
      ["Familiar chat UI", "A clean chat interface with light and dark modes and multilingual support."],
      ["Exportable history", "Export conversations as Markdown, JSON and more for review."]
    ],
    extraTitle: "Guardrail library",
    extra: [
      ["DenyList", "Block exact words and phrases you never want sent."],
      ["DenyRegex", "Catch structured data such as IDs, account numbers and codes."],
      ["PII & BII", "Personal and business-identifying information, detected and masked."],
      ["Secrets", "API keys, tokens and credentials stopped before they leave."],
      ["Prompt classifier", "Detects prompt injection and jailbreak attempts."],
      ["Unsafe content", "Filters harmful or inappropriate prompts and responses."],
      ["Negative sentiment", "Flags hostile or abusive language for review."],
      ["Business-specific", "Custom guardrails trained on your own policies."]
    ],
    compliance: ["EU AI Act", "ISO 42001", "GDPR", "SOC 2", "HIPAA ready", "NIST AI RMF"],
    visual: "gateway"
  },
  {
    id: "inspectrag", name: "InspectRAG", full: "InspectRAG", family: "ai", color: "iris",
    tag: "Permission-aware enterprise RAG",
    short: "Give employees AI answers from internal knowledge — but only from documents they are already allowed to open.",
    hero: "AI answers that respect who's asking.",
    intro: "InspectRAG connects AI search to your internal knowledge while enforcing the access controls you already have. Permissions are checked at query time, so nobody sees a document through AI that they couldn't open directly.",
    meta: { Deployment: "On-prem · Cloud", Licensing: "Queries per day", OS: "Windows · Linux" },
    kv: [["Deployment", "On-prem or private cloud"], ["Access control", "RBAC at query time"], ["Login", "OpenID"], ["Oversharing", "Zero by design"]],
    kpis: [["Real-time", "permission matching"], ["RBAC", "on every query"], ["Isolated", "vector storage"], ["Zero", "data oversharing"]],
    steps: [
      ["Sign in", "Users authenticate through OpenID single sign-on."],
      ["Load rights", "Roles and document permissions are pulled from your directory live."],
      ["Search", "The query is matched against embeddings in an isolated vector store."],
      ["Filter", "Retrieval is limited strictly to documents the user is authorised to see."],
      ["Answer & log", "A grounded response is generated and the full exchange is audited."]
    ],
    features: [
      ["Permission sync", "Files and their access rights are ingested together and kept in step."],
      ["Query-time RBAC", "Access is re-checked on every question, not just at ingestion."],
      ["Async ingestion", "Large document sets are embedded in the background without downtime."],
      ["Isolated vectors", "Separate storage keeps sensitive collections apart."],
      ["Full audit trail", "Every query, source and answer is logged for review."],
      ["Runs where you do", "On-prem or private cloud, on Windows or Linux."]
    ],
    compliance: ["EU AI Act", "ISO 42001", "GDPR", "SOC 2", "HIPAA ready", "NIST AI RMF"],
    visual: "rag"
  },
  {
    id: "inspectgpt", name: "InspectGPT", full: "InspectGPT", family: "ai", color: "blush",
    tag: "Private enterprise AI",
    short: "Your own conversational AI, trained on your data and running entirely inside your infrastructure.",
    hero: "Your private AI. Your data stays home.",
    intro: "InspectGPT is a private assistant fine-tuned on your organisation's documents. It never sends data to outside services, and layered guardrails check every question going in and every answer coming out.",
    meta: { Deployment: "On-prem · Cloud", Licensing: "Queries per day", OS: "Windows · Linux" },
    kv: [["Deployment", "On-prem or private cloud"], ["Training", "Your private documents"], ["Guardrails", "Ingress + egress"], ["Data sovereignty", "Nothing leaves"]],
    kpis: [["Private", "model training"], ["2-layer", "guardrails"], ["Role-based", "responses"], ["0", "external calls"]],
    steps: [
      ["Train", "The model is fine-tuned on your approved private documents."],
      ["Ask", "Users query through a familiar chat interface."],
      ["Check in", "Ingress guardrails catch policy breaks, prompt injection and sensitive data."],
      ["Answer", "The model responds from approved knowledge only."],
      ["Check out", "Egress guardrails verify the response before anyone sees it."]
    ],
    features: [
      ["Private training", "Fine-tuned on your knowledge, owned by you."],
      ["Ingress & egress control", "Two guardrail layers, in and out."],
      ["Data sovereignty", "No prompts or documents ever leave your environment."],
      ["Role-based answers", "Responses adapt to what each role is allowed to know."],
      ["Team collaboration", "Shared workspaces for teams working on the same knowledge."],
      ["Audit everything", "Complete logs for security and compliance review."]
    ],
    extraTitle: "Threats it closes",
    extra: [
      ["Data leakage", "Confidential data never reaches third-party AI services."],
      ["Oversharing", "Users only receive what their role permits."],
      ["Knowledge poisoning", "Retrieval manipulation is blocked at the source."],
      ["Weak access control", "Identity and role checks wrap every interaction."]
    ],
    compliance: ["EU AI Act", "ISO 42001", "GDPR", "SOC 2", "HIPAA ready", "NIST AI RMF"],
    visual: "chat"
  },
  {
    id: "logster", name: "Logster", full: "Logster", family: "ai", color: "glacier",
    tag: "AI model for security operations",
    short: "An AI model trained on native Windows and Linux logs that catches fileless attacks, lateral movement and zero-days as they happen.",
    hero: "Read every log. Miss nothing.",
    intro: "Logster ingests native OS telemetry from Windows and Linux endpoints and analyses it in real time. Behavioural baselines and temporal correlation surface advanced attacks — including zero-days — as MITRE-mapped alerts your analysts can act on.",
    meta: { Deployment: "Cloud · On-prem", Licensing: "Subscription", Agents: "None required" },
    kv: [["Deployment", "Cloud, private or air-gapped"], ["Telemetry", "Sysmon · PowerShell · auditd · eBPF"], ["Mapping", "MITRE ATT&CK"], ["Response", "Sub-second inference"]],
    kpis: [["<1s", "inference response"], ["MITRE", "ATT&CK mapped"], ["0", "third-party agents"], ["Zero-day", "detection"]],
    steps: [
      ["Collect", "Native OS logs from Windows and Linux — no extra agents."],
      ["Stream", "Encrypted, real-time streaming to cloud or on-prem inference."],
      ["Baseline", "A behavioural baseline is learned for every host."],
      ["Correlate", "ML, behavioural and temporal analysis across users, hosts and time."],
      ["Alert", "MITRE-mapped alerts with process lineage, timelines and risk scores."]
    ],
    features: [
      ["Hybrid AI engine", "ML, behavioural and temporal models working together."],
      ["Per-host baselining", "Detects what's unusual for each machine, not just the fleet."],
      ["Temporal correlation", "Links slow, multi-stage attacks across days."],
      ["Risk-based scoring", "Analysts see the most dangerous activity first."],
      ["Air-gap ready", "Cloud, private cloud or fully on-prem deployment."],
      ["Zero-log mode", "Encryption in transit with an optional zero-log mode."]
    ],
    extraTitle: "What it catches",
    extra: [
      ["Fileless attacks", "In-memory and living-off-the-land techniques."],
      ["Suspicious scripts", "Obfuscated PowerShell and shell execution."],
      ["Privilege escalation", "Unexpected elevation on any host."],
      ["Lateral movement", "Attackers pivoting between systems."]
    ],
    compliance: ["MITRE ATT&CK", "SOC 2", "ISO 27001", "NIST CSF", "HIPAA ready", "PCI DSS"],
    external: ["Visit logster.ai", "https://logster.ai/"],
    visual: "logs"
  },
  {
    id: "browsermon", name: "BrowserMon", full: "BrowserMon", family: "td", color: "glacier",
    tag: "Browser forensics platform",
    short: "Real-time visibility into browsing activity across every endpoint — for zero-day hunting and post-incident forensics.",
    hero: "See the browser like an attacker does.",
    intro: "Most attacks start in a browser tab. BrowserMon gives your SOC real-time forensic visibility into URLs, sessions and downloads across the fleet, with a lightweight agent that users never notice.",
    meta: { Deployment: "On-prem · Cloud", Licensing: "Commercial", Browsers: "4+" },
    kv: [["Deployment", "On-prem or cloud"], ["Coverage", "4+ major browsers"], ["Overhead", "Zero performance impact"], ["Integrates with", "Your SIEM"]],
    kpis: [["Real-time", "browser monitoring"], ["4+", "browsers supported"], ["Zero", "performance impact"], ["Enterprise", "scale ready"]],
    steps: [
      ["Deploy", "A lightweight agent installs on each endpoint."],
      ["Collect", "URLs, session data and download history are captured."],
      ["Centralise", "Events stream to the Watchdog Server."],
      ["Investigate", "Analysts work in dashboards and native SIEM add-ons."],
      ["Reconfigure", "Config Push Protocol updates agents without restarts."]
    ],
    features: [
      ["Watchdog Server", "One controller for configuration, licensing and log collection."],
      ["Non-intrusive agent", "Runs silently with no measurable impact on users."],
      ["Multi-browser", "Consistent coverage across all major browsers."],
      ["High-throughput", "Streams fleet-wide activity without bottlenecks."],
      ["Config Push Protocol", "Change policy across thousands of agents instantly."],
      ["SIEM add-ons", "Native integrations and statistical dashboards."]
    ],
    compliance: ["SOC 2", "ISO 27001", "GDPR", "HIPAA ready", "NIST CSF", "PCI DSS"],
    visual: "browser"
  },
  {
    id: "zonefeeds", name: "ZoneFeeds", full: "ZoneFeeds", family: "td", color: "blush",
    tag: "Domain threat intelligence",
    short: "Spot phishing and lookalike domains the day they're registered — before they're ever used against you.",
    hero: "Catch the domain before the attack.",
    intro: "ZoneFeeds processes global gTLD zone data every day to flag phishing, brand impersonation and fraudulent registrations early. Feeds arrive by API or portal, ready to block, take down or escalate.",
    meta: { Access: "API · Web portal", Licensing: "Yearly", Coverage: "Global gTLDs" },
    kv: [["Access", "REST API or web portal"], ["Refresh", "Daily zone processing"], ["Coverage", "Global gTLDs"], ["Delivery", "Daily deltas or full exports"]],
    kpis: [["Daily", "DNS zone processing"], ["Global", "gTLD coverage"], ["API", "+ portal access"], ["Early", "threat detection"]],
    steps: [
      ["Ingest", "Global gTLD zone files are processed every day."],
      ["Classify", "Domains are scored for lookalikes, bad infrastructure and brand terms."],
      ["Publish", "Threat feeds are built as daily deltas or full exports."],
      ["Deliver", "Pull by REST API or explore in the web portal."],
      ["Act", "Block, take down, notify or pursue legal action."]
    ],
    features: [
      ["Registration-day detection", "Threats surface before the first phishing email lands."],
      ["Brand protection", "Typosquats and lookalikes of your brand, flagged automatically."],
      ["SIEM / SOAR ready", "REST API built for automated blocking workflows."],
      ["Takedown support", "Evidence packs for registrar complaints and legal action."],
      ["Investigation portal", "Browse, search and pivot through domain intelligence."],
      ["Audit & reporting", "Track what was found and what was done about it."]
    ],
    compliance: ["GDPR", "NIST CSF", "ISO 27001"],
    external: ["Visit zonefeeds.com", "https://zonefeeds.com/"],
    visual: "dns"
  },
  {
    id: "autosiem", name: "AutoSIEM", full: "AutoSIEM", family: "td", color: "iris",
    tag: "Self-tuning SIEM automation",
    short: "1,000+ MITRE-aligned correlation rules and an ML engine that tunes itself — plugged into the SIEM you already own.",
    hero: "A SIEM that tunes itself.",
    intro: "AutoSIEM brings AI-driven correlation to large SOCs and MSSPs without a rip-and-replace. It enriches events from your existing SIEM with threat intelligence, runs 1,000+ ATT&CK-mapped rules and auto-tunes them with machine learning.",
    meta: { Deployment: "On-prem", Licensing: "Yearly", Tenancy: "Multi-tenant" },
    kv: [["Deployment", "On-prem"], ["Rules", "1,000+ correlation rules"], ["Tenancy", "Multi-tenant for MSSPs"], ["Integrates with", "Existing SIEM"]],
    kpis: [["1,000+", "detection rules"], ["MITRE", "ATT&CK aligned"], ["AI + ML", "threat analytics"], ["Multi", "tenant support"]],
    steps: [
      ["Ingest", "Events from endpoints, firewalls, apps and AV via your SIEM."],
      ["Enrich", "Context added from EUNOMATIX Threat Intelligence feeds."],
      ["Correlate", "1,000+ static and statistical rules mapped to ATT&CK."],
      ["Detect", "A dedicated ML framework finds anomalies and zero-days."],
      ["Tune", "High-fidelity alerts surface while rules self-tune over time."]
    ],
    features: [
      ["Near maintenance-free", "Rules tune themselves as your environment changes."],
      ["Full ATT&CK coverage", "Pre- and post-compromise techniques covered."],
      ["Threat hunting & MLOps", "An ML framework your hunters can build on."],
      ["Horizontal scale", "Grows with event volume across large estates."],
      ["Built for MSSPs", "Native multi-tenancy for complex organisations."],
      ["No rip-and-replace", "Works with the SIEM you already run."]
    ],
    compliance: ["MITRE ATT&CK", "SOC 2", "ISO 27001", "NIST CSF", "PCI DSS", "HIPAA ready"],
    visual: "siem"
  }
];

EX.services = [
  { n: "01", t: "AI security engineering", d: "Our engineers design and build AI-driven defences for problems off-the-shelf tools don't solve.", tags: ["Custom models", "LLM hardening", "Red teaming"] },
  { n: "02", t: "Digital transformation", d: "Modernise security infrastructure with intelligent automation — without disrupting operations.", tags: ["Automation", "Cloud migration", "SOC modernisation"] },
  { n: "03", t: "Data centre security", d: "Resilient security architectures that protect critical infrastructure at enterprise scale.", tags: ["Segmentation", "Hardening", "Resilience"] },
  { n: "04", t: "Internet & DNS security", d: "Defend internet-facing systems against phishing, malicious domains and DNS-based attacks.", tags: ["DNS", "Anti-phishing", "Brand protection"] },
  { n: "05", t: "Managed security", d: "24/7 monitoring and expert-led security operations, run as an extension of your team.", tags: ["24/7 SOC", "Incident response", "Threat hunting"] },
  { n: "06", t: "Training & awareness", d: "Practical programmes that prepare people for today's threats — including AI-enabled ones.", tags: ["Phishing drills", "GenAI safety", "Executive briefings"] }
];

EX.values = [
  ["Competency", "Specialist engineers", "Complex problems go to people who have solved them before."],
  ["Cost-effectiveness", "Fair, long-term", "We build long engagements, never surprise invoices."],
  ["Quality", "Tested in layers", "Every release passes a multi-layer testing framework."],
  ["Service", "Proactive support", "Our technical assistance team acts before you have to ask."]
];

EX.advisors = [
  { name: "Erich Barlow", short: "AI governance", role: "Cybersecurity executive & AI governance specialist", img: "assets/advisors/advisor-1.jpg?v=6",
    cred: ["grad", "Fellow of the BCS"],
    bio: "Fellow of the BCS, former adjunct AI and computer science professor, and co-author of Artificial Intelligence Integration for Business. Advises on AI governance, ISO 42001, NIST AI RMF, autonomous AI agents and post-quantum security.",
    stats: [["FBCS", "Chartered IT fellow"], ["Author", "AI Integration for Business"], ["42001", "ISO AI governance"]] },
  { name: "Michael Gross", short: "Fractional CISO", role: "Fractional CISO & advisor", img: "assets/advisors/advisor-2.jpg?v=6",
    cred: ["building", "Cleveland Clinic · Cyber Fusion Center"],
    bio: "Former leader of Cleveland Clinic's global Cyber Security Fusion Center and cyber liaison to the FBI, Secret Service and DHS for the 2020 Presidential Debate. Helps growth-stage teams with SOC 2, risk, incident response and AI governance.",
    stats: [["$10M+", "security budget led"], ["2020", "Presidential Debate cyber liaison"], ["3", "federal agency partners"]] },
  { name: "Chiara Celli", short: "CISO advisor", role: "Cybersecurity strategy executive & CISO advisor", img: "assets/advisors/advisor-3.jpg?v=6",
    cred: ["globe", "Accenture · CISO advisory"],
    bio: "8+ years advising financial and aviation leaders across Europe and the Middle East, with Accenture CISO advisory experience and startup leadership in Dubai across the GCC, Europe and Asia. Focused on cyber GRC, business continuity, ISO 27001 and ISO 22301.",
    stats: [["8+ yrs", "advising finance & aviation"], ["3 regions", "GCC · Europe · Asia"], ["22301", "business continuity"]] }
];

EX.team = ["Data science & GenAI", "Machine & deep learning", "Threat intelligence", "Penetration testing", "Security architecture", "Incident response", "Digital forensics", "SOC engineering", "Cloud security"];

EX.partners = [
  { n: "Vodafone", f: "vodafone.svg", h: 30 }, { n: "Deutsche Telekom", f: "telekom.svg", h: 40 },
  { n: "Aramco", f: "aramco.svg", h: 40 }, { n: "Microsoft", f: "microsoft.svg", h: 30 },
  { n: "ICANN", f: "icann.svg", h: 46 }, { n: "Splunk", f: "splunk.svg", h: 28, k: "Apps partner" }
];

EX.posts = [
  { id: "prompt-injection", cat: "AI Defense", date: "Dec 02, 2026", read: "7 min", title: "Prompt injection is the new phishing", ex: "Why the most common LLM attack targets your model's instructions, not your users — and the layered controls that stop it.", art: 0 },
  { id: "shadow-ai", cat: "Governance", date: "Nov 18, 2026", read: "5 min", title: "Shadow AI: finding the models your teams already use", ex: "A practical playbook for discovering unsanctioned AI tools and bringing them under policy without slowing people down.", art: 1 },
  { id: "fileless", cat: "Threat Detection", date: "Nov 04, 2026", read: "9 min", title: "Hunting fileless attacks in native OS logs", ex: "What Sysmon, PowerShell and eBPF telemetry reveal about in-memory attacks — and how behavioural baselines surface them.", art: 2 },
  { id: "rag-permissions", cat: "AI Defense", date: "Oct 21, 2026", read: "6 min", title: "Your RAG system is leaking — here's how", ex: "Retrieval that ignores document permissions turns AI search into an oversharing engine. Fixing it at query time.", art: 3 },
  { id: "lookalike-domains", cat: "Threat Detection", date: "Oct 07, 2026", read: "4 min", title: "The 48 hours after a lookalike domain is registered", ex: "Most phishing domains go live within days of registration. Catching them in zone data buys back the advantage.", art: 4 },
  { id: "eu-ai-act", cat: "Governance", date: "Sep 23, 2026", read: "8 min", title: "EU AI Act and ISO 42001: what security teams own", ex: "Mapping the new obligations to controls your SOC can actually operate, log and evidence.", art: 5 }
];
