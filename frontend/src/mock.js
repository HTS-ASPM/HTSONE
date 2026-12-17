// Product metadata and plan catalogue for HTSOne (htsone.ai)

export const features = [
  {
    id: 1,
    title: "Unified Code-to-Cloud Visibility",
    description:
      "Native scanning across SAST, SCA & SBOM, Secrets, IaC, Supply Chain, CBOM, Code PII, Mobile, Multi-Cloud CSPM, Zero-Exfiltration DSPM, AI-SPM, Runtime eBPF, and Developer Endpoints.",
    icon: "Shield",
    highlights: [
      "Cross-Scanner Correlation",
      "Smart Deduplication",
      "Unified Risk Register",
    ],
  },
  {
    id: 2,
    title: "Reviewable Auto-Fix PRs",
    description:
      "Tinker generates reviewable pull requests for SAST fixes, direct & transitive dependency upgrades, IaC remediations, and Dockerfile base-image updates across 12+ ecosystems.",
    icon: "Wrench",
    highlights: [
      "SAST, SCA, IaC & Base-Image PRs",
      "Lockfile Hydration & Reachability",
      "Diff-Aware PR Security Gates",
    ],
  },
  {
    id: 3,
    title: "Guards Your Blind Spots",
    description:
      "Monitors repository exposure (private-to-public with auto-revert), shadow AI, MCP tool drift, leaked-and-live cloud credentials, and malicious packages on developer laptops.",
    icon: "Eye",
    highlights: [
      "Repository Exposure Auto-Revert",
      "Shadow AI & MCP Governance",
      "Developer Endpoint Blocking",
    ],
  },
  {
    id: 4,
    title: "Transparent AI Triage & EFY AI",
    description:
      "Second-pass AI auto-triage filters noise without hiding real risks, backed by Triage Accuracy metrics, admin-approved Triage Notes, and natural-language Q&A via EFY AI.",
    icon: "Brain",
    highlights: [
      "Two-Pass False-Positive Filtering",
      "EFY AI Security Assistant",
      "KEV, EPSS & Reachability Priority",
    ],
  },
  {
    id: 5,
    title: "Fits Your Engineering Workflow",
    description:
      "Connects natively with GitHub, GitLab (Cloud & Self-Managed), Azure DevOps, Slack, Microsoft Teams, Jira, PagerDuty, Splunk, and 100% local VS Code & Cursor plugins.",
    icon: "GitBranch",
    highlights: [
      "GitHub, GitLab & Azure DevOps",
      "PR Gates & /efy exception",
      "Slack, Teams, Jira & SIEM",
    ],
  },
  {
    id: 6,
    title: "Enterprise-Grade Governance",
    description:
      "Zero-exfiltration DSPM, ephemeral read-only scan isolation, 30+ compliance frameworks (CIS, SOC 2, ISO 27001, PCI-DSS, HIPAA, DPDP, GDPR), scoped RBAC, 2FA, and SSO.",
    icon: "Building",
    highlights: [
      "Zero-Exfiltration Architecture",
      "30+ Compliance Frameworks",
      "Module-Scoped RBAC & 2FA/SSO",
    ],
  },
];

export const scanners = [
  { name: "SAST", description: "Static Application Security Testing (31 languages)" },
  { name: "SCA & SBOM", description: "Dependencies, Reachability & CycloneDX SBOM" },
  { name: "Secrets", description: "Multi-Lane Secret Detection with Liveness" },
  { name: "IaC", description: "Terraform, CloudFormation, K8s, Helm & Dockerfiles" },
  { name: "Supply Chain", description: "Dependency Confusion & Malicious Packages" },
  { name: "CBOM & PQC", description: "Cryptography & Post-Quantum Readiness" },
  { name: "Mobile", description: "Android (APK/AAB/XAPK) & iOS (IPA) + Deep Taint" },
  { name: "CSPM & K8s", description: "AWS, Azure, GCP, OCI, Containers & CIEM" },
  { name: "DSPM", description: "Zero-Exfiltration Sensitive Data Discovery" },
  { name: "AI-SPM", description: "Shadow AI, Agents, MCP & AI-BOM" },
  { name: "Runtime eBPF", description: "Observe-Only K8s & Linux Threat Detection" },
];

