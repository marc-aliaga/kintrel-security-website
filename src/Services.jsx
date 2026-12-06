import React from "react";
const layers=[
  [
    "ENTRY POINT / API",
    "API Security Assessment",
    "Endpoint discovery and authentication review",
    "Evaluate the gateway through which users and external applications access your AI systems.",
    "Exposed inference endpoints and weak token scopes enable unauthorized model access, quota drain, and data leakage.",
    "API findings & remediation roadmap",
    [
      "API REQUEST",
      "AUTH & SCHEMA GATEWAY",
      "SCOPED & RATE-LIMITED"
    ],
    [
      [
        "Endpoint discovery",
        "Shadow routes & external exposure"
      ],
      [
        "Identity & authorization",
        "Token lifecycle, scopes & tenant isolation"
      ],
      [
        "Request controls",
        "Schema validation, rate limits & abuse controls"
      ]
    ]
  ],
  [
    "CORE / MODEL",
    "LLM & AI Application Pentesting",
    "Direct and indirect prompt injection resilience",
    "Assess the conversational interface and application logic through authorized adversarial testing.",
    "Untrusted inputs can hijack model behavior, extract system prompts, or bypass application guardrails.",
    "Technical PoC & severity report",
    [
      "ADVERSARIAL PROMPT",
      "GUARDRAIL & CONTEXT ISOLATION",
      "VERIFIED MODEL BOUNDARY"
    ],
    [
      [
        "Prompt injection testing",
        "Direct, indirect injection & jailbreaks"
      ],
      [
        "Data & prompt leakage",
        "System prompt leakage & PII handling"
      ],
      [
        "Trust boundary validation",
        "Output sanitization & downstream safety"
      ]
    ]
  ],
  [
    "EXECUTION / TOOLS",
    "AI Agent & MCP Security",
    "MCP servers, tools and connector trust boundaries",
    "Validate the permissions and runtime actions of autonomous agents connected to internal business systems.",
    "Over-privileged tools and unverified MCP connectors allow agents to execute unauthorized actions across CRM, email, or databases.",
    "Agent permission matrix & hardening plan",
    [
      "AGENT TOOL CALL",
      "LEAST-PRIVILEGE & APPROVAL GATE",
      "CONTAINED EXECUTION"
    ],
    [
      [
        "Connector & MCP audit",
        "Server trust, tool schemas & credential isolation"
      ],
      [
        "Least-privilege scoping",
        "Role-based read/write separation"
      ],
      [
        "Action authorization",
        "Human approval for high-impact actions"
      ]
    ]
  ],
  [
    "MEMORY / DATA",
    "RAG Security Assessment",
    "Document ingestion and knowledge integrity",
    "Evaluate how private company knowledge is indexed, retrieved, and exposed to AI applications.",
    "Unsegmented vector stores and unverified documents cause cross-tenant leaks and retrieval poisoning.",
    "RAG architecture & ACL audit",
    [
      "RETRIEVAL QUERY",
      "ACL & TENANT ISOLATION FILTER",
      "AUTHORIZED CONTEXT ONLY"
    ],
    [
      [
        "Ingestion integrity",
        "Source validation & poisoning prevention"
      ],
      [
        "Retrieval access controls",
        "Role ACLs for chunks & embeddings"
      ],
      [
        "Multi-tenant isolation",
        "Namespace isolation & record redaction"
      ]
    ]
  ]
];
function Trace({flow}){const [step,setStep]=React.useState(1);return <div className="trace26" aria-label="Assessment trace">{flow.map((label,i)=><React.Fragment key={label}>{i>0&&<span className="trace-arrow27" aria-hidden="true">→</span>}<button type="button" key={label} aria-pressed={step===i} onClick={()=>setStep(i)}><small>{['INPUT / VECTOR','BOUNDARY & POLICY CHECK','HARDENED OUTCOME'][i]}</small><strong>{label}</strong></button></React.Fragment>)}</div>}
function Technical(){const ref=React.useRef(null);const [opened,setOpened]=React.useState(0);React.useEffect(()=>{const el=ref.current,track=el.querySelector('.rail26'),end=el.querySelector('.assurance26'),mq=matchMedia('(prefers-reduced-motion: reduce)');let frame=0;const update=()=>{frame=0;const still=mq.matches||el.closest('.shell')?.classList.contains('still');const height=end.offsetTop;track.style.height=height+"px";const r=track.getBoundingClientRect(),cut=innerHeight*.72;const p=still?1:Math.max(0,Math.min(1,(cut-r.top)/Math.max(1,r.height)));track.style.setProperty('--progress',p);el.querySelectorAll('.node26').forEach(node=>node.closest('article').classList.toggle('reached',still||node.getBoundingClientRect().top+node.offsetHeight/2<=cut));el.classList.toggle('complete',still||end.getBoundingClientRect().top<=cut)};const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};const ro=new ResizeObserver(schedule);ro.observe(el);const mo=new MutationObserver(schedule);const shell=el.closest('.shell');if(shell)mo.observe(shell,{attributes:true,attributeFilter:['class']});window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);mq.addEventListener('change',schedule);schedule();return()=>{cancelAnimationFrame(frame);ro.disconnect();mo.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);mq.removeEventListener('change',schedule)}},[]);return <section id="technical" className="offers technical26"><div className="heading26"><h2>Every layer. Every attack surface.</h2><p>Explore the scope and deliverables of each specialist assessment.</p></div><div className="system26" ref={ref}><svg className="frame26" aria-hidden="true"><defs><linearGradient id="frame26gradient"><stop stopColor="#6EE7B7"/><stop offset="1" stopColor="#A78BFA"/></linearGradient></defs><rect x="1" y="1" rx="18" fill="none" stroke="url(#frame26gradient)" strokeWidth="1.5" strokeDasharray="7 6"/></svg><div className="label26">05 / CONTINUOUS AI SECURITY — REGRESSION &amp; DRIFT MONITORING <span className="active26">· ACTIVE</span></div><div className="journey26"><div className="rail26" aria-hidden="true"><i/></div>{layers.map(([tag,title,sub,desc,risk,out,flow,areas],i)=>{const open=opened===i;return <article className="layer26" key={tag} style={{'--accent':i<2?'#6EE7B7':'#A78BFA'}}><span className="node26" aria-hidden="true">0{i+1}</span><button className="summary26" type="button" aria-expanded={open} aria-controls={'scope26-'+i} onClick={()=>setOpened(open?-1:i)}><span><small>{tag}</small><strong>{title}</strong><span>{sub}</span></span><b aria-hidden="true">{open?'−':'+'}</b></button><div id={'scope26-'+i} className={'collapse26 '+(open?'open':'')} inert={!open}><div className="clip26"><div className="body26"><div className="overview26"><div className="risk26"><small>KEY RISK</small><p>{risk}</p></div><div className="deliver26"><small>DELIVERABLE</small><strong>{out}</strong></div></div><aside className="panel26"><div className="panelhead26"><span>ASSESSMENT SCOPE</span><span>03 CONTROL AREAS</span></div><Trace flow={flow}/><ol>{areas.map(([name,detail],j)=><li key={name}><span>0{j+1}</span><div><strong>{name}</strong><p>{detail}</p></div></li>)}</ol><div className="method26">METHOD / REVIEW · TEST · DOCUMENT</div></aside></div></div></div></article>})}<article className="assurance26"><div><small>05 / CROSS-LAYER ASSURANCE</small><h3>Continuous AI Security</h3><p>Maintain visibility as your AI systems evolve through privacy-aware monitoring, periodic retesting, and governance reviews—including Shadow AI discovery and approved-tool policies.</p><div className="deliver26"><small>DELIVERABLE</small><strong>Continuous assurance &amp; governance roadmap</strong></div></div><div className="pills26">{[['REGRESSION RETESTING','on every model/prompt/tool release'],['DRIFT & CONFIG MONITORING','guardrail & permission checks'],['SHADOW AI & GOVERNANCE REVIEW','approved-tool policy alignment'],['CONTINUOUS ASSURANCE','']].map(([t,d])=><div key={t}><strong>{t}</strong>{d&&<span>{d}</span>}</div>)}</div></article></div></div><div className="stack21-end"><a className="primary" href="#contact">Book an AI risk assessment ↗</a></div></section>}
export default function Services(){return <><section id="services" className="offers capabilities24"><div className="stack21-heading"><h2>Security across the entire <em>AI lifecycle.</em></h2><p>We identify vulnerabilities, engineer resilient AI systems and help businesses maintain control as their technology evolves.</p></div><div className="cap-grid24">{[["01 / ASSESS & VALIDATE","Offensive AI Security","Identify weaknesses across AI applications, language models, autonomous agents and connected infrastructure."],["02 / DESIGN & PROTECT","Defensive AI Security","Design and strengthen security controls to protect sensitive data, enforce permissions and secure AI architectures."],["03 / MONITOR & GOVERN","Continuous AI Security","Maintain security through regression testing, risk assessments, governance and ongoing control validation."]].map(([tag,title,desc])=><article key={tag}><small>{tag}</small><h3>{title}</h3><div className="cap-rule24"/><p>{desc}</p></article>)}</div></section><Technical/></>}
