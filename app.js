// Parth Srivastava - Agentic AI & ML Engineer Portfolio JS

document.addEventListener('DOMContentLoaded', () => {
  initSkillMarquee();
  initDossierTabs();
  initNavHighlighting();
  initPlayground();
  initThemeToggle();
});

/* --------------------------------------------------------------------------
   0. Randomized Architectural Skillset Marquee Banner
   -------------------------------------------------------------------------- */
function initSkillMarquee() {
  const track = document.getElementById('skillMarqueeTrack');
  const primary = document.getElementById('skillMarqueePrimary');
  if (!track || !primary) return;

  const skills = [
    { label: 'Google ADK', sub: 'Multi-Agent' },
    { label: 'LangGraph', sub: 'Workflows' },
    { label: 'FastAPI', sub: 'Backend API' },
    { label: 'vLLM', sub: 'Inference' },
    { label: 'Docker Compose', sub: 'Containers' },
    { label: 'PostgreSQL', sub: 'Relational DB' },
    { label: 'MongoDB Atlas', sub: 'Document DB' },
    { label: 'Redis', sub: 'Caching' },
    { label: 'GCP', sub: 'Compute & VPC' },
    { label: 'Apache Airflow', sub: 'ETL & Recovery' },
    { label: 'Pydantic', sub: 'Schemas' },
    { label: 'PyTorch', sub: 'Deep Learning' },
    { label: 'Hugging Face', sub: 'Transformers' },
    { label: 'RAG & Vector DBs', sub: 'Retrieval' },
    { label: 'MCP', sub: 'Tool Protocol' },
    { label: 'LLM-as-a-Judge', sub: 'Evals' },
    { label: 'PEFT & QLoRA', sub: 'Fine-Tuning' },
    { label: 'SSE Streaming', sub: 'Real-Time' },
    { label: 'AES-256-GCM', sub: 'Security' },
    { label: 'Prometheus', sub: 'Observability' },
    { label: 'Locust', sub: 'Load Testing' },
    { label: 'Pytest', sub: 'Test Suite' },
    { label: 'LangChain', sub: 'Agents' },
    { label: 'SQLAlchemy', sub: 'ORM' },
    { label: 'PyJWT', sub: 'Auth' },
    { label: 'Python', sub: 'Language' },
    { label: 'SQL', sub: 'Querying' },
    { label: 'Java', sub: 'Language' },
    { label: 'RunPod', sub: 'GPU Cloud' },
    { label: 'Vast.ai', sub: 'GPU Cloud' },
    { label: 'Novita AI', sub: 'GPU Cloud' },
    { label: 'Hyperstack', sub: 'GPU Cloud' }
  ];

  // Fisher-Yates shuffle for genuine random order on every load
  for (let i = skills.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [skills[i], skills[j]] = [skills[j], skills[i]];
  }

  const icons = [
    '<svg class="cap-icon-svg" viewBox="0 0 36 36"><path d="M4 18s5.5-9 14-9 14 9 14 9-5.5 9-14 9-14-9-14-9Z"/><circle cx="18" cy="18" r="4"/><path d="M18 4v3M10 6l1.5 2.5M26 6l-1.5 2.5"/></svg>',
    '<svg class="cap-icon-svg" viewBox="0 0 36 36"><circle cx="18" cy="10" r="3.5"/><circle cx="9" cy="25" r="3.5"/><circle cx="27" cy="25" r="3.5"/><path d="M16 13l-5 9M20 13l5 9M12.5 25h11"/></svg>',
    '<svg class="cap-icon-svg" viewBox="0 0 36 36"><ellipse cx="18" cy="9" rx="10" ry="4"/><path d="M8 9v9c0 2.2 4.5 4 10 4s10-1.8 10-4V9"/><path d="M8 18v9c0 2.2 4.5 4 10 4s10-1.8 10-4v-9"/></svg>',
    '<svg class="cap-icon-svg" viewBox="0 0 36 36"><path d="M7 22l18-11 4 6-18 11z"/><path d="M18 22l-4 10M21 22l5 10M11 26h14"/></svg>'
  ];

  const cellsHtml = [];
  skills.forEach((item, idx) => {
    cellsHtml.push(
      `<div class="cap-cell"><span class="cap-cell-label">${item.label}</span><span class="cap-cell-sub">${item.sub}</span></div>`
    );
    if ((idx + 1) % 4 === 0) {
      const iconSvg = icons[Math.floor(idx / 4) % icons.length];
      cellsHtml.push(`<div class="cap-cell" aria-hidden="true">${iconSvg}</div>`);
    }
  });

  primary.innerHTML = cellsHtml.join('');

  // Duplicate group for seamless infinite marquee loop
  const existingClone = track.querySelector('[data-marquee-clone="true"]');
  if (existingClone) existingClone.remove();

  const clone = primary.cloneNode(true);
  clone.removeAttribute('id');
  clone.setAttribute('aria-hidden', 'true');
  clone.setAttribute('data-marquee-clone', 'true');
  track.appendChild(clone);
}