export const integrations = [
  { name: "GitHub", logoUrl: "https://cdn.simpleicons.org/github/white", color: "#181717" },
  { name: "GitLab", logoUrl: "https://cdn.simpleicons.org/gitlab/white", color: "#FC6D26" },
  { name: "Azure DevOps", logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg", color: "#0078D4" },
  { name: "Jira & ChatOps", logoUrl: "https://cdn.simpleicons.org/jira/white", color: "#0052CC" },
  { name: "Multi-Cloud", logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg", color: "#FF9900" },
];

export const pricingTiers = [
  {
    name: "Basic",
    description: "For small teams getting started with unified security",
    buttonLabel: "Contact sales",
    buttonNote: "Talk to us about your requirements",
    features: [
      "Included in Basic:",
      "100 repositories",
      "Code scanning — SAST, SCA, Secrets & IaC",
      "GitHub, GitLab (Cloud & Self-Managed) & Azure DevOps",
      "Diff-aware PR security gates & /efy exception workflow",
      "Unlimited PR checks · 25 rescans / day",
      "AI-assisted triage & Tinker fix PRs",
      "Cloud Security (CSPM) — 3 accounts (AWS, Azure, GCP, OCI)",
      "Repository exposure monitoring & auto-revert",
      "Slack, Microsoft Teams & Email notifications",
    ],
  },
  {
    name: "Pro",
    description: "For growing engineering and security organizations",
    popular: true,
    buttonLabel: "Contact sales",
    buttonNote: "Talk to us about your requirements",
    features: [
      "Everything in Basic, plus:",
      "200 repositories · 10 cloud accounts",
      "Cloud IAM & CIEM privilege-escalation analysis",
      "AI Security Posture Management (AI-SPM, Shadow AI, MCP & AI-BOM)",
      "EFY AI Security Assistant",
      "Supply Chain & Malicious Package detection",
      "Mobile app security (Android APK/AAB & iOS IPA)",
      "SBOM, CBOM & License compliance",
      "Jira integration & 100% local IDE plugins (VS Code & Cursor)",
    ],
  },
  {
    name: "Advanced",
    description: "For cloud-native and regulated organizations",
    buttonLabel: "Contact sales",
    buttonNote: "Talk to us about your requirements",
    features: [
      "Everything in Pro, plus:",
      "300 repositories · 20 cloud accounts",
      "Kubernetes security, Container Image & agentless VM scanning",
      "Observe-only eBPF Runtime Sensor (Kubernetes & Linux)",
      "Zero-Exfiltration Data Security (DSPM) & Compliance Packs",
      "Developer Endpoint Security (macOS, Windows & Linux)",
      "30+ compliance frameworks (CIS, SOC 2, ISO 27001, PCI-DSS, HIPAA, DPDP)",
      "PagerDuty, Splunk HEC & Custom Webhooks",
    ],
  },
  {
    name: "Enterprise",
    description: "For large-scale, multi-cloud enterprise security",
    buttonLabel: "Contact sales",
    buttonNote: "Guided proof of concept available",
    features: [
      "Everything in Advanced, plus:",
      "Unlimited repositories & cloud accounts",
      "By agreement:",
      "AWS Organizations StackSets & Multi-Subscription Azure",
      "Enterprise SAML / OIDC SSO & Workspace 2FA enforcement",
      "Multi-workspace organization management & audit exports",
      "Self-Managed / On-Prem SCM & air-gapped sensor support",
      "Custom integrations & dual-branded notifications",
      "Dedicated support, SLA & data residency",
    ],
  },
];
