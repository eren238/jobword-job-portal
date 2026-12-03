/**
 * RemotelyAligned - Enterprise Job Portal Data Store
 * Real Persistent Database Layer backed by localStorage (Jobs, Companies, Applications, Profiles, Inquiries)
 */

const DEFAULT_COMPANIES = [
  {
    id: "comp-ra",
    name: "RemotelyAligned",
    logoText: "RA",
    logoBg: "#1e3a8a",
    sector: "Global Remote Talent & Cloud Infrastructure",
    sectorKey: "tech",
    description: "Enterprise career network and distributed systems engineering group connecting Fortune 500 leaders with vetted global architects.",
    location: "La Crosse, WI (Global Remote)",
    size: "500 - 1,000 Employees",
    founded: "2021",
    website: "https://remotelyaligned.com",
    tier: "SOC2 Tier-1"
  },
  {
    id: "comp-ag",
    name: "Apex Global Technologies",
    logoText: "AG",
    logoBg: "#0f1c3f",
    sector: "Enterprise Cloud & DevSecOps",
    sectorKey: "tech",
    description: "Leading architecture partner for Fortune 50 cloud transformations, Kubernetes modernization, and zero trust deployments.",
    location: "New York, NY",
    size: "2,500 - 5,000 Employees",
    founded: "2008",
    website: "https://apexglobal.tech",
    tier: "SOC2 Tier-1"
  },
  {
    id: "comp-vt",
    name: "Vanguard Trust Partners",
    logoText: "VT",
    logoBg: "#1e3a8a",
    sector: "Private Banking & Cyber Governance",
    sectorKey: "security",
    description: "Managing over $45B in specialized private capital, sovereign advisory, and enterprise regulatory compliance.",
    location: "Washington, DC",
    size: "1,200 - 2,500 Employees",
    founded: "1999",
    website: "https://vanguardtrust.example.com",
    tier: "SOC2 Tier-1"
  },
  {
    id: "comp-cn",
    name: "Cognitive Nexus Labs",
    logoText: "CN",
    logoBg: "#172554",
    sector: "Artificial Intelligence & MLOps",
    sectorKey: "ai",
    description: "Research and development collective deploying enterprise multimodal reasoning models and low-latency inference pipelines.",
    location: "San Francisco, CA",
    size: "400 - 800 Employees",
    founded: "2020",
    website: "https://cognitivenexus.ai",
    tier: "Verified High Growth"
  },
  {
    id: "comp-sm",
    name: "Sterling & Mercer Holdings",
    logoText: "SM",
    logoBg: "#0a1128",
    sector: "Corporate Strategy & M&A",
    sectorKey: "finance",
    description: "Institutional advisory firm steering complex cross-border mergers, corporate carve-outs, and strategic capital allocation.",
    location: "Chicago, IL",
    size: "1,000 - 2,000 Employees",
    founded: "2003",
    website: "https://sterlingmercer.example.com",
    tier: "Institutional"
  },
  {
    id: "comp-bc",
    name: "Blackwood Capital Markets",
    logoText: "BC",
    logoBg: "#1b3574",
    sector: "Quantitative Finance & Trading",
    sectorKey: "finance",
    description: "Algorithmic market-making and quantitative asset management firm operating across global equities and derivatives.",
    location: "Boston, MA",
    size: "800 - 1,500 Employees",
    founded: "2011",
    website: "https://blackwoodcapital.example.com",
    tier: "Institutional"
  },
  {
    id: "comp-ks",
    name: "Kromatech Solutions",
    logoText: "KS",
    logoBg: "#0f172a",
    sector: "Enterprise SaaS & Product Design",
    sectorKey: "tech",
    description: "B2B SaaS platform builder delivering real-time operational telemetry and executive workflow tools for global logistics.",
    location: "Austin, TX",
    size: "600 - 1,200 Employees",
    founded: "2016",
    website: "https://kromatech.example.com",
    tier: "Verified Enterprise"
  },
  {
    id: "comp-in",
    name: "Ironclad Networks",
    logoText: "IN",
    logoBg: "#1e293b",
    sector: "Telecom Infrastructure & SRE",
    sectorKey: "security",
    description: "Mission-critical edge routing, resilient backbone networking, and five-nines telecom reliability engineering.",
    location: "Seattle, WA",
    size: "1,500 - 3,000 Employees",
    founded: "2012",
    website: "https://ironcladnetworks.example.com",
    tier: "SOC2 Tier-1"
  },
  {
    id: "comp-ml",
    name: "Meridian Global Logistics",
    logoText: "ML",
    logoBg: "#0f1c3f",
    sector: "Supply Chain & Global Operations",
    sectorKey: "operations",
    description: "Automated freight orchestration, customs compliance, and multi-continent cold-chain distribution intelligence.",
    location: "Dallas, TX",
    size: "4,000 - 8,000 Employees",
    founded: "2006",
    website: "https://meridianlogistics.example.com",
    tier: "Verified Enterprise"
  }
];

