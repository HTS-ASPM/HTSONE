import {
  ArrowRight,
  Check,
  ChevronDown,
  ShieldCheck,
  Code2,
  Cloud,
  Sparkles,
  Database,
  Activity,
  GitPullRequest,
  Laptop,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./NativePlatform.css";
import PillarVisual from "./PillarVisuals";
import SecurityLandscape from "./SecurityLandscape";
import EndpointLanding from "./EndpointLanding";

const icons = [Code2, Cloud, Sparkles, Database, Activity, Laptop];
const shortNames = ["Applications", "Cloud", "AI", "Data", "Runtime", "Endpoints"];

export function NativeHeroVisual() {
  return (
    <div className="native-hero-visual">
      <div className="hero-domain-rail" aria-label="Security areas">
        {shortNames.map((name, index) => {
          const Icon = icons[index];
          return (
            <a key={name} href={`#${productAreas[index].id}`}>
              <Icon size={17} strokeWidth={1.7} />
              {name}
            </a>
          );
        })}
        <span className="domain-rail-note">Native scanners. One platform.</span>
      </div>
      <SecurityLandscape />
      <div className="hero-stage-footer">
        <span>
          <ShieldCheck size={14} />
          Built-in detection
        </span>
        <span>
          <Sparkles size={14} />
          AI-assisted investigation
        </span>
        <span>
          <GitPullRequest size={14} />
          Reviewable fixes
        </span>
      </div>
    </div>
  );
}

const productAreas = [
  {
    id: "application-security",
    name: "Application Security",
    category: "ASPM",
    description:
      "Bring isolated code scanning, supply-chain security, and AI-assisted triage into one workspace. Review coverage, gate pull requests on newly introduced risks, and open reviewable fix PRs.",
    benefits: [
      "SAST (1,780+ rules incl. AI & MCP), SCA with reachability, Secrets with liveness, IaC, CBOM & Mobile.",
      "Diff-aware PR security gates, /efy exception workflows, AI auto-triage, and Tinker fix PRs.",
    ],
    technical:
      "Application Security Posture Management (ASPM) running in ephemeral two-stage read-only scan isolation: OpenGrep SAST across 31 languages (with intra-file taint and AI/MCP rules), OSV + Trivy SCA with call-graph & import reachability, CISA KEV/EPSS enrichment, Syft CycloneDX SBOM & SPDX licenses, Supply Chain & malicious-package detection, Kingfisher secrets with liveness verification, KICS IaC & Dockerfile base-image tracking, CBOM & post-quantum cryptography readiness, code-level PII classification, Mobile Security (APK/AAB/XAPK/IPA), and Repository Exposure Management.",
  },
  {
    id: "cloud-security",
    name: "Cloud Security",
    category: "CSPM",
    description:
      "Continuously monitor AWS, Microsoft Azure, Google Cloud, and Oracle Cloud with 1,800+ Rego checks, graph-proven attack paths, Kubernetes security, container & VM scanning, and CIEM.",
    benefits: [
      "Prioritize toxic combinations, internet-to-crown-jewel attack paths, and leaked-and-live cloud keys.",
      "Track 30+ compliance frameworks (CIS, SOC 2, ISO 27001, PCI-DSS, HIPAA, NIST, DPDP, GDPR) with honest evidence states.",
    ],
    technical:
      "Multi-cloud CSPM across AWS (single account & AWS Organizations StackSets), Microsoft Azure (multi-subscription & Entra ID), GCP (keyless Workload Identity Federation), and OCI: 247 asset types, 1,812 OPA Rego posture checks, Kubernetes (EKS/AKS/GKE/OKE) posture & Admission Guardrails, SBOM-first container image & agentless EBS VM scanning, CIEM privilege-escalation graphs & Non-Human Identities (NHI), CloudTrail & GuardDuty threat detection, and guided CLI/Terraform remediation.",
  },
  {
    id: "ai-security",
    name: "AI Security",
    category: "AI-SPM",
    description:
      "Discover and govern every AI model, agent, MCP server, and vector store across source code, cloud platforms, and runtime — separating shadow AI and external exposure from sanctioned workloads.",
    benefits: [
      "Full AI inventory across AWS Bedrock, SageMaker, Azure OpenAI & Foundry, GCP Vertex AI, and code.",
      "Detect shadow AI, MCP tool drift & rug-pulls, prompt-injection risks, pickle RCE, and generate CycloneDX AI-BOMs.",
    ],
    technical:
      "AI Security Posture Management (AI-SPM) across code (287 service patterns & artifacts), cloud (Bedrock, AgentCore, SageMaker, Azure OpenAI/Foundry/ML, Vertex AI + 44 cloud AI Rego checks), runtime telemetry, and DSPM data linkage. Includes external exposure probing, MCP stdio runtime allowlisting, AI guardrails validation, sanctioning & timed exception workflows, and mappings to OWASP LLM Top 10 2025, NIST AI RMF 1.0, ISO/IEC 42001, and EU AI Act.",
  },
  {
    id: "data-security",
    name: "Data Security",
    category: "DSPM",
    description:
      "Discover managed and shadow cloud data stores and classify PII, PHI, PCI, India DPDP, and secrets with a zero-exfiltration architecture — raw customer data never leaves your cloud account.",
    benefits: [
      "34 built-in value detectors (≥95% precision), custom RE2 classifiers, and secrets inside S3, Terraform state & EC2 disks.",
      "Effective Read/Write/Admin access maps (SCPs, RCPs & in-DB grants), behavioral anomaly alerts, lineage & residency.",
    ],
    technical:
      "Zero-exfiltration Data Security Posture Management (DSPM) using signed in-account workers and opt-in VPC database workers (PostgreSQL, MySQL/MariaDB, MongoDB, Redis). Covers S3, RDS/Aurora, DynamoDB, Redshift, EFS, OpenSearch, EBS/RDS snapshots, shadow K8s/EC2/ECS databases, Azure & GCP stores, 10-factor explained risk scoring, 37 DSPM rules, compliance packs (GDPR, PCI DSS v4.0.1, HIPAA, India DPDP Act 2023), DPIA exports, and guided Console/CLI/Terraform remediation.",
  },
  {
    id: "runtime-security",
    name: "Runtime Security",
    category: "RUNTIME EDR",
    description:
      "Deploy one lightweight, observe-only CO-RE eBPF sensor across Kubernetes clusters and Linux hosts to detect live threats, container drift, and unexpected egress without impacting production traffic.",
    benefits: [
      "Real-time detection for crypto-mining, reverse shells, credential theft, C2 beaconing, and container escape.",
      "Interactive Runtime Map connecting cloud ingress exposure with live workload egress, SBOMs, and packages-in-use.",
    ],
    technical:
      "Multi-arch (amd64 & arm64) Go + CO-RE eBPF sensor for Kubernetes (DaemonSet + unprivileged Cluster Reader + SBOM & Packages-in-Use collectors + optional Admission Webhook) and standalone Linux hosts (systemd + SHA-256 verified packages). Strictly out-of-band and observe-only; feeds live threat detections, container execution baseline drift, K8s topology maps, and optional metadata-only Shadow AI & MCP telemetry.",
  },
  {
    // Rendered by EndpointLanding, which owns this area's copy, console
    // preview, and coverage questions.
    id: "endpoint-security",
    name: "Endpoint Security",
    category: "ENDPOINT SECURITY",
  },
];

const featureTitles = [
  "Make the next change a secure one.",
  "Get to the evidence behind the exposure.",
  "Bring your AI estate into view.",
  "Connect sensitive data to its exposure.",
  "See live threats without touching traffic.",
];
const featureEyebrows = [
  "FIND IT. UNDERSTAND IT. FIX IT.",
  "EXPOSURE WITH CONTEXT",
  "VISIBILITY BEYOND THE MODEL",
  "ZERO-EXFILTRATION DATA SECURITY",
  "OBSERVE-ONLY EBPF RUNTIME",
];
const featureCaptions = [
  "From application assets to a reviewable next step.",
  "The finding. The exposure. The evidence.",
  "See where every AI component was discovered.",
  "Zero-exfiltration classification with access context.",
  "Kernel-level visibility across Kubernetes and Linux.",
];

export default function NativePlatform() {
  const [active, setActive] = useState(() => {
    const index = productAreas.findIndex(
      (area) => `#${area.id}` === window.location.hash,
    );
    return index < 0 ? 1 : index;
  });
  const tabRefs = useRef([]);
  const featureSection = useRef(null);
  useEffect(() => {
    const followHash = () => {
      const index = productAreas.findIndex(
        (area) => `#${area.id}` === window.location.hash,
      );
      if (index >= 0) {
        setActive(index);
        featureSection.current?.scrollIntoView({ block: "start" });
      }
    };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);
  const select = (index) => {
    setActive(index);
    window.history.replaceState(
      window.history.state,
      "",
      `#${productAreas[index].id}`,
    );
  };
  const onTabKey = (event, index) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % productAreas.length;
    else if (event.key === "ArrowLeft")
      next = (index + productAreas.length - 1) % productAreas.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = productAreas.length - 1;
    else return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };
  return (
    <section
      ref={featureSection}
      id="features"
      className="native-platform"
      aria-labelledby="platform-heading"
    >
      <div className="platform-heading-row">
        <div>
          <span className="native-eyebrow">
            <span /> THE HTSONE PLATFORM
          </span>
          <h2 id="platform-heading">
            A wider view.
            <br />
            <span>A clearer next step.</span>
          </h2>
        </div>
        <p>
          Six security areas. Our own scanning engines.
          <br />
          Explore the product, one meaningful detail at a time.
        </p>
      </div>
      <div className="platform-tabs" role="tablist" aria-label="Security areas">
        {productAreas.map((area, index) => {
          const Icon = icons[index];
          return (
            <button
              key={area.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${area.id}`}
              aria-selected={active === index}
              aria-controls={area.id}
              tabIndex={active === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              <Icon size={19} strokeWidth={1.7} />
              <span>{area.name}</span>
            </button>
          );
        })}
      </div>
      {productAreas.map((area, index) => (
        <div
          key={area.id}
          id={area.id}
          role="tabpanel"
          aria-labelledby={`tab-${area.id}`}
          hidden={active !== index}
          tabIndex={0}
          className="platform-panel"
        >
          {area.id === "endpoint-security" ? (
            <EndpointLanding />
          ) : (
            <>
              <div className="platform-story">
                <div>
                  <span className="story-eyebrow">{featureEyebrows[index]}</span>
                  <h3>{featureTitles[index]}</h3>
                  <p>{area.description}</p>
                </div>
                <ul>
                  {area.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Check size={15} />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`platform-proof proof-${index}`}>
                <div className="proof-heading">
                  <span>{featureCaptions[index]}</span>
                </div>
                <PillarVisual area={index} active={active === index} />
                <div className="proof-bottom">
                  <span>ILLUSTRATED CAPABILITY</span>
                  <span>
                    {index === 3
                      ? "Discover → Classify → Investigate"
                      : "Detection with the context to act"}
                  </span>
                </div>
              </div>
              <details className="platform-technical">
                <summary>
                  Explore {area.category} coverage <ChevronDown size={16} />
                </summary>
                <p>{area.technical}</p>
              </details>
            </>
          )}
        </div>
      ))}
      <div className="platform-principle">
        <ShieldCheck size={21} />
        <p>
          <strong>Built to find risk. Designed to help you act.</strong>
          <span>
            Native scanning, evidence, and remediation in the same platform.
          </span>
        </p>
        <a href="#integrations">
          Fits your workflow <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