/* --------------------------------------------------------------------------
   1. Boxed Architectural Dossier Tabs (About | Experience | Skillset | Education | Achievements)
   -------------------------------------------------------------------------- */
function activateDossierTab(tabName) {
  const tabBtns = document.querySelectorAll('.dossier-tab-btn');
  const panels = document.querySelectorAll('.dossier-panel');

  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-dossier-tab') === tabName);
  });

  panels.forEach(panel => {
    panel.classList.toggle('active', panel.id === `dossier-${tabName}`);
  });
}

function initDossierTabs() {
  const tabBtns = document.querySelectorAll('.dossier-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-dossier-tab');
      if (target) activateDossierTab(target);
    });
  });

  // Allow navbar links ("About me", "Experience") to jump & switch tab
  const jumpLinks = document.querySelectorAll('[data-dossier-jump]');
  jumpLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetTab = link.getAttribute('data-dossier-jump');
      if (targetTab) activateDossierTab(targetTab);
    });
  });
}

/* --------------------------------------------------------------------------
   2. Navbar Scroll Highlighting
   -------------------------------------------------------------------------- */
function initNavHighlighting() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActive() {
    let current = 'home';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (current === 'dossier') {
        const activeTab = document.querySelector('.dossier-tab-btn.active')?.getAttribute('data-dossier-tab');
        const jumpTarget = link.getAttribute('data-dossier-jump');
        link.classList.toggle('active', Boolean(jumpTarget && jumpTarget === activeTab));
      } else {
        link.classList.toggle('active', href === `#${current}`);
      }
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  window.addEventListener('scroll', setActive);
  setActive();
}

/* --------------------------------------------------------------------------
   3. Interactive AI Playground (TracePilot + Modeva + Qwen2.5)
   -------------------------------------------------------------------------- */