const DEFAULT_JOBS = [
  {
    id: "job-100",
    title: "Global Principal Remote Solutions Architect",
    company: "RemotelyAligned",
    logoText: "RA",
    logoBg: "#1e3a8a",
    category: "engineering",
    categoryName: "Software & Cloud",
    type: "Remote",
    classification: "Full-Time Direct Hire (Remote)",
    badgeType: "remote",
    isUrgent: true,
    status: "Active",
    location: "Global Remote (Work from Anywhere)",
    workplacePolicy: "100% Global Asynchronous Remote",
    clearance: "SOC2 Type II Vetted",
    salaryMin: 185000,
    salaryMax: 220000,
    salaryDisplay: "$185k - $220k / year",
    experience: "8+ Years",
    postedDate: "Just now",
    overview: "RemotelyAligned is seeking a Global Principal Solutions Architect to design distributed cloud engineering architectures, lead worldwide talent integration, and set enterprise standards for asynchronous collaboration.",
    responsibilities: [
      "Design and deploy resilient, distributed systems across multi-region cloud infrastructures.",
      "Partner with multinational engineering teams to optimize remote development workflows and developer experience.",
      "Establish automated continuous deployment practices, zero-trust perimeter security, and global observability.",
      "Mentor distributed senior architects and contribute to RemotelyAligned open-source engineering initiatives."
    ],
    requirements: [
      "8+ years of high-scale cloud engineering experience with AWS, GCP, or Azure.",
      "Proven success leading autonomous engineering teams across multiple time zones.",
      "Deep expertise in Kubernetes, distributed caching, IaC (Terraform), and microservice governance.",
      "Exceptional asynchronous communication and documentation skills."
    ],
    benefits: [
      "100% remote flexibility with home office & technology stipend ($3,500/yr)",
      "Comprehensive global healthcare and wellness coverage",
      "Competitive equity package and annual performance profit sharing",
      "Unlimited paid time off with mandatory minimum leave policies"
    ]
  },
  {
    id: "job-101",
    title: "Senior Cloud Infrastructure Architect",
    company: "Apex Global Technologies",
    logoText: "AG",
    logoBg: "#0f1c3f",
    category: "engineering",
    categoryName: "Software & Cloud",
    type: "Full Time",
    classification: "Full-Time Direct Hire",
    badgeType: "fulltime",
    isUrgent: true,
    status: "Active",
    location: "New York, NY (Hybrid)",
    workplacePolicy: "Hybrid (2 Days Onsite)",
    clearance: "Public Trust / SOC2 Vetted",
    salaryMin: 165000,
    salaryMax: 195000,
    salaryDisplay: "$165k - $195k / year",
    experience: "7+ Years",
    postedDate: "2 hours ago",
    overview: "Apex Global is looking for a Senior Cloud Infrastructure Architect to spearhead enterprise multi-cloud migrations, Kubernetes cluster design, and infrastructure automation for Tier-1 financial institutions.",
    responsibilities: [
      "Architect and implement fault-tolerant, scalable multi-region AWS and Azure cloud platforms.",
      "Lead automated Infrastructure as Code (IaC) deployment pipelines using Terraform and Ansible.",
      "Partner with cybersecurity teams to enforce SOC2, ISO27001, and Zero Trust security controls.",
      "Optimize enterprise compute, storage, and networking expenditures across large-scale clusters."
    ],
    requirements: [
      "Bachelor's or Master's degree in Computer Science, Engineering, or equivalent practical experience.",
      "7+ years architecting enterprise distributed cloud architectures on AWS or GCP.",
      "Deep expertise with Kubernetes orchestration, Service Meshes (Istio), and Docker container security.",
      "Demonstrated experience with high-throughput microservices and CI/CD automation."
    ],
    benefits: [
      "Comprehensive Executive Health, Dental & Vision coverage (100% employer paid)",
      "401(k) retirement plan with 6% immediate employer matching",
      "Annual $5,000 executive professional development stipend",
      "Flexible hybrid schedule with annual corporate summit in Zurich"
    ]
  },
  {
    id: "job-102",
    title: "Lead Cybersecurity Risk & Compliance Officer",
    company: "Vanguard Trust Partners",
    logoText: "VT",
    logoBg: "#1e3a8a",
    category: "security",
    categoryName: "Cybersecurity",
    type: "Full Time",
    classification: "Full-Time Executive Appointment",
    badgeType: "fulltime",
    isUrgent: false,
    status: "Active",
    location: "Washington, DC (On-site)",
    workplacePolicy: "On-site Executive HQ",
    clearance: "TS/SCI or Financial Regulatory Vetted",
    salaryMin: 150000,
    salaryMax: 180000,
    salaryDisplay: "$150k - $180k / year",
    experience: "6+ Years",
    postedDate: "5 hours ago",
    overview: "Vanguard Trust Partners seeks a seasoned Information Security & Compliance Officer to govern risk assessments, regulatory adherence, and enterprise incident readiness across our private wealth management division.",
    responsibilities: [
      "Conduct rigorous threat modeling, vulnerability audits, and penetration tests across internal systems.",
      "Maintain organizational compliance with NIST SP 800-53, GDPR, and Federal Reserve cyber guidelines.",
      "Lead incident response drills, business continuity protocols, and executive briefings.",
      "Audit third-party vendor integrations and API exchange gateways."
    ],
    requirements: [
      "CISSP, CISM, or CRISC professional certifications required.",
      "Minimum 6 years leading cyber governance in banking, fintech, or defense sectors.",
      "Strong understanding of SIEM platforms (Splunk, Sentinel) and network perimeter security.",
      "Superior communication skills with executive board presentation experience."
    ],
    benefits: [
      "Performance-based annual cash bonus (15-25%)",
      "Executive wellness allowance and private gym access",
      "Generous 25 days paid vacation plus federal bank holidays",
      "Full relocation assistance package"
    ]
  },
  {
    id: "job-103",
    title: "Principal Machine Learning Engineer",
    company: "Cognitive Nexus Labs",
    logoText: "CN",
    logoBg: "#172554",
    category: "data-ai",
    categoryName: "AI & Data Science",
    type: "Remote",
    classification: "Full-Time Direct Hire (Remote)",
    badgeType: "remote",
    isUrgent: true,
    status: "Active",
    location: "San Francisco, CA (Remote)",
    workplacePolicy: "Remote-First (Quarterly Labs Sync)",
    clearance: "Standard Corporate NDA",
    salaryMin: 180000,
    salaryMax: 230000,
    salaryDisplay: "$180k - $230k / year",
    experience: "5+ Years",
    postedDate: "1 day ago",
    overview: "Cognitive Nexus Labs is engineering next-generation foundation models for predictive enterprise analytics. We are seeking a Principal ML Engineer to oversee distributed training pipelines and low-latency inference.",
    responsibilities: [
      "Design, benchmark, and deploy large-scale LLMs and multimodal vision architectures.",
      "Optimize inference throughput via quantization, TensorRT, and distributed GPU clusters.",
      "Establish reproducible ML operations (MLOps) workflows using Kubeflow, MLflow, and Ray.",
      "Collaborate with PhD research scientists to translate breakthroughs into production code."
    ],
    requirements: [
      "Advanced degree in Computer Science, Applied Mathematics, or Machine Learning.",
      "Proven production track record with PyTorch, CUDA kernel optimizations, and Triton inference server.",
      "Demonstrated work training models on 100+ GPU clusters.",
      "Strong publication or open-source GitHub portfolio."
    ],
    benefits: [
      "Top-tier equity compensation grant in high-growth venture",
      "Home office setup grant ($4,000 allowance)",
      "Uncapped PTO policy with mandatory minimums",
      "Full medical, dental, and vision insurance"
    ]
  },
  {
    id: "job-104",
    title: "Vice President of Corporate Strategy",
    company: "Sterling & Mercer Holdings",
    logoText: "SM",
    logoBg: "#0a1128",
    category: "executive",
    categoryName: "Executive & Strategy",
    type: "Full Time",
    classification: "VP / Managing Director Track",
    badgeType: "fulltime",
    isUrgent: false,
    status: "Active",
    location: "Chicago, IL (On-site)",
    workplacePolicy: "Executive HQ Presence",
    clearance: "FINRA / Executive Background Vetted",
    salaryMin: 220000,
    salaryMax: 275000,
    salaryDisplay: "$220k - $275k / year",
    experience: "10+ Years",
    postedDate: "2 days ago",
    overview: "Sterling & Mercer Holdings seeks an accomplished VP of Corporate Strategy to orchestrate global M&A valuations, strategic capital allocation, and market positioning across diversified financial assets.",
    responsibilities: [
      "Lead cross-functional teams executing comprehensive buy-side and sell-side diligence.",
      "Direct quantitative financial modeling, discounted cash flow (DCF), and synergistic integration models.",
      "Advise the Chief Executive Officer and Board of Directors on strategic market expansion vectors.",
      "Oversee post-merger integration milestones and operating performance metrics."
    ],
    requirements: [
      "MBA from a top-tier business program or equivalent credential.",
      "10+ years in top-tier management consulting, private equity, or investment banking.",
      "Demonstrated leadership closing multi-hundred million dollar transactions.",
      "Impeccable executive presence and negotiation abilities."
    ],
    benefits: [
      "Carried interest & executive partner equity pool participation",
      "First-class international travel allowances",
      "Comprehensive executive health and concierge medical care",
      "Country club and boardroom club membership fees sponsored"
    ]
  },
  {
    id: "job-105",
    title: "Senior Quantitative Financial Analyst",
    company: "Blackwood Capital Markets",
    logoText: "BC",
    logoBg: "#1b3574",
    category: "finance",
    categoryName: "Finance & Banking",
    type: "Full Time",
    classification: "Full-Time Institutional Desk",
    badgeType: "fulltime",
    isUrgent: false,
    status: "Active",
    location: "Boston, MA (Hybrid)",
    workplacePolicy: "Hybrid (3 Days Trading Floor)",
    clearance: "Series 7 / CFA Preferred",
    salaryMin: 140000,
    salaryMax: 175000,
    salaryDisplay: "$140k - $175k / year",
    experience: "4+ Years",
    postedDate: "3 days ago",
    overview: "Blackwood Capital Markets is hiring a Quantitative Analyst to construct algorithmic pricing matrices, derivatives risk mitigation strategies, and high-frequency statistical models.",
    responsibilities: [
      "Formulate, backtest, and deploy statistical arbitrage strategies across global FX and equities.",
      "Construct robust mathematical models in Python and C++ for automated risk parameter monitoring.",
      "Interface directly with senior traders and portfolio managers on execution efficiency.",
      "Analyze petabyte-scale historical market tick datasets."
    ],
    requirements: [
      "Degree in Quantitative Finance, Mathematics, Physics, or Computer Science.",
      "Fluency in Python (NumPy, SciPy, Pandas), C++, and time-series database engines (kdb+/q).",
      "Deep understanding of stochastic calculus, Monte Carlo simulations, and options pricing.",
      "CFA or FRM designation considered a strong plus."
    ],
    benefits: [
      "High-percentage quantitative trading performance bonus pool",
      "Daily gourmet catered lunch and executive espresso bar",
      "Subsidized downtown luxury parking or transit pass",
      "Comprehensive medical, life, and disability coverage"
    ]
  },
  {
    id: "job-106",
    title: "Senior Product Design Director (Enterprise)",
    company: "Kromatech Solutions",
    logoText: "KS",
    logoBg: "#0f172a",
    category: "product",
    categoryName: "Product & Design",
    type: "Remote",
    classification: "Full-Time Leadership (Remote)",
    badgeType: "remote",
    isUrgent: false,
    status: "Active",
    location: "Austin, TX (Remote)",
    workplacePolicy: "100% Remote (US Timezones)",
    clearance: "Standard Corporate Vetting",
    salaryMin: 145000,
    salaryMax: 175000,
    salaryDisplay: "$145k - $175k / year",
    experience: "7+ Years",
    postedDate: "4 days ago",
    overview: "Kromatech Solutions is seeking a Director of Product Design to direct our B2B SaaS platform design system, complex data visualization dashboards, and enterprise workflow experiences.",
    responsibilities: [
      "Lead and mentor a multidisciplinary team of product designers, researchers, and design technologists.",
      "Govern our enterprise design system (tokens, components, atomic patterns) across web and mobile.",
      "Translate complex multi-tenant workflows into clean, high-conversion enterprise interfaces.",
      "Conduct in-depth user research sessions with Fortune 500 operations directors."
    ],
    requirements: [
      "Portfolio showcasing exceptional enterprise SaaS or fintech product design work.",
      "7+ years experience leading UX/UI strategy for complex data-dense products.",
      "Mastery of Figma, advanced prototyping, and modern design-to-engineering handoffs.",
      "Deep passion for crisp typography, precision layouts, and accessible UI standards (WCAG 2.1 AA)."
    ],
    benefits: [
      "Flexible remote schedule with quarterly creative retreats",
      "Generous hardware allowance (Apple Studio Display, MacBook Pro M-series)",
      "Wellness stipend and mental health support services",
      "Full 401(k) matching up to 5%"
    ]
  },
  {
    id: "job-107",
    title: "DevOps & SRE Systems Specialist",
    company: "Ironclad Networks",
    logoText: "IN",
    logoBg: "#1e293b",
    category: "engineering",
    categoryName: "Software & Cloud",
    type: "Contract",
    classification: "12-Month Retainer / Contract",
    badgeType: "contract",
    isUrgent: true,
    status: "Active",
    location: "Seattle, WA (Hybrid)",
    workplacePolicy: "Hybrid (Flexible Schedule)",
    clearance: "SOC2 Infrastructure Access",
    salaryMin: 130000,
    salaryMax: 160000,
    salaryDisplay: "$85 - $110 / hour ($150k eq.)",
    experience: "5+ Years",
    postedDate: "5 days ago",
    overview: "Ironclad Networks is contracting a Site Reliability Specialist to fortify core telecom routing infrastructure, automate chaos engineering tests, and ensure 99.999% platform availability.",
    responsibilities: [
      "Build proactive observability telemetry pipelines using Prometheus, Grafana, and OpenTelemetry.",
      "Automate failover tests and disaster recovery simulations across hybrid bare-metal and AWS clouds.",
      "Refactor legacy deployment scripts into unified GitLab CI/CD pipelines.",
      "Participate in high-tier on-call rotation with rapid resolution SLAs."
    ],
    requirements: [
      "Extensive Linux systems administration and kernel tuning expertise.",
      "Solid automation scripting proficiency in Go, Python, and Bash.",
      "Hands-on experience managing production Kubernetes at scale.",
      "12-month contract with high probability of full-time conversion."
    ],
    benefits: [
      "Competitive hourly contractor rate with weekly direct deposits",
      "Flexible schedule with remote options",
      "Opportunity for long-term equity grant on conversion",
      "State-of-the-art developer workstation"
    ]
  },
  {
    id: "job-108",
    title: "Director of Enterprise Sales & Partnerships",
    company: "Apex Global Technologies",
    logoText: "AG",
    logoBg: "#132450",
    category: "executive",
    categoryName: "Executive & Strategy",
    type: "Full Time",
    classification: "Full-Time Direct Hire",
    badgeType: "fulltime",
    isUrgent: false,
    status: "Active",
    location: "Atlanta, GA (Hybrid)",
    workplacePolicy: "Hybrid (Travel 30%)",
    clearance: "Enterprise NDA",
    salaryMin: 160000,
    salaryMax: 210000,
    salaryDisplay: "$160k - $210k + Commission",
    experience: "8+ Years",
    postedDate: "6 days ago",
    overview: "Apex Global Technologies is recruiting an Enterprise Sales Director to spearhead multi-million dollar software license negotiations with Global 2000 industrial manufacturers.",
    responsibilities: [
      "Manage end-to-end sales lifecycles for deals ranging from $250k to $2M+ ARR.",
      "Cultivate executive relationships with CIOs, CTOs, and Procurement chiefs.",
      "Lead a team of 4 Senior Account Executives and Sales Engineers.",
      "Accurately forecast pipeline revenue and collaborate with Product leaders on market demands."
    ],
    requirements: [
      "Track record of consistently exceeding enterprise sales quotas ($5M+ annual quota).",
      "8+ years B2B enterprise software or cybersecurity sales experience.",
      "Exceptional contract negotiation and complex stakeholder alignment capabilities.",
      "Willingness to travel up to 30% for high-stakes on-site client presentations."
    ],
    benefits: [
      "Uncapped sales commission structure with accelerating tiers",
      "Annual President's Club luxury trip for top performers",
      "Comprehensive medical, dental, life, and vision benefits",
      "Company stock option package"
    ]
  },
  {
    id: "job-109",
    title: "Senior Corporate & Privacy Counsel",
    company: "Vanguard Trust Partners",
    logoText: "VT",
    logoBg: "#1e3a8a",
    category: "legal",
    categoryName: "Legal & Compliance",
    type: "Full Time",
    classification: "Full-Time In-House Counsel",
    badgeType: "fulltime",
    isUrgent: false,
    status: "Active",
    location: "New York, NY (Hybrid)",
    workplacePolicy: "Hybrid (3 Days Onsite)",
    clearance: "NY State Bar Active Standing",
    salaryMin: 190000,
    salaryMax: 235000,
    salaryDisplay: "$190k - $235k / year",
    experience: "7+ Years",
    postedDate: "6 days ago",
    overview: "Vanguard Trust Partners is appointing a Senior Corporate & Data Privacy Counsel to advise executive leadership on SEC filings, cross-border GDPR/CCPA privacy compliance, and strategic enterprise agreements.",
    responsibilities: [
      "Draft, review, and negotiate high-value master service agreements and institutional fund documents.",
      "Oversee global privacy compliance programs covering GDPR, CCPA, and US financial regulations.",
      "Advise Board Committees on fiduciary obligations, governance standards, and M&A disclosures.",
      "Manage outside litigation and regulatory counsel relationships."
    ],
    requirements: [
      "Juris Doctor (JD) from an accredited law school and active Bar admission.",
      "7+ years of AmLaw 100 or financial services in-house corporate legal experience.",
      "CIPP/US or CIPP/E certification strongly preferred.",
      "Demonstrated command of fintech, securities law, and SaaS enterprise contracting."
    ],
    benefits: [
      "Annual performance and partner-tier bonus eligibility",
      "Bar dues, CLE courses, and licensing covered 100%",
      "Comprehensive executive medical & family concierge benefits",
      "Generous 401(k) profit-sharing contribution"
    ]
  },
  {
    id: "job-110",
    title: "VP of Global Supply Chain Operations",
    company: "Meridian Global Logistics",
    logoText: "ML",
    logoBg: "#0f1c3f",
    category: "operations",
    categoryName: "Operations & Logistics",
    type: "Full Time",
    classification: "Full-Time Executive Leadership",
    badgeType: "fulltime",
    isUrgent: true,
    status: "Active",
    location: "Dallas, TX (Hybrid)",
    workplacePolicy: "Hybrid (Multi-Hub Oversight)",
    clearance: "ISO 28000 Supply Chain Vetted",
    salaryMin: 175000,
    salaryMax: 225000,
    salaryDisplay: "$175k - $225k / year",
    experience: "10+ Years",
    postedDate: "1 week ago",
    overview: "Meridian Global Logistics seeks a visionary VP of Global Supply Chain Operations to scale our automated North American and European fulfillment corridors and reduce transit SLA variance.",
    responsibilities: [
      "Direct regional directors across 14 automated distribution and port-side logistics hubs.",
      "Deploy predictive demand-sensing telemetry to eliminate inventory bottlenecks.",
      "Renegotiate multi-modal ocean, air, and cold-chain carrier partnerships.",
      "Lead cross-functional cost-reduction and warehouse robotics modernization initiatives."
    ],
    requirements: [
      "Bachelor's or Master's degree in Supply Chain Management, Industrial Engineering, or MBA.",
      "10+ years leading multi-site logistics or global manufacturing operations.",
      "Proven mastery of ERP platforms (SAP S/4HANA, Oracle SCM) and Lean Six Sigma Black Belt.",
      "Track record managing $200M+ annual freight budgets."
    ],
    benefits: [
      "Executive relocation assistance & sign-on bonus",
      "Annual operational KPI performance bonus up to 30%",
      "Full executive health coverage and vehicle allowance",
      "Equity RSU vesting schedule"
    ]
  },
  {
    id: "job-111",
    title: "Staff AI Alignment & Safety Researcher",
    company: "Cognitive Nexus Labs",
    logoText: "CN",
    logoBg: "#172554",
    category: "data-ai",
    categoryName: "AI & Data Science",
    type: "Remote",
    classification: "Full-Time Research Staff (Remote)",
    badgeType: "remote",
    isUrgent: false,
    status: "Active",
    location: "Seattle, WA (Remote)",
    workplacePolicy: "100% Remote or SF Lab Optional",
    clearance: "Research Security Vetted",
    salaryMin: 200000,
    salaryMax: 260000,
    salaryDisplay: "$200k - $260k / year",
    experience: "6+ Years",
    postedDate: "1 week ago",
    overview: "Join Cognitive Nexus Labs' Frontier Safety Group to design mechanistic interpretability suites, red-teaming harnesses, and Constitutional RLHF safeguards for enterprise reasoning systems.",
    responsibilities: [
      "Develop automated adversarial evaluation benchmarks for enterprise deployment safety.",
      "Research sparse autoencoder interpretability and representation steering in transformer models.",
      "Author internal model cards, deployment risk evaluations, and peer-reviewed publications.",
      "Collaborate directly with safety engineering teams to integrate real-time guardrails."
    ],
    requirements: [
      "PhD in Machine Learning, AI Safety, or equivalent research publication history (NeurIPS/ICML/ICLR).",
      "Strong PyTorch/JAX empirical experimentation velocity.",
      "Deep understanding of RLHF, DPO, and scalable oversight methodologies."
    ],
    benefits: [
      "Industry-leading equity & research publication bonuses",
      "Unlimited compute budget allocation for safety benchmarks",
      "Full family medical, dental, vision & fertility benefits"
    ]
  },
  {
    id: "job-112",
    title: "Zero-Trust Cloud Security Engineer",
    company: "Ironclad Networks",
    logoText: "IN",
    logoBg: "#1e293b",
    category: "security",
    categoryName: "Cybersecurity",
    type: "Remote",
    classification: "Full-Time Direct Hire (Remote)",
    badgeType: "remote",
    isUrgent: true,
    status: "Active",
    location: "Austin, TX (Remote)",
    workplacePolicy: "100% Remote (Global)",
    clearance: "SOC2 / FedRAMP Clearance Eligible",
    salaryMin: 155000,
    salaryMax: 185000,
    salaryDisplay: "$155k - $185k / year",
    experience: "5+ Years",
    postedDate: "1 week ago",
    overview: "Ironclad Networks is hiring a Zero-Trust Cloud Security Engineer to harden multi-cloud Kubernetes workloads, implement workload identity federation, and eliminate lateral attack surfaces.",
    responsibilities: [
      "Architect mTLS service meshes, SPIFFE/SPIRE identity frameworks, and hardware-backed secrets rotation.",
      "Automate cloud security posture management (CSPM) policy enforcement via Open Policy Agent.",
      "Lead purple-team detection engineering exercises with SRE responders."
    ],
    requirements: [
      "5+ years in cloud security engineering across AWS, GCP, and Kubernetes.",
      "Fluency in Go or Python security tooling and Terraform policy-as-code.",
      "OSCP, AWS Security Specialty, or CKS certification preferred."
    ],
    benefits: [
      "100% remote freedom with quarterly engineering summits",
      "$3,000 annual training & conference allowance",
      "Premium PPO healthcare and 401(k) match"
    ]
  },
  {
    id: "job-113",
    title: "Institutional Fixed Income Portfolio Manager",
    company: "Blackwood Capital Markets",
    logoText: "BC",
    logoBg: "#1b3574",
    category: "finance",
    categoryName: "Finance & Banking",
    type: "Full Time",
    classification: "Full-Time Asset Management",
    badgeType: "fulltime",
    isUrgent: false,
    status: "Active",
    location: "New York, NY (On-site)",
    workplacePolicy: "On-site Manhattan Desk",
    clearance: "CFA Charterholder Required",
    salaryMin: 210000,
    salaryMax: 290000,
    salaryDisplay: "$210k - $290k + AUM Bonus",
    experience: "9+ Years",
    postedDate: "2 weeks ago",
    overview: "Blackwood Capital Markets seeks an experienced Portfolio Manager to oversee $2.4B in institutional sovereign and investment-grade corporate credit mandates.",
    responsibilities: [
      "Formulate macro duration positioning, yield-curve strategies, and credit spread allocations.",
      "Direct credit research analysts covering global industrials and financials.",
      "Present quarterly performance attribution to pension and endowment investment boards."
    ],
    requirements: [
      "CFA designation mandatory; MBA or Master's in Finance preferred.",
      "9+ years managing institutional fixed-income or credit portfolios.",
      "Deep command of Bloomberg PORT, Aladdin, and fixed-income attribution models."
    ],
    benefits: [
      "Direct AUM & alpha-generation performance bonus",
      "Executive medical, deferred compensation, and partner tracks",
      "25 days paid annual leave"
    ]
  },
  {
    id: "job-114",
    title: "Principal Technical Product Manager (Data Platform)",
    company: "Kromatech Solutions",
    logoText: "KS",
    logoBg: "#0f172a",
    category: "product",
    categoryName: "Product & Design",
    type: "Remote",
    classification: "Full-Time Product Leadership",
    badgeType: "remote",
    isUrgent: false,
    status: "Active",
    location: "Denver, CO (Remote)",
    workplacePolicy: "100% Remote (North America)",
    clearance: "Standard Corporate Vetting",
    salaryMin: 165000,
    salaryMax: 195000,
    salaryDisplay: "$165k - $195k / year",
    experience: "6+ Years",
    postedDate: "2 weeks ago",
    overview: "Lead product strategy for Kromatech's petabyte-scale real-time telemetry warehouse and self-serve enterprise BI query engine.",
    responsibilities: [
      "Own the multi-year product roadmap for streaming ingestion, SQL query APIs, and enterprise governance.",
      "Partner with engineering VPs and enterprise customers to prioritize high-ROI capabilities.",
      "Define clear telemetry metrics, pricing tiers, and enterprise adoption KPIs."
    ],
    requirements: [
      "6+ years technical product management in B2B data, cloud, or developer infrastructure.",
      "Strong fluency with Snowflake, Kafka, dbt, and enterprise RBAC architectures.",
      "Proven track record scaling enterprise SaaS products past $50M ARR."
    ],
    benefits: [
      "Competitive equity + remote workstation budget",
      "Annual wellness & continuous education stipends",
      "Full medical, dental & 401(k) matching"
    ]
  },
  {
    id: "job-115",
    title: "Global Regulatory Compliance & Audit Lead",
    company: "Sterling & Mercer Holdings",
    logoText: "SM",
    logoBg: "#0a1128",
    category: "legal",
    categoryName: "Legal & Compliance",
    type: "Contract",
    classification: "6-Month Advisory Retainer",
    badgeType: "contract",
    isUrgent: false,
    status: "Active",
    location: "Chicago, IL (Hybrid)",
    workplacePolicy: "Hybrid Advisory (2 Days Onsite)",
    clearance: "CPA / CAMS Certified",
    salaryMin: 145000,
    salaryMax: 175000,
    salaryDisplay: "$95 - $125 / hour",
    experience: "8+ Years",
    postedDate: "2 weeks ago",
    overview: "Sterling & Mercer requires a senior Regulatory Compliance & Audit Lead to conduct pre-acquisition AML/KYC diligence and Sarbanes-Oxley readiness audits for portfolio companies.",
    responsibilities: [
      "Audit internal financial controls, SOX 404 documentation, and AML screening systems.",
      "Deliver board-ready remediation blueprints for newly acquired European and US subsidiaries.",
      "Coordinate cross-border regulatory filings with external Big Four audit teams."
    ],
    requirements: [
      "CPA, CIA, or CAMS certification required.",
      "8+ years in financial regulatory compliance, Big Four risk advisory, or private equity audit.",
      "Deep familiarity with SOX, FinCEN, and EU regulatory directives."
    ],
    benefits: [
      "Premium executive retainer hourly compensation",
      "Hybrid flexibility and travel expense reimbursement",
      "Renewable multi-year engagement track"
    ]
  }
];

