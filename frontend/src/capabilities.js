// Product answers grounded in the live HTSOne platform capabilities.
export const productFaqs = [
  {
    id: 1,
    question: "How does HTSOne find vulnerabilities across my stack?",
    answer:
      "HTSOne runs purpose-built scanning engines across Application Security (ASPM — SAST, SCA, Secrets, IaC, CBOM, Supply Chain, Code PII & Mobile), Multi-Cloud Security (CSPM across AWS, Azure, GCP & OCI, Kubernetes, Container & VM Scanning, CIEM), AI Security (AI-SPM), Zero-Exfiltration Data Security (DSPM), Observe-Only eBPF Runtime Security, and Developer Endpoint Security.",
  },
  {
    id: 2,
    question: "How does AI help with triage without hiding real issues?",
    answer:
      "AI auto-triage traces source-to-sink data flow and local code context to filter false positives, using second-pass confirmation before dismissing any finding and never auto-dismissing secrets. Teams can inspect workspace triage accuracy, supply admin-approved Triage Notes, dispute any verdict, and query their posture with EFY AI.",
  },
  {
    id: 3,
    question: "How do automatic fixes and PR security gates work?",
    answer:
      "Tinker generates reviewable pull requests for SAST code fixes, direct and transitive SCA dependency upgrades (with lockfile updates), IaC fixes, and Dockerfile base-image updates. Diff-aware PR Security Gates block only newly introduced risks and support audited /efy exception review requests directly in pull request comments.",
  },
  {
    id: 4,
    question: "Which package ecosystems and clouds are supported?",
    answer:
      "SCA and SBOM workflows cover npm/yarn/pnpm, PyPI/poetry/uv, Maven, Gradle, Go, Cargo, RubyGems, NuGet, Composer/Packagist, Conan, Pub, Hex, and Swift — with CISA KEV, FIRST EPSS, and reachability prioritization. Cloud Security supports AWS (single account & Organizations StackSets), Microsoft Azure, Google Cloud (keyless WIF), and Oracle Cloud (OCI).",
  },
  {
    id: 5,
    question: "How does HTSOne protect our source code and sensitive cloud data?",
    answer:
      "Code scans run in ephemeral two-stage read-only containers where scanners never hold Git credentials or database access. DSPM uses signed in-account workers so raw PII, PHI, PCI, and secrets never leave your cloud account — only metadata and masked exemplars (max 4 characters) return. IDE plugins scan 100% locally on developer machines.",
  },
  {
    id: 6,
    question: "Can I connect my existing Git, ticketing, and alerting tools?",
    answer:
      "Yes. HTSOne integrates natively with GitHub (App & OAuth), GitLab (Cloud & Self-Managed / On-Prem via PAT or Cloud OAuth), and Azure DevOps (Cloud & Server), plus Slack, Microsoft Teams, Email/Custom SMTP, Jira (Cloud & Server/DC), PagerDuty, Splunk HEC, and custom webhooks — all governed by module-scoped RBAC and 2FA/SSO.",
  },
  {
    id: 7,
    question: "What happens when a private repository becomes public?",
    answer:
      "Exposure Management tracks visibility events alongside public forks and 14-day clone traffic. Auto-revert can be configured for eligible repositories with exception lists and approval workflows (subject to provider rules such as GitHub's restriction on reverting public forks).",
  },
];
