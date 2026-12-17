import { useState } from 'react';
import { CodeXml, Cloud, BrainCircuit, Database, Activity, ScanSearch, Sparkles, GitPullRequest } from 'lucide-react';
import { BRAND_LOGO_URL } from '@/lib/brand';
import './SecurityLandscape.css';
const areas = [
 {name:'Applications',title:'Application security',subtitle:'Detection & auto-fix',icon:CodeXml,description:'Find code, dependency, secret, IaC, and mobile risks, review auto-generated fixes, and enforce PR gates & IDE checks.'},
 {name:'Cloud',title:'Cloud security',subtitle:'Exposure & posture',icon:Cloud,description:'Monitor AWS, Azure, GCP & OCI posture, container & VM vulnerabilities, CIEM identities, and attack paths.'},
 {name:'AI',title:'AI security',subtitle:'Models, agents & MCP',icon:BrainCircuit,description:'Discover AI models, shadow AI, agents, and MCP servers, then govern exposure, guardrails, and AI-BOMs.'},
 {name:'Data',title:'Data security',subtitle:'Zero-exfiltration DSPM',icon:Database,description:'Classify sensitive PII, PHI, PCI, and secrets inside your cloud account and map effective access and anomalies.'},
 {name:'Runtime',title:'Runtime security',subtitle:'Observe-only eBPF',icon:Activity,description:'Monitor Kubernetes clusters and Linux hosts out-of-band for reverse shells, crypto-mining, container escape, and egress drift.'},
];
const scenes = [
 <div className="code-scene"><span>Auto-fix · proposed diff</span><b className="risk-line">− "secret"</b><b className="fix-line">+ process.env.JWT_SECRET</b><em>Review before merging</em></div>,
 <div className="cloud-scene"><span className="exposure">Internet</span><i>↓</i><span>Workload</span><i>↓</i><span className="exposure">Data store</span><em>Illustrative exposure path</em></div>,
 <div className="ai-scene"><span>Model</span><div>╲ &nbsp; │ &nbsp; ╱</div><strong>AI inventory</strong><div>╱ &nbsp; │ &nbsp; ╲</div><span>Agents · MCP</span><em>Discover AI usage</em></div>,
 <div className="data-scene"><div className="data-stack">▱ &nbsp; ▱ &nbsp; ▱</div><i>↓ discover &amp; classify</i><span>Sensitive data</span><span>Exposure context</span><em>Zero-exfiltration DSPM</em></div>,
 <div className="api-scene"><span>K8s &amp; Linux · CO-RE eBPF</span><div className="request-inspection"><span>Process</span><b>· Network ·</b><span>File</span></div><span className="api-response">Live threat &amp; runtime drift</span><em>Observe-only kernel telemetry</em></div>,
];
export default function SecurityLandscape(){
 const [selected,setSelected]=useState(0);
 return <div className="security-landscape" aria-label="HTSOne native security capabilities"><div className="hm-surface">
 <header><span>HTSOne · NATIVE SECURITY</span><span>FIVE SECURITY DISCIPLINES</span></header>
 <h2 className="hm-title">See the risk.<br/><span>Across every layer.</span></h2>
 <div className="hm-map">
 {areas.map((area,index)=>{const Icon=area.icon;return <button key={area.name} type="button" className="hm-node" aria-pressed={selected===index} aria-label={area.title} onClick={()=>setSelected(index)} style={{'--signal-delay':`${index*-.45}s`}}><Icon size={26} aria-hidden="true"/><strong>{area.name}</strong><small>{area.subtitle}</small><div className="pillar-scene" aria-hidden="true">{scenes[index]}</div></button>})}
 <div className="hm-core"><div className="hm-mark"><svg width="57" height="67" viewBox="100 20 570 650" aria-label="HTSOne logo mark" role="img"><image href={BRAND_LOGO_URL} width="1525" height="688" style={{filter:'brightness(0) invert(1)'}}/></svg></div><span>Native security engines</span></div>
 </div>
 <div className="engine-caption"><span>FIVE SECURITY DISCIPLINES</span><strong>Built into HTSOne.</strong><span>ONE CONNECTED VIEW</span></div>
 <div className="hm-detail" aria-live="polite"><strong>{areas[selected].title}</strong><span>{areas[selected].description}</span></div>
 <div className="hm-actions"><div><ScanSearch/><strong>Discover</strong><span>Find the risks</span></div><b aria-hidden="true">→</b><div><Sparkles/><strong>Investigate</strong><span>Understand the evidence</span></div><b aria-hidden="true">→</b><div><GitPullRequest/><strong>Review &amp; remediate</strong><span>Act on supported fixes</span></div></div>
 <div className="workflow-preview"><div className="workflow-heading">SECURITY WHERE YOU WORK</div><div className="workflow-options">
 <div><Sparkles className="workflow-icon"/><strong>Auto-fix</strong><p>Generate supported fixes.<br/>Review the proposed changes.</p></div>
 <div><GitPullRequest className="workflow-icon"/><strong>PR security gates</strong><p>Check changes in pull requests.<br/>Apply your security policies.</p></div>
 <div><CodeXml className="workflow-icon"/><strong>IDE plugins</strong><p>Bring security into<br/>your editor.</p></div>
 </div></div><footer>Illustrated product capabilities · Select an area to explore</footer>
 </div></div>;
}