const DEFAULT_APPLICATIONS = [
  {
    id: "app-1001",
    jobId: "job-100",
    jobTitle: "Global Principal Remote Solutions Architect",
    company: "RemotelyAligned",
    candidateName: "Alexander Vance",
    candidateEmail: "alexander.vance@executive.io",
    phone: "+1 (312) 555-0194",
    linkedin: "https://linkedin.com/in/alexandervance",
    resumeName: "Alexander_Vance_Executive_Resume.pdf",
    idType: "Driver's License",
    idNumber: "DL-IL-8842-901",
    idFileName: "Vance_Drivers_License.pdf",
    notes: "10+ years designing distributed AWS/GCP architectures with SOC2 governance.",
    appliedDate: "Nov 26, 2026",
    status: "Interview Scheduled",
    statusClass: "badge-remote",
    interviewDetails: "Panel technical architecture review scheduled via Zoom on Dec 8, 2026 at 2:00 PM EST."
  },
  {
    id: "app-1002",
    jobId: "job-101",
    jobTitle: "Senior Cloud Infrastructure Architect",
    company: "Apex Global Technologies",
    candidateName: "Alexander Vance",
    candidateEmail: "alexander.vance@executive.io",
    phone: "+1 (312) 555-0194",
    linkedin: "https://linkedin.com/in/alexandervance",
    resumeName: "Alexander_Vance_Executive_Resume.pdf",
    idType: "Driver's License",
    idNumber: "DL-IL-8842-901",
    idFileName: "Vance_Drivers_License.pdf",
    notes: "Led multi-region Kubernetes migration for Tier-1 institutional client.",
    appliedDate: "Nov 22, 2026",
    status: "Under Review",
    statusClass: "badge-fulltime",
    interviewDetails: "Application passed initial technical screening; hiring manager review in progress."
  },
  {
    id: "app-1003",
    jobId: "job-103",
    jobTitle: "Principal Machine Learning Engineer",
    company: "Cognitive Nexus Labs",
    candidateName: "Dr. Evelyn Wright",
    candidateEmail: "evelyn.wright@mlresearch.org",
    phone: "+1 (415) 555-0148",
    linkedin: "https://linkedin.com/in/evelynwright-phd",
    resumeName: "Evelyn_Wright_ML_CV_2026.pdf",
    idType: "International Passport",
    idNumber: "US-PASS-549201",
    idFileName: "Wright_Passport_Scan.jpg",
    notes: "Published 8 NeurIPS/ICLR papers on distributed PyTorch kernel optimization.",
    appliedDate: "Nov 20, 2026",
    status: "Interview Scheduled",
    statusClass: "badge-remote",
    interviewDetails: "Final executive systems design round set for Dec 10, 2026."
  },
  {
    id: "app-1004",
    jobId: "job-102",
    jobTitle: "Lead Cybersecurity Risk & Compliance Officer",
    company: "Vanguard Trust Partners",
    candidateName: "Rachel Chen",
    candidateEmail: "r.chen@cybersec.io",
    phone: "+1 (202) 555-0182",
    linkedin: "https://linkedin.com/in/rachelchen-cissp",
    resumeName: "Rachel_Chen_CISM_Resume.pdf",
    idType: "National ID Card",
    idNumber: "NID-9921-4082",
    idFileName: "Chen_National_ID.png",
    notes: "CISSP & CISM certified; 9 years directing NIST 800-53 banking compliance.",
    appliedDate: "Nov 18, 2026",
    status: "Offered",
    statusClass: "badge-remote",
    interviewDetails: "Formal executive offer package issued ($178,000 base + 20% performance bonus)."
  },
  {
    id: "app-1005",
    jobId: "job-104",
    jobTitle: "Vice President of Corporate Strategy",
    company: "Sterling & Mercer Holdings",
    candidateName: "Jonathan Sterling",
    candidateEmail: "j.sterling@strategy-advisory.com",
    phone: "+1 (312) 555-0117",
    linkedin: "https://linkedin.com/in/jonathansterling-mba",
    resumeName: "Jonathan_Sterling_Exec_Bio.pdf",
    idType: "State / Resident ID Card",
    idNumber: "ST-IL-44812",
    idFileName: "Sterling_State_ID.pdf",
    notes: "Wharton MBA, 11 years private equity M&A valuation and carve-out integration.",
    appliedDate: "Nov 15, 2026",
    status: "Under Review",
    statusClass: "badge-contract",
    interviewDetails: "Managing Partner committee review underway."
  }
];