function initPlayground() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panelMap = {
    tracepilot: document.getElementById('demoTracepilot'),
    modeva: document.getElementById('demoModeva'),
    rag: document.getElementById('demoRag')
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const tab = btn.getAttribute('data-tab');
      Object.entries(panelMap).forEach(([key, el]) => {
        if (el) el.style.display = key === tab ? 'grid' : 'none';
      });
    });
  });

  // Tab 1: TracePilot Multi-Agent SRE Triage & HITL
  const incidentSelect = document.getElementById('incidentSelect');
  const btnRunTriage = document.getElementById('btnRunTriage');
  const triageOutput = document.getElementById('triageOutput');
  const agentBadgesContainer = document.getElementById('tracepilotAgentsStatus');
  const hitlPanel = document.getElementById('hitlGuardPanel');
  const hitlStatusBadge = document.getElementById('hitlStatusBadge');
  const hitlActionDesc = document.getElementById('hitlActionDesc');
  const btnApproveHitl = document.getElementById('btnApproveHitl');
  const btnRejectHitl = document.getElementById('btnRejectHitl');

  let activeTriageReport = null;

  if (btnRunTriage && triageOutput) {
    btnRunTriage.addEventListener('click', () => {
      const scenarioKey = incidentSelect ? incidentSelect.value : 'db_pool_exhaustion';
      const badges = agentBadgesContainer ? agentBadgesContainer.querySelectorAll('.sim-badge') : [];

      if (hitlPanel) hitlPanel.style.display = 'none';
      badges.forEach(b => {
        b.classList.remove('done');
        b.classList.add('running');
      });

      triageOutput.textContent =
        `// [TriageCoordinator] Dispatching ParallelInvestigator (3 ADK sub-agents)...\n` +
        `// Running search_logs, get_latency_cpu_metrics, search_runbooks...`;

      setTimeout(() => {
        badges.forEach(b => {
          b.classList.remove('running');
          b.classList.add('done');
        });

        activeTriageReport = buildTracepilotReport(scenarioKey);
        triageOutput.textContent = JSON.stringify(activeTriageReport, null, 2);

        if (hitlPanel && hitlStatusBadge && hitlActionDesc) {
          const riskyProposal = activeTriageReport.recommended_remediations.find(r => r.requires_approval);
          if (riskyProposal) {
            hitlPanel.style.display = 'block';
            hitlStatusBadge.className = 'hitl-badge pending';
            hitlStatusBadge.textContent = 'PENDING_APPROVAL';
            hitlActionDesc.textContent =
              `Proposed: ${riskyProposal.action_type}(${riskyProposal.target_service}) — ${riskyProposal.rationale}`;
          }
        }
      }, 600);
    });
  }

  function handleHitlDecision(decision) {
    if (!activeTriageReport || !triageOutput) return;
    const riskyProposal = activeTriageReport.recommended_remediations.find(r => r.requires_approval);
    if (!riskyProposal) return;

    riskyProposal.status = decision;
    activeTriageReport.hitl_audit = {
      action_id: riskyProposal.action_id,
      decision: decision.toUpperCase(),
      reviewed_by: 'oncall-sre@parthml.in',
      reviewed_at: new Date().toISOString()
    };

    if (hitlStatusBadge) {
      hitlStatusBadge.className = `hitl-badge ${decision === 'approved' ? 'approved' : 'rejected'}`;
      hitlStatusBadge.textContent = decision.toUpperCase();
    }

    triageOutput.textContent = JSON.stringify(activeTriageReport, null, 2);
  }

  if (btnApproveHitl) btnApproveHitl.addEventListener('click', () => handleHitlDecision('approved'));
  if (btnRejectHitl) btnRejectHitl.addEventListener('click', () => handleHitlDecision('rejected'));

  // Tab 2: Modeva Multi-Cloud GPU Stack Planner
  const btnRunModeva = document.getElementById('btnRunModeva');
  const inputModevaPrompt = document.getElementById('inputModevaPrompt');
  const modevaOutput = document.getElementById('modevaOutput');

  if (btnRunModeva && modevaOutput) {
    btnRunModeva.addEventListener('click', () => {
      const prompt = (inputModevaPrompt ? inputModevaPrompt.value : '').trim();
      modevaOutput.textContent =
        `// [Modeva AI Orchestrator] Running recursive dependency planner...\n` +
        `// Querying MongoDB Atlas catalog across RunPod, Vast.ai, Novita AI, Hyperstack...`;

      setTimeout(() => {
        modevaOutput.textContent = JSON.stringify(buildModevaPlan(prompt), null, 2);
      }, 500);
    });
  }

  // Tab 3: Qwen2.5 JSON Extractor
  const btnRunJson = document.getElementById('btnRunJson');
  const inputUnstructured = document.getElementById('inputUnstructured');
  const jsonOutput = document.getElementById('jsonOutput');

  if (btnRunJson && jsonOutput) {
    btnRunJson.addEventListener('click', () => {
      const text = (inputUnstructured ? inputUnstructured.value : '').trim();
      jsonOutput.textContent =
        `// [Qwen2.5-0.5B-JSON-Extractor] Initializing model inference...\n` +
        `// Masking prompt tokens (-100)...`;

      setTimeout(() => {
        jsonOutput.textContent = JSON.stringify(parseTextToJSON(text), null, 2);
      }, 450);
    });
  }
}

function buildTracepilotReport(scenarioKey) {
  const scenarios = {
    db_pool_exhaustion: {
      incident_id: 'inc-2026-4091',
      summary: 'checkout-api returning HTTP 500 bursts due to exhausted PostgreSQL connection pool.',
      root_cause: 'Connection pool limit (max=25) saturated by long-running uncommitted checkout transactions after v2.4.1 release.',
      category: 'db_pool_exhaustion',
      confidence: 0.94,
      affected_services: ['checkout-api', 'orders-postgres'],
      citations: [
        {
          source_type: 'log',
          tool_name: 'search_logs',
          raw_excerpt: 'ERROR sqlalchemy.exc.TimeoutError: QueuePool limit of size 25 overflow 10 reached, connection timed out'
        },
        {
          source_type: 'metric',
          tool_name: 'get_latency_cpu_metrics',
          raw_excerpt: 'p99_latency_ms=4820 | active_db_connections=35/35 (100%)'
        },
        {
          source_type: 'runbook',
          tool_name: 'search_runbooks',
          raw_excerpt: 'runbooks/db_pool_exhaustion.md: Verify active pool saturation, then restart or rollback offending checkout-api release.'
        }
      ],
      recommended_remediations: [
        {
          action_id: 'act-diag-01',
          action_type: 'diagnostic',
          target_service: 'checkout-api',
          risk_level: 'safe',
          requires_approval: false,
          status: 'auto_executed',
          rationale: 'Verified active PostgreSQL connection saturation via check_service_health.'
        },
        {
          action_id: 'act-mut-02',
          action_type: 'restart_service',
          target_service: 'checkout-api',
          parameters: [{ key: 'grace_period_s', value: '15' }],
          risk_level: 'high',
          requires_approval: true,
          status: 'pending_approval',
          rationale: 'Recycle leaked DB pool connections safely under HITL operator approval.'
        }
      ]
    },
    oom_killed: {
      incident_id: 'inc-2026-4108',
      summary: 'worker-ingest pods restarting repeatedly with OOMKilled (Exit Code 137).',
      root_cause: 'Unbounded in-memory batch buffering during 5x document ingestion spike exceeded 2Gi container limit.',
      category: 'oom_killed',
      confidence: 0.96,
      affected_services: ['worker-ingest'],
      citations: [
        {
          source_type: 'health_check',
          tool_name: 'check_service_health',
          raw_excerpt: 'lastState.terminated.reason=OOMKilled exitCode=137 memory_usage=2048Mi/2048Mi'
        },
        {
          source_type: 'runbook',
          tool_name: 'search_runbooks',
          raw_excerpt: 'runbooks/oom_killed.md: Scale worker replicas or raise memory limit; avoid blind restarts without capacity increase.'
        }
      ],
      recommended_remediations: [
        {
          action_id: 'act-mut-03',
          action_type: 'scale_up',
          target_service: 'worker-ingest',
          parameters: [{ key: 'replicas', value: '4' }, { key: 'memory_limit', value: '4Gi' }],
          risk_level: 'high',
          requires_approval: true,
          status: 'pending_approval',
          rationale: 'Increase pod memory ceiling and horizontal replicas to absorb ingestion backlog.'
        }
      ]
    },
    jwt_expiry: {
      incident_id: 'inc-2026-4122',
      summary: 'auth-gateway rejecting valid user sessions with 401 Unauthorized after key rotation.',
      root_cause: 'Stale JWKS public key cache in auth-gateway failed to fetch rotated kid=clerk-2026-q4.',
      category: 'jwt_expiry',
      confidence: 0.92,
      affected_services: ['auth-gateway', 'api-proxy'],
      citations: [
        {
          source_type: 'log',
          tool_name: 'search_logs',
          raw_excerpt: 'WARN PyJWT: Unable to find a signing key that matches kid="clerk-2026-q4"'
        },
        {
          source_type: 'metric',
          tool_name: 'get_latency_cpu_metrics',
          raw_excerpt: 'http_401_rate=64.2% | jwks_cache_age_sec=86412'
        }
      ],
      recommended_remediations: [
        {
          action_id: 'act-mut-04',
          action_type: 'restart_service',
          target_service: 'auth-gateway',
          parameters: [{ key: 'flush_jwks_cache', value: 'true' }],
          risk_level: 'high',
          requires_approval: true,
          status: 'pending_approval',
          rationale: 'Rolling restart clears stale in-memory JWKS keys and forces fresh fetch.'
        }
      ]
    },
    upstream_502: {
      incident_id: 'inc-2026-4135',
      summary: 'edge-proxy serving 502 Bad Gateway due to upstream inference node timeout cascade.',
      root_cause: 'Upstream vLLM inference pod stalled on oversized context prompts without request timeout circuit-breaking.',
      category: 'upstream_502',
      confidence: 0.91,
      affected_services: ['edge-proxy', 'vllm-inference'],
      citations: [
        {
          source_type: 'log',
          tool_name: 'search_logs',
          raw_excerpt: 'ERROR upstream prematurely closed connection while reading response header from vllm-inference:8000'
        },
        {
          source_type: 'metric',
          tool_name: 'get_latency_cpu_metrics',
          raw_excerpt: 'upstream_502_count=418/min | gpu_kv_cache_usage=99.4%'
        }
      ],
      recommended_remediations: [
        {
          action_id: 'act-mut-05',
          action_type: 'scale_up',
          target_service: 'vllm-inference',
          parameters: [{ key: 'replicas', value: '3' }],
          risk_level: 'high',
          requires_approval: true,
          status: 'pending_approval',
          rationale: 'Add inference replica to relieve KV-cache saturation causing 502 drops.'
        }
      ]
    },
    bad_deploy: {
      incident_id: 'inc-2026-4150',
      summary: 'billing-svc throwing KeyError on webhook verification immediately after v2.8.4 deploy.',
      root_cause: 'Release v2.8.4 introduced required env var DODO_WEBHOOK_SECRET missing from production secret mount.',
      category: 'bad_deploy',
      confidence: 0.97,
      affected_services: ['billing-svc'],
      citations: [
        {
          source_type: 'log',
          tool_name: 'get_stack_trace',
          raw_excerpt: 'KeyError: "DODO_WEBHOOK_SECRET" at billing/webhooks.py:42 (release=v2.8.4)'
        },
        {
          source_type: 'runbook',
          tool_name: 'search_runbooks',
          raw_excerpt: 'runbooks/bad_deploy.md: Immediate rollback to last known good revision v2.8.3 when config regression confirmed.'
        }
      ],
      recommended_remediations: [
        {
          action_id: 'act-mut-06',
          action_type: 'rollback',
          target_service: 'billing-svc',
          parameters: [{ key: 'target_version', value: 'v2.8.3' }],
          risk_level: 'high',
          requires_approval: true,
          status: 'pending_approval',
          rationale: 'Revert broken v2.8.4 deployment to stable v2.8.3 while secret is provisioned.'
        }
      ]
    }
  };

  const chosen = JSON.parse(JSON.stringify(scenarios[scenarioKey] || scenarios.db_pool_exhaustion));
  chosen.telemetry = {
    duration_ms: 1420,
    total_tokens: 2840,
    estimated_cost_usd: 0.0021,
    tool_calls: ['search_logs', 'get_stack_trace', 'get_latency_cpu_metrics', 'check_service_health', 'search_runbooks']
  };
  return chosen;
}