const CompanyStorage = {
  KEY: "remotelyaligned_companies_v2",

  getCompanies() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    localStorage.setItem(this.KEY, JSON.stringify(DEFAULT_COMPANIES));
    return [...DEFAULT_COMPANIES];
  },

  saveCompanies(list) {
    localStorage.setItem(this.KEY, JSON.stringify(list));
    return list;
  },

  getCompanyByName(name) {
    if (!name) return null;
    const lower = name.trim().toLowerCase();
    return this.getCompanies().find(c => c.name.toLowerCase() === lower || c.name.toLowerCase().includes(lower)) || null;
  },

  addCompany(comp) {
    const list = this.getCompanies();
    const existing = list.find(c => c.name.toLowerCase() === comp.name.trim().toLowerCase());
    if (existing) return existing;

    const words = comp.name.trim().split(/\s+/);
    const logoText = words.length > 1
      ? (words[0][0] + words[1][0]).toUpperCase()
      : comp.name.substring(0, 2).toUpperCase();

    const newComp = {
      id: "comp-" + Date.now(),
      name: comp.name.trim(),
      logoText: comp.logoText || logoText,
      logoBg: comp.logoBg || "#1e3a8a",
      sector: comp.sector || "Enterprise & Technology",
      sectorKey: comp.sectorKey || "tech",
      description: comp.description || `${comp.name.trim()} is an authorized corporate hiring partner on the RemotelyAligned network.`,
      location: comp.location || "United States (Hybrid / Remote)",
      size: comp.size || "500 - 2,000 Employees",
      founded: comp.founded || "2018",
      website: comp.website || "https://remotelyaligned.com",
      tier: comp.tier || "Verified Enterprise"
    };
    list.unshift(newComp);
    this.saveCompanies(list);
    return newComp;
  },

  updateCompanyTier(companyId, newTier) {
    const list = this.getCompanies();
    const idx = list.findIndex(c => c.id === companyId);
    if (idx !== -1) {
      list[idx].tier = newTier;
      this.saveCompanies(list);
      return list[idx];
    }
    return null;
  }
};