function buildModevaPlan(prompt) {
  const lower = prompt.toLowerCase();
  const wants70b = lower.includes('70b') || lower.includes('a100') || lower.includes('h100');
  const wantsVolume = lower.includes('volume') || lower.includes('storage') || lower.includes('gb');

  const quotes = wants70b
    ? [
        { provider: 'Vast.ai', gpu: '2x A100 80GB SXM', region: 'US-East', hourly_usd: 2.38, stock: 'available' },
        { provider: 'RunPod', gpu: '2x A100 80GB PCIe', region: 'EU-RO-1', hourly_usd: 2.78, stock: 'available' },
        { provider: 'Hyperstack', gpu: '2x A100 80GB', region: 'CANADA-1', hourly_usd: 2.90, stock: 'available' },
        { provider: 'Novita AI', gpu: '2x A100 80GB', region: 'US-CA-2', hourly_usd: 2.96, stock: 'low_stock' }
      ]
    : [
        { provider: 'Vast.ai', gpu: '1x RTX 4090 24GB', region: 'DE-1', hourly_usd: 0.24, stock: 'available' },
        { provider: 'Novita AI', gpu: '1x RTX 4090 24GB', region: 'US-TX', hourly_usd: 0.31, stock: 'available' },
        { provider: 'RunPod', gpu: '1x RTX 4090 24GB', region: 'US-KS-2', hourly_usd: 0.34, stock: 'available' },
        { provider: 'Hyperstack', gpu: '1x L40S 48GB', region: 'NORWAY-1', hourly_usd: 0.75, stock: 'available' }
      ];

  const steps = [
    { step: 1, action: 'resolve_byok_vault', detail: 'Decrypt provider key via AES-256-GCM + AAD' },
    { step: 2, action: 'query_mongodb_catalog', detail: `Ranked ${quotes.length} hyperscalers from 3,300+ live GPU SKUs` }
  ];

  if (wantsVolume) {
    steps.push({ step: 3, action: 'provision_network_volume', detail: 'Attach 50GB persistent volume aligned to target datacenter' });
  }
  steps.push({
    step: steps.length + 1,
    action: 'deploy_or_route_serverless',
    detail: `Primary: ${quotes[0].provider} ($${quotes[0].hourly_usd}/hr) | Fallback: POST /v1/chat/completions`
  });

  return {
    orchestrator: 'Modeva Recursive Stack Planner (Groq + SSE)',
    clouds_aggregated: ['RunPod', 'Vast.ai', 'Novita AI', 'Hyperstack'],
    execution_plan: steps,
    best_offers: quotes,
    serverless_gateway_alt: {
      endpoint: '/v1/chat/completions',
      model: 'meta-llama/llama-3.3-70b-instruct',
      auth: 'SHA-256 Zero-Knowledge API Key (modeva_live_...)',
      dispatch_latency_ms: 14
    }
  };
}

function parseTextToJSON(text) {
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}/);

  return {
    model_name: 'qwen2.5-0.5b-json-extractor-p0',
    status: 'SUCCESS',
    extracted_entities: {
      name: text.toLowerCase().includes('parth') ? 'Parth Srivastava' : 'Extracted Entity',
      email: emailMatch ? emailMatch[0] : 'parthsrivastava6112004@gmail.com',
      phone: phoneMatch ? phoneMatch[0] : '+91 8887664156',
      specialization: ['Google ADK Agents', 'Multi-Cloud GPU Orchestration', 'vLLM Deployment'],
      confidence: 0.996
    },
    token_masking_applied: true
  };
}

/* --------------------------------------------------------------------------
   4. Theme Toggle & Persistence
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!toggleBtn) return;
  const icon = toggleBtn.querySelector('i');

  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (icon) icon.className = 'fa-solid fa-sun';
  } else {
    document.body.classList.remove('dark-mode');
    if (icon) icon.className = 'fa-regular fa-moon';
  }

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');

    if (icon) {
      icon.className = isDark ? 'fa-solid fa-sun' : 'fa-regular fa-moon';
    }

    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}