const JobStorage = {
  JOBS_KEY: "remotelyaligned_jobs_v2",
  SAVED_KEY: "remotelyaligned_saved_jobs_v2",
  APPS_KEY: "remotelyaligned_applications_v3",
  PROFILES_KEY: "remotelyaligned_profiles_v3",
  INQUIRIES_KEY: "remotelyaligned_inquiries_v2",

  getAllJobs() {
    try {
      const raw = localStorage.getItem(this.JOBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    localStorage.setItem(this.JOBS_KEY, JSON.stringify(DEFAULT_JOBS));
    return [...DEFAULT_JOBS];
  },

  getJobs(includeInactive = false) {
    const all = this.getAllJobs();
    if (includeInactive) return all;
    return all.filter(j => !j.status || j.status === "Active");
  },

  getJobById(jobId) {
    const all = this.getAllJobs();
    return all.find(j => j.id === jobId) || all[0];
  },

  addJob(jobInput) {
    const all = this.getAllJobs();
    const min = parseInt(jobInput.salaryMin, 10) || 120000;
    const max = parseInt(jobInput.salaryMax, 10) || Math.max(min + 30000, 150000);

    const catLabels = {
      "engineering": "Software & Cloud",
      "data-ai": "AI & Data Science",
      "security": "Cybersecurity",
      "finance": "Finance & Banking",
      "executive": "Executive & Strategy",
      "product": "Product & Design",
      "legal": "Legal & Compliance",
      "operations": "Operations & Logistics"
    };

    const companyName = (jobInput.company || "Enterprise Partner").trim();
    const words = companyName.split(/\s+/);
    const logoText = words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : companyName.substring(0, 2).toUpperCase();

    // Ensure company exists in directory
    const existingComp = CompanyStorage.getCompanyByName(companyName);
    if (!existingComp) {
      CompanyStorage.addCompany({
        name: companyName,
        location: jobInput.location || "Remote",
        sector: catLabels[jobInput.category] || "Enterprise Services",
        website: jobInput.website || ""
      });
    }

    const typeStr = jobInput.type || "Full Time";
    const badgeType = typeStr.toLowerCase().includes("remote")
      ? "remote"
      : (typeStr.toLowerCase().includes("contract") ? "contract" : "fulltime");

    const splitLines = (txt, fallbackArr) => {
      if (!txt || !txt.trim()) return fallbackArr;
      const lines = txt.split(/\r?\n|;/).map(s => s.trim().replace(/^[-•*]\s*/, "")).filter(Boolean);
      return lines.length > 0 ? lines : fallbackArr;
    };

    const newJob = {
      id: "job-" + Date.now(),
      title: jobInput.title.trim(),
      company: companyName,
      logoText: existingComp ? existingComp.logoText : logoText,
      logoBg: existingComp ? existingComp.logoBg : "#1e3a8a",
      category: jobInput.category || "engineering",
      categoryName: catLabels[jobInput.category] || "Software & Cloud",
      type: typeStr,
      classification: typeStr === "Contract" ? "Executive Retainer / Contract" : (typeStr === "Remote" ? "Full-Time Direct Hire (Remote)" : "Full-Time Direct Hire"),
      badgeType: badgeType,
      isUrgent: Boolean(jobInput.isUrgent !== false),
      status: "Active",
      location: (jobInput.location || "Global Remote").trim(),
      workplacePolicy: typeStr === "Remote" ? "100% Remote" : (jobInput.location && jobInput.location.toLowerCase().includes("hybrid") ? "Hybrid Schedule" : "Corporate Office / Flexible"),
      clearance: "Enterprise Vetted",
      salaryMin: min,
      salaryMax: max,
      salaryDisplay: `$${Math.round(min / 1000)}k - $${Math.round(max / 1000)}k / year`,
      experience: jobInput.experience || "5+ Years",
      postedDate: "Just now",
      postedByEmail: jobInput.postedByEmail || "",
      overview: (jobInput.overview || "Enterprise executive position distributed through the RemotelyAligned verified network.").trim(),
      responsibilities: splitLines(jobInput.responsibilities, [
        "Execute strategic deliverables alongside cross-functional leadership.",
        "Establish scalable operational excellence and governance workflows.",
        "Collaborate with executive stakeholders on quarterly organizational KPIs."
      ]),
      requirements: splitLines(jobInput.requirements, [
        `${jobInput.experience || "5+ years"} of verified domain leadership experience.`,
        "Proven track record delivering high-impact enterprise systems or initiatives.",
        "Exceptional written, analytical, and stakeholder communication skills."
      ]),
      benefits: [
        "Comprehensive Executive Health, Dental & Vision coverage",
        "Performance bonus & equity participation package",
        "Flexible workplace policy & professional development stipend"
      ]
    };

    all.unshift(newJob);
    localStorage.setItem(this.JOBS_KEY, JSON.stringify(all));
    return newJob;
  },

  updateJob(jobId, updates) {
    const all = this.getAllJobs();
    const idx = all.findIndex(j => j.id === jobId);
    if (idx === -1) return null;

    const merged = { ...all[idx], ...updates };
    if (updates.salaryMin || updates.salaryMax) {
      const min = parseInt(merged.salaryMin, 10) || 100000;
      const max = parseInt(merged.salaryMax, 10) || min + 30000;
      merged.salaryMin = min;
      merged.salaryMax = max;
      merged.salaryDisplay = `$${Math.round(min / 1000)}k - $${Math.round(max / 1000)}k / year`;
    }
    all[idx] = merged;
    localStorage.setItem(this.JOBS_KEY, JSON.stringify(all));
    return merged;
  },

  deleteJob(jobId) {
    const all = this.getAllJobs();
    const filtered = all.filter(j => j.id !== jobId);
    localStorage.setItem(this.JOBS_KEY, JSON.stringify(filtered));
    return true;
  },

  getSavedJobs() {
    try {
      const saved = localStorage.getItem(this.SAVED_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    const defaults = ["job-100", "job-101", "job-103"];
    localStorage.setItem(this.SAVED_KEY, JSON.stringify(defaults));
    return defaults;
  },

  toggleSaveJob(jobId) {
    let saved = this.getSavedJobs();
    let isSaved = false;
    if (saved.includes(jobId)) {
      saved = saved.filter(id => id !== jobId);
      isSaved = false;
    } else {
      saved.push(jobId);
      isSaved = true;
    }
    localStorage.setItem(this.SAVED_KEY, JSON.stringify(saved));
    return isSaved;
  },

  isJobSaved(jobId) {
    return this.getSavedJobs().includes(jobId);
  },

  getApplications(candidateEmailFilter = null) {
    let list = null;
    try {
      const raw = localStorage.getItem(this.APPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
    } catch (e) {}

    if (!list) {
      list = [...DEFAULT_APPLICATIONS];
      localStorage.setItem(this.APPS_KEY, JSON.stringify(list));
    }

    if (candidateEmailFilter) {
      const lower = candidateEmailFilter.trim().toLowerCase();
      return list.filter(a => (a.candidateEmail || "").toLowerCase() === lower);
    }
    return list;
  },

  hasApplied(jobId, candidateEmail) {
    if (!jobId || !candidateEmail) return false;
    const apps = this.getApplications(candidateEmail);
    return apps.some(a => a.jobId === jobId && a.status !== "Withdrawn");
  },

  addApplication(dataOrTitle, company, candidateName) {
    const apps = this.getApplications();
    const isObj = typeof dataOrTitle === "object" && dataOrTitle !== null;

    const jobTitle = isObj ? dataOrTitle.jobTitle : dataOrTitle;
    const jobCompany = isObj ? dataOrTitle.company : company;
    const name = isObj ? dataOrTitle.candidateName : candidateName;
    const email = isObj ? (dataOrTitle.candidateEmail || "") : "";
    const jobId = isObj ? (dataOrTitle.jobId || "") : "";

    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });

    const newApp = {
      id: "app-" + Date.now(),
      jobId: jobId,
      jobTitle: jobTitle,
      company: jobCompany,
      candidateName: name || "Executive Candidate",
      candidateEmail: email,
      phone: isObj ? (dataOrTitle.phone || "") : "",
      linkedin: isObj ? (dataOrTitle.linkedin || "") : "",
      resumeName: isObj ? (dataOrTitle.resumeName || "Executive_Resume.pdf") : "Executive_Resume.pdf",
      idType: isObj ? (dataOrTitle.idType || "National ID Card") : "National ID Card",
      idNumber: isObj ? (dataOrTitle.idNumber || "") : "",
      idFileName: isObj ? (dataOrTitle.idFileName || "Verified_ID_Document.pdf") : "Verified_ID_Document.pdf",
      notes: isObj ? (dataOrTitle.notes || "") : "",
      appliedDate: today,
      status: "Submitted",
      statusClass: "badge-fulltime",
      interviewDetails: "Application received and queued for executive committee screening."
    };

    apps.unshift(newApp);
    localStorage.setItem(this.APPS_KEY, JSON.stringify(apps));
    return newApp;
  },

  updateApplicationStatus(appId, status, interviewDetails = null) {
    const apps = this.getApplications();
    const idx = apps.findIndex(a => a.id === appId);
    if (idx === -1) return null;

    const classMap = {
      "Submitted": "badge-fulltime",
      "Under Review": "badge-contract",
      "Interview Scheduled": "badge-remote",
      "Offered": "badge-remote",
      "Declined": "badge-urgent",
      "Withdrawn": "badge-urgent"
    };

    apps[idx].status = status;
    apps[idx].statusClass = classMap[status] || "badge-fulltime";
    if (interviewDetails !== null && interviewDetails.trim() !== "") {
      apps[idx].interviewDetails = interviewDetails.trim();
    } else if (status === "Interview Scheduled" && !apps[idx].interviewDetails.includes("scheduled")) {
      apps[idx].interviewDetails = "Candidate fast-tracked. Technical/Executive interview invitation dispatched.";
    } else if (status === "Offered") {
      apps[idx].interviewDetails = "Formal executive compensation offer transmitted to candidate.";
    }

    localStorage.setItem(this.APPS_KEY, JSON.stringify(apps));
    return apps[idx];
  },

  withdrawApplication(appId) {
    const apps = this.getApplications();
    const filtered = apps.filter(a => a.id !== appId);
    localStorage.setItem(this.APPS_KEY, JSON.stringify(filtered));
    return true;
  },

  getProfile(email) {
    const key = (email || "alexander.vance@executive.io").trim().toLowerCase();
    try {
      const raw = localStorage.getItem(this.PROFILES_KEY);
      const map = raw ? JSON.parse(raw) : {};
      if (map[key]) return map[key];
    } catch (e) {}

    return {
      email: email || "alexander.vance@executive.io",
      headline: key === "alexander.vance@executive.io" ? "Cloud Architect & SRE Lead" : "Executive Portal Member",
      phone: key === "alexander.vance@executive.io" ? "+1 (312) 555-0194" : "",
      linkedin: key === "alexander.vance@executive.io" ? "https://linkedin.com/in/alexandervance" : "",
      github: "",
      clearance: key === "alexander.vance@executive.io" ? "SOC2 / Enterprise Vetted" : "",
      location: key === "alexander.vance@executive.io" ? "Chicago, IL (Open to Remote)" : "United States",
      resumeName: key === "alexander.vance@executive.io" ? "Alexander_Vance_Executive_Resume.pdf" : "",
      resumeSize: key === "alexander.vance@executive.io" ? "240 KB" : "",
      resumeDate: key === "alexander.vance@executive.io" ? "Nov 18, 2026" : "",
      idType: key === "alexander.vance@executive.io" ? "Driver's License" : "",
      idNumber: key === "alexander.vance@executive.io" ? "DL-IL-8842-901" : "",
      idFileName: key === "alexander.vance@executive.io" ? "Vance_Drivers_License.pdf" : ""
    };
  },

  saveProfile(email, updates) {
    const key = (email || "alexander.vance@executive.io").trim().toLowerCase();
    let map = {};
    try {
      const raw = localStorage.getItem(this.PROFILES_KEY);
      if (raw) map = JSON.parse(raw);
    } catch (e) {}

    const current = this.getProfile(email);
    map[key] = { ...current, ...updates, email: key };
    localStorage.setItem(this.PROFILES_KEY, JSON.stringify(map));
    return map[key];
  },

  getInquiries() {
    try {
      const raw = localStorage.getItem(this.INQUIRIES_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      {
        id: "INQ-2026-8410",
        name: "Marcus Holloway",
        email: "m.holloway@finsec-group.com",
        org: "FinSec Capital",
        type: "employer",
        message: "Seeking enterprise staffing agreement for 6 Principal Security Engineers in Q1.",
        date: "Nov 25, 2026",
        status: "Assigned"
      }
    ];
  },

  addInquiry(inq) {
    const list = this.getInquiries();
    const record = {
      id: "INQ-2026-" + Math.floor(1000 + Math.random() * 9000),
      name: inq.name,
      email: inq.email,
      org: inq.org || "Independent",
      type: inq.type || "employer",
      message: inq.message,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      status: "Received"
    };
    list.unshift(record);
    localStorage.setItem(this.INQUIRIES_KEY, JSON.stringify(list));
    return record;
  }
};

// Dynamic compatibility alias so JOB_DATABASE always returns live active jobs
if (typeof window !== "undefined") {
  Object.defineProperty(window, "JOB_DATABASE", {
    configurable: true,
    get() {
      return JobStorage.getJobs(false);
    }
  });
}
