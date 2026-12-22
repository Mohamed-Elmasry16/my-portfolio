export interface ProjectKpi {
  value: string;
  unit?: string;
  label: string;
  sublabel: string;
  accent?: 'cyan' | 'emerald' | 'blue';
}

export interface PipelineStep {
  step: string;
  title: string;
  description: string;
  icon: 'database' | 'cpu' | 'sparkles' | 'shield' | 'layers' | 'eye' | 'terminal' | 'lock';
}

export type ProjectCategory = 'AI & Agents' | 'Research & ML' | 'BI & Analytics';

export interface ProjectDemoVideo {
  id: string;
  label: string;
  url: string;
}

export interface GalleryImage {
  label: string;
  url: string;
  originalUrl?: string;
}

export interface VideoChapter {
  label: string;
  /** Timestamp in seconds — edit freely to jump to exact sections in the demo video */
  timeSeconds: number;
}

export interface ProjectItem {
  slug: string;
  index: string;
  category: ProjectCategory;
  categoryEyebrow: string;
  shortTag: string;
  title: string;
  cardBadge: string;
  cardOneLiner: string;
  tagline: string;
  summary: string;
  roleDetails?: string;
  aboutExtended: string;
  insights?: string[];
  featured: boolean;
  mediaType: 'video' | 'gallery';
  demoVideoUrl?: string;
  demoVideos?: ProjectDemoVideo[];
  galleryImages?: GalleryImage[];
  videoChapters?: VideoChapter[];
  demoDuration: string;
  demoLabel: string;
  regionLabel: string;
  kpis: ProjectKpi[];
  tools: string[];
  howItWorks: PipelineStep[];
  liveUrl?: string;
  repoUrl: string;
  visualTheme:
    | 'geospatial'
    | 'sql-copilot'
    | 'vision-osr'
    | 'gpt2-scratch'
    | 'sse-agent'
    | 'rag-pipeline'
    | 'churn-local'
    | 'numpy-ml'
    | 'bi-flight'
    | 'bi-sales'
    | 'bi-channel-eval'
    | 'bi-excel-churn';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'AI & ML' | 'SQL & Data Engineering' | 'Data Science & Python' | 'Analytics';
  credentialId?: string;
  honors?: string;
  previewImage: string;
  fileUrl: string;
  fileType: 'pdf' | 'png';
}

export interface ToolItem {
  id: string;
  name: string;
}

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  period: string;
  highlights: string[];
}

export interface ExperienceItem {
  index: string;
  company: string;
  role: string;
  type: string;
  period: string;
  highlights: string[];
}

export const PROFILE = {
  fullName: 'Mohamed Waleed Ezzat',
  displayName: 'Mohamed Waleed',
  brandMark: 'Mohamed Waleed',
  roleLine: "AI Engineer & Data Scientist · Pre-Master's AI Researcher at Benha University",
  shortRole: "AI Engineer · Pre-Master's Researcher",
  bio: "AI Engineer, Data Scientist, and Pre-Master's AI researcher at Benha University building production LLMs, computer vision, and full-stack intelligent systems from first principles.",
  email: 'mwezzat16@gmail.com',
  phone: '+20 128 090 8922',
  location: 'Banha, Egypt (Open to Smart Village, Giza & Remote)',
  shortLocation: 'Banha / Smart Village, Egypt',
  militaryStatus: 'Completed',
  languages: [
    { language: 'Arabic', level: 'Native' },
    { language: 'English', level: 'Upper-Intermediate / B2+ Proficient' },
  ],
  links: {
    github: 'https://github.com/Mohamed-Elmasry16',
    linkedin: 'https://www.linkedin.com/in/mohamedwaleed-data/',
    datacamp: 'https://www.datacamp.com/portfolio/mowaleed',
    certificatesDrive:
      'https://drive.google.com/drive/folders/1G87arpEyfVxZltF1YS_zqPnNnCuz1ltH',
  },
  assets: {
    realPortrait: '/assets/aistudio/photo_4931741509996973322_x_30b8c6ec.jpg',
    robotPortrait: '/assets/aistudio/Gemini_Generated_Image_1f14562ad26a7b66_e8c680b4.jpeg',
    aboutRealCutout: '/assets/about/mohamed-cutout.webp',
    aboutRobotCutout: '/assets/about/robot-cutout.webp',
    heroValleyBg: '/assets/hero/valley-bg.webp',
    heroExplorerFg: '/assets/hero/explorer-fg.webp',
    heroCliffLeft: '/assets/hero/cliff-left.webp',
    heroCliffRight: '/assets/hero/cliff-right.webp',
  },
  focusTags: ['LLMs & RAG', 'Computer Vision', 'Data Science', 'Full-Stack AI'],
} as const;

export const EDUCATION: EducationItem[] = [
  {
    index: '01',
    institution: 'Benha University, Egypt',
    degree: "Pre-Master's, Artificial Intelligence",
    period: 'Sep 2026 - Present',
    highlights: [
      'Graduate AI research focusing on Vision-Language Models, Open-Set Recognition, and Foundation Model architectures.',
    ],
  },
  {
    index: '02',
    institution: 'El Shorouk Academy, Cairo, Egypt',
    degree: 'B.Sc. Computer Science (Grade: Very Good)',
    period: 'Sep 2019 - Aug 2023',
    highlights: ['Graduation project: ECHO Virtual Assistant (rated Excellent).'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: '01',
    company: 'Freelance (Remote)',
    role: 'AI Developer',
    type: 'Remote',
    period: '2025 - Present',
    highlights: [
      'Delivered AI-powered products for multiple clients as the sole developer, owning requirements, architecture, LLM integration, and deployment.',
      'Built and shipped agent logic and LLM API integrations on Python/FastAPI backends with React/Next.js frontends, iterating on direct client feedback.',
    ],
  },
  {
    index: '02',
    company: 'Information Technology Institute (ITI), Menofia, Egypt',
    role: 'Power BI Development Intern',
    type: 'Internship',
    period: 'Jan 2026 - Jun 2026',
    highlights: [
      'Built automated ETL pipelines (SQL, Power Query) that turned raw source data into clean, model-ready datasets.',
      'Prototyped deep learning forecasting models in PyTorch on top of those datasets.',
    ],
  },
];

export const CV_DATA = {
  fullName: 'Mohamed Waleed Ezzat',
  headline: 'AI Engineer / Software Engineer | Python, LLM, RAG, FastAPI',
  location: 'Banha, Egypt',
  phone: '+20 128 090 8922',
  email: 'mwezzat16@gmail.com',
  links: [
    {
      label: 'linkedin.com/in/mohamedwaleed-data',
      href: 'https://www.linkedin.com/in/mohamedwaleed-data/',
    },
    {
      label: 'github.com/Mohamed-Elmasry16',
      href: 'https://github.com/Mohamed-Elmasry16',
    },
    {
      label: 'datacamp.com/portfolio/mowaleed',
      href: 'https://www.datacamp.com/portfolio/mowaleed',
    },
  ],
  summary:
    'AI Engineer and software developer who builds and deploys LLM-powered agents and copilots, from requirements to deployment. Built a multi-agent text-to-SQL analytics pipeline (planner, SQL generator, validator, executor, interpreter) and an autonomous assistant that picks tools by user intent and streams its reasoning live. Works across the full cycle: model training and evaluation, RAG, FastAPI backends, Docker deployment, and LLM API integration (OpenRouter, Groq, Hugging Face).',
  projects: [
    {
      title: 'Vector: AI Personal Assistant (Agentic AI)',
      rightLabel: 'Live demo: vector-ai-snowy.vercel.app',
      rightHref: 'https://vector-ai-snowy.vercel.app',
      techLine: 'Python, FastAPI, React, LangChain, PostgreSQL, Docker',
      repoLabel: 'github.com/Mohamed-Elmasry16/langchain-projects',
      repoHref: 'https://github.com/Mohamed-Elmasry16/langchain-projects',
      bullets: [
        'Built an autonomous agent with custom tool-calling that chooses between web search, document analysis, image generation, and utility tools based on user intent.',
        "Streamed the agent's step-by-step reasoning in real time via Server-Sent Events, and kept long conversations coherent with a custom hybrid memory system.",
      ],
    },
    {
      title: 'Recovera: Multi-Agent AI & BI Copilot',
      rightLabel: 'Live demo: recovera-copilot.vercel.app',
      rightHref: 'https://recovera-copilot.vercel.app',
      techLine: 'Python, FastAPI, PostgreSQL, pgvector, LangChain, Docker',
      repoLabel: 'github.com/Mohamed-Elmasry16/Recovera-Copilot-',
      repoHref: 'https://github.com/Mohamed-Elmasry16/Recovera-Copilot-',
      bullets: [
        'Designed a multi-agent pipeline (planner, SQL generator, validator, executor, analytics interpreter) that lets non-technical users query business data in natural language.',
        'Added a code-level SQL validator (sqlglot + policy engine) to block unsafe or unauthorized queries before execution.',
      ],
    },
    {
      title: 'Revenue Leakage Detection (Anomaly Detection)',
      rightLabel: 'GitHub: Mohamed-Elmasry16/Recovera-revenue-leakage-model',
      rightHref: 'https://github.com/Mohamed-Elmasry16/Recovera-revenue-leakage-model',
      techLine: 'Python, scikit-learn, SHAP, Jupyter',
      bullets: [
        'Built a four-notebook pipeline that detects anomalous orders across 298,323 e-commerce orders, combining Isolation Forest and Local Outlier Factor in a weighted ensemble and explaining the scores with SHAP.',
        'Tested the model on cases already known to have leakage: transport cost paid by the company higher than what the customer paid, and goods shipped but never received or returned damaged. It caught all of them.',
        'Grouped the other orders it flagged, which looked illogical with no clear cause, into a new category called statistical outliers.',
      ],
    },
  ],
  otherProjects: {
    prefix:
      'Advanced RAG pipeline with chunking, embeddings, semantic retrieval and source citations (LangChain, ChromaDB, Llama 3.3); GPT-2-style transformer implemented from scratch in PyTorch (tokenization, embeddings, multi-head self-attention, training loop) at ',
    repoLabel: 'github.com/Mohamed-Elmasry16/LLM-from-scratch',
    repoHref: 'https://github.com/Mohamed-Elmasry16/LLM-from-scratch',
  },
  skills: [
    {
      category: 'Agentic AI & LLM',
      items:
        'Multi-agent orchestration, tool calling, agent architecture, RAG, prompt engineering, embeddings, NLP, LangSmith',
    },
    {
      category: 'ML',
      items:
        'Model training, evaluation, deployment, feature engineering, anomaly detection (Isolation Forest, LOF), SHAP',
    },
    {
      category: 'Frameworks',
      items:
        'LangChain, PyTorch, TensorFlow, Hugging Face Transformers, scikit-learn, XGBoost',
    },
    {
      category: 'Languages',
      items: 'Python, SQL, TypeScript',
    },
    {
      category: 'Backend & Data',
      items:
        'FastAPI, REST APIs, Server-Sent Events, PostgreSQL, Supabase, ChromaDB, pgvector, Power BI, Power Query',
    },
    {
      category: 'LLM APIs & Tools',
      items:
        'OpenRouter, Groq, Hugging Face Inference, Docker, Git, GitHub, Vercel, Hugging Face Spaces',
    },
  ],
  education: [
    {
      title: "Pre-Master's, Artificial Intelligence, Benha University, Egypt",
      period: 'Sep 2026 - Present',
      bullets: [] as string[],
    },
    {
      title: 'B.Sc. Computer Science (Grade: Very Good), El Shorouk Academy, Cairo, Egypt',
      period: 'Sep 2019 - Aug 2023',
      bullets: ['Graduation project: ECHO Virtual Assistant (rated Excellent).'],
    },
  ],
  certifications: [
    {
      lead: 'DataCamp:',
      body: 'Associate Data Analyst; Associate Data Engineer in SQL; SQL Associate; Python Data Associate',
    },
    {
      lead: 'DeepLearning.AI / Coursera:',
      body: 'Mathematics for Machine Learning and Data Science Specialization; Advanced Learning Algorithms; Supervised Machine Learning',
    },
    {
      lead: 'IBM (Coursera):',
      body: 'Databases and SQL for Data Science with Python (with Honors); Python for Data Science, AI and Development | ',
      secondLead: 'ITI Mahara-Tech (AI Academy):',
      secondBody: 'Practical Machine Learning for Data Science; Generative AI',
    },
  ],
  footerNote: 'Languages: Arabic (native), English (proficient). Military service: completed.',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'estitio-ai',
    index: '01',
    category: 'AI & Agents',
    categoryEyebrow: 'Geospatial AI & Valuation',
    shortTag: 'Spatial AI',
    title: 'Estitio Real Estate AI',
    cardBadge: '42,448 Listings',
    cardOneLiner: 'AI property valuation and market analytics across Egypt.',
    tagline:
      'Predictive geospatial analytics, machine learning valuation models, and AI advisory for Egyptian real estate.',
    summary:
      'Egyptian real estate intelligence platform combining ML property valuation, market analytics, and a Cloudflare Workers AI Advisor backed by Supabase.',
    roleDetails: 'Data pipeline, ML valuation, database, AI advisor and web app.',
    aboutExtended:
      'Estitio AI solves real estate pricing fragmentation across 67 Egyptian markets. By fusing a 3-step ML valuation pipeline with IQR-filtered comparable properties (example estimate: 4.7M–5.4M EGP across 244 comparables), Supabase PostgreSQL analytics, and an edge Cloudflare Workers AI Advisor, buyers and analysts get instant transparent market valuations.',
    featured: true,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/estitio_live_demo_final.mp4',
    // Editable demo video chapter timestamps (in seconds)
    videoChapters: [
      { label: 'Explore', timeSeconds: 0 },
      { label: 'Analysis', timeSeconds: 18 },
      { label: 'Valuation', timeSeconds: 36 },
      { label: 'AI Assistant', timeSeconds: 52 },
    ],
    demoDuration: '01:09',
    demoLabel: 'Platform Walkthrough Demo — Interactive AI Dashboard',
    regionLabel: 'Egypt Region',
    kpis: [
      { value: '42,448', label: 'Active Listings', sublabel: 'Indexed nationwide', accent: 'cyan' },
      { value: '67', label: 'Egyptian Markets', sublabel: 'Cairo, Giza & Delta', accent: 'cyan' },
      { value: '62,852', unit: 'EGP/m²', label: 'Avg Market Price', sublabel: '+9.9% YoY momentum', accent: 'emerald' },
      { value: '3-Step', label: 'ML Valuation', sublabel: 'Example estimate: 4.7M–5.4M EGP · 244 IQR comps', accent: 'cyan' },
    ],
    tools: ['Python', 'Machine Learning', 'Supabase', 'Cloudflare Workers', 'Next.js'],
    howItWorks: [
      {
        step: 'Step 01 · Data Ingestion',
        title: 'Market Pipeline',
        description:
          'Aggregates and normalizes 42,448 real estate listings across 67 Egyptian neighborhoods into Supabase PostgreSQL.',
        icon: 'database',
      },
      {
        step: 'Step 02 · Geospatial ML',
        title: '3-Step Valuation',
        description:
          'Combines location features, IQR outlier filtering across 244 comparables, and ensemble regressors for calibrated pricing.',
        icon: 'cpu',
      },
      {
        step: 'Step 03 · AI Advisor',
        title: 'Edge Intelligence',
        description:
          'Cloudflare Workers AI Advisor answers market questions and delivers instant valuation breakdowns with confidence bounds.',
        icon: 'sparkles',
      },
    ],
    liveUrl: 'https://estitio.ai.studio/analysis',
    repoUrl: 'https://github.com/Mohamed-Elmasry16/Estatio-AI',
    visualTheme: 'geospatial',
  },
  {
    slug: 'recovera-copilot',
    index: '02',
    category: 'AI & Agents',
    categoryEyebrow: 'Multi-Agent Text-to-SQL BI',
    shortTag: 'AI Copilot',
    title: 'Recovera Copilot',
    cardBadge: '298K Orders',
    cardOneLiner: 'Bilingual AI assistant that audits e-commerce revenue leakage.',
    tagline:
      'Bilingual Arabic/English 5-agent Text-to-SQL BI Copilot with deterministic SQL AST safety validation and revenue-leakage detection.',
    summary:
      'Bilingual Arabic/English 5-agent Text-to-SQL BI Copilot with deterministic SQL safety validation and an Isolation Forest + LOF + SHAP revenue-leakage detector.',
    aboutExtended:
      'Recovera Copilot audits 298,323 operational orders using five specialized agents coordinating intent routing, schema grounding, deterministic sqlglot AST safety checks (blocking destructive statements before execution), and an explainable Isolation Forest + Local Outlier Factor + SHAP anomaly engine catching 100% of synthetic leakage patterns.',
    featured: true,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/recovera_copilot_demo_edited.mp4',
    demoDuration: '01:08',
    demoLabel: 'Multi-Agent Audit Demo — Live SQL AST Guard',
    regionLabel: 'Bilingual AR / EN',
    kpis: [
      { value: '298,323', label: 'Orders Audited', sublabel: 'End-to-end ledger scan', accent: 'blue' },
      { value: '5', label: 'AI Agents', sublabel: 'Bilingual AR/EN orchestration', accent: 'blue' },
      { value: '100%', label: 'Leakage Caught', sublabel: 'Isolation Forest + LOF + SHAP', accent: 'emerald' },
      { value: 'sqlglot', label: 'AST Safety Guard', sublabel: 'Deterministic read-only SQL', accent: 'blue' },
    ],
    tools: ['Python', 'Multi-Agent LLM', 'sqlglot', 'Isolation Forest', 'SHAP', 'Vercel'],
    howItWorks: [
      {
        step: 'Step 01 · Bilingual Routing',
        title: '5-Agent Orchestrator',
        description:
          'Interprets natural Arabic or English executive questions and resolves exact warehouse tables and KPI definitions.',
        icon: 'layers',
      },
      {
        step: 'Step 02 · AST Validation',
        title: 'Deterministic sqlglot Guard',
        description:
          'Parses every generated SQL query into an AST to strictly enforce read-only execution and prevent injection or drift.',
        icon: 'shield',
      },
      {
        step: 'Step 03 · Leakage Audit',
        title: 'Anomaly & SHAP Explainability',
        description:
          'Runs Isolation Forest and Local Outlier Factor over order margins, surfacing SHAP feature attributions per flagged transaction.',
        icon: 'sparkles',
      },
    ],
    liveUrl: 'https://recovera-copilot.vercel.app',
    repoUrl: 'https://github.com/Mohamed-Elmasry16/Recovera-Copilot-',
    visualTheme: 'sql-copilot',
  },
  {
    slug: 'vlm-ensemble-osr',
    index: '03',
    category: 'Research & ML',
    categoryEyebrow: 'Computer Vision Research',
    shortTag: 'Vision-Language',
    title: 'VLM Ensemble OSR',
    cardBadge: '91.82% AUROC',
    cardOneLiner: 'Training-free vision-language AI for open-set image recognition.',
    tagline:
      'Training-free CMC-rw+ Virtual VLM Ensemble fusing CLIP ViT-L/14, SigLIP SO400M, and EVA02-L/14 for Open-Set Recognition.',
    summary:
      'Training-free CMC-rw+ Virtual VLM Ensemble fusing CLIP ViT-L/14, SigLIP SO400M, and EVA02-L/14 for Open-Set Recognition (+2.19/+2.04 FGVC-Aircraft bootstrap gains).',
    aboutExtended:
      'Designed with zero trainable free parameters, CMC-rw+ aligns heterogeneous vision-language embedding spaces across CLIP ViT-L/14, SigLIP SO400M, and EVA02-L/14 to sharply separate known classes from unseen open-set categories. It achieves 91.82% AUROC on DINOv3 backbones, 87.33% on ResNet-50, and 14/14 plug-in wins across fine-grained benchmarks including +2.19/+2.04 FGVC-Aircraft bootstrap gains.',
    featured: true,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/vlm_ensemble_osr_demo_simple%20(1).mp4',
    demoDuration: '00:54',
    demoLabel: 'Research Benchmark Visualizer — AUROC & Calibration',
    regionLabel: 'CV Research',
    kpis: [
      { value: '91.82%', label: 'DINOv3 AUROC', sublabel: 'Open-Set Recognition peak', accent: 'blue' },
      { value: '87.33%', label: 'ResNet-50 AUROC', sublabel: 'Strong backbone lift', accent: 'blue' },
      { value: '14/14', label: 'Plug-in Wins', sublabel: '+2.19/+2.04 FGVC-Aircraft', accent: 'emerald' },
      { value: '0', label: 'Free Parameters', sublabel: '100% training-free CMC-rw+', accent: 'blue' },
    ],
    tools: ['PyTorch', 'CLIP ViT-L/14', 'SigLIP SO400M', 'EVA02-L/14', 'Python'],
    howItWorks: [
      {
        step: 'Step 01 · Multi-VLM Encoding',
        title: 'Tri-Backbone Extraction',
        description:
          'Extracts zero-shot visual-textual logits from CLIP ViT-L/14, SigLIP SO400M, and EVA02-L/14 without additional training.',
        icon: 'eye',
      },
      {
        step: 'Step 02 · CMC-rw+ Fusion',
        title: 'Parameter-Free Calibration',
        description:
          'Applies cross-model calibrated rank-weighting to unify logit distributions across mismatched vision-language architectures.',
        icon: 'cpu',
      },
      {
        step: 'Step 03 · OSR Scoring',
        title: 'Unknown Rejection',
        description:
          'Plugs seamlessly onto DINOv3 and ResNet-50 classifiers, winning 14/14 open-set benchmarks with calibrated uncertainty bounds.',
        icon: 'sparkles',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/vlm-ensemble-osr',
    visualTheme: 'vision-osr',
  },
  {
    slug: 'llm-from-scratch',
    index: '04',
    category: 'Research & ML',
    categoryEyebrow: 'Foundation Model Architecture',
    shortTag: 'Foundation LLM',
    title: 'LLM from Scratch (124M GPT-2)',
    cardBadge: '124M Params',
    cardOneLiner: 'Pure PyTorch GPT-2 built from tokenization to offline apps.',
    tagline:
      'Pure PyTorch 124M-parameter GPT-2 built from tokenization and causal attention to two offline desktop AI applications.',
    summary:
      'Pure PyTorch GPT-2 implementation from tokenization and causal attention to two offline apps: GPT-2 Neural Studio and AI Spam Sentinel (93.53% test accuracy vs 43.75% baseline).',
    aboutExtended:
      'Engineered from scratch in pure PyTorch without HuggingFace model wrappers, implementing byte-pair tokenization, multi-head causal self-attention, GELU MLP blocks, residual LayerNorm stability across 12 layers / 12 heads / 768 embedding dims, and downstream classification fine-tuning powering GPT-2 Neural Studio and AI Spam Sentinel.',
    featured: false,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/llm_gpt2_studio_demo_narrated.mp4',
    demoVideos: [
      {
        id: 'gpt2-studio',
        label: 'GPT-2 Neural Studio',
        url: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/llm_gpt2_studio_demo_narrated.mp4',
      },
      {
        id: 'spam-sentinel',
        label: 'AI Spam Sentinel',
        url: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/llm_spam_sentinel_demo_narrated.mp4',
      },
    ],
    demoDuration: '01:15',
    demoLabel: 'GPT-2 Neural Studio & AI Spam Sentinel Walkthrough',
    regionLabel: 'Pure PyTorch',
    kpis: [
      { value: '124M', label: 'Parameters', sublabel: 'Full GPT-2 small scale', accent: 'blue' },
      { value: '12L·12H', unit: '768D', label: 'Transformer Spec', sublabel: 'Causal multi-head attention', accent: 'blue' },
      { value: '93.53%', label: 'Spam Test Acc', sublabel: 'vs 43.75% unfinetuned base', accent: 'emerald' },
      { value: '2 Apps', label: 'Offline AI Studios', sublabel: 'Neural Studio & Spam Sentinel', accent: 'blue' },
    ],
    tools: ['PyTorch', 'Transformers', 'Python', 'Fine-Tuning'],
    howItWorks: [
      {
        step: 'Step 01 · Architecture',
        title: '124M Causal Transformer',
        description:
          'Implements BPE embeddings, causal attention masks, 12 transformer blocks, and weight loading from first principles in PyTorch.',
        icon: 'cpu',
      },
      {
        step: 'Step 02 · Fine-Tuning',
        title: 'Task Specialization',
        description:
          'Adapts the final classification head and upper blocks on spam detection, lifting test accuracy from 43.75% to 93.53%.',
        icon: 'layers',
      },
      {
        step: 'Step 03 · Offline Apps',
        title: 'Interactive Deployment',
        description:
          'Packages autoregressive temperature/top-k generation and spam screening into two fully local, zero-cloud applications.',
        icon: 'terminal',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/LLM-from-scratch',
    visualTheme: 'gpt2-scratch',
  },
  {
    slug: 'vector-ai',
    index: '05',
    category: 'AI & Agents',
    categoryEyebrow: 'Async SSE Streaming Agent',
    shortTag: 'Full-Stack AI',
    title: 'Vector AI',
    cardBadge: 'Live SSE',
    cardOneLiner: 'Autonomous streaming AI assistant with persistent PostgreSQL memory.',
    tagline:
      'Full-stack conversational AI platform with async Server-Sent Events streaming, persistent PostgreSQL memory, and Docker deployment.',
    summary:
      'Full-stack conversational AI platform featuring real-time Server-Sent Events token streaming, persistent PostgreSQL session memory, and containerized deployment.',
    aboutExtended:
      'Vector AI combines a React 19 + TanStack Start frontend with an asynchronous FastAPI streaming backend. Multi-turn conversation states are checkpointed in PostgreSQL so users can resume threads cleanly across sessions, shipped with reproducible Docker compose orchestration.',
    featured: false,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/vector_ai_demo_edited.mp4',
    demoDuration: '00:58',
    demoLabel: 'Live Async SSE Token Streaming & Session Persistence',
    regionLabel: 'Async SSE',
    kpis: [
      { value: 'React 19', label: 'TanStack Start', sublabel: 'Modern type-safe frontend', accent: 'blue' },
      { value: 'FastAPI', label: 'Async SSE Engine', sublabel: 'Low-latency token stream', accent: 'blue' },
      { value: 'Postgres', label: 'Session Memory', sublabel: 'Persistent chat history', accent: 'emerald' },
      { value: 'Docker', label: 'Container Ready', sublabel: 'Reproducible full-stack build', accent: 'blue' },
    ],
    tools: ['React', 'TanStack Start', 'FastAPI', 'PostgreSQL', 'Docker'],
    howItWorks: [
      {
        step: 'Step 01 · Client Stream',
        title: 'React 19 + TanStack Start',
        description:
          'Consumes incremental Server-Sent Events frames with smooth markdown rendering and instant session switching.',
        icon: 'terminal',
      },
      {
        step: 'Step 02 · Async Backend',
        title: 'FastAPI Orchestration',
        description:
          'Streams agent responses asynchronously without blocking workers, managing prompt context windows cleanly.',
        icon: 'cpu',
      },
      {
        step: 'Step 03 · Memory & Ops',
        title: 'PostgreSQL + Docker',
        description:
          'Persists every conversation thread and message turn in PostgreSQL inside a clean containerized deployment stack.',
        icon: 'database',
      },
    ],
    liveUrl: 'https://vector-ai-snowy.vercel.app',
    repoUrl: 'https://github.com/Mohamed-Elmasry16/langchain-projects',
    visualTheme: 'sse-agent',
  },
  {
    slug: 'advanced-rag-pipeline',
    index: '06',
    category: 'AI & Agents',
    categoryEyebrow: 'Document Intelligence RAG',
    shortTag: 'RAG Engine',
    title: 'Advanced RAG Pipeline',
    cardBadge: '1,356 Chunks',
    cardOneLiner: 'Citation-grounded PDF retrieval powered by ChromaDB and Llama 3.3.',
    tagline:
      'Citation-grounded document intelligence over 525 PDF pages with custom UTF-16 sanitization, 384-D ChromaDB, and Llama 3.3 70B.',
    summary:
      'Citation-grounded RAG pipeline featuring custom UTF-16/null-byte sanitization (`clean_text_for_chroma()`), all-MiniLM-L6-v2 ChromaDB retrieval, and Groq Llama 3.3 70B streaming Q&A.',
    aboutExtended:
      'Built to handle messy real-world technical PDFs without silent vector-store corruption, this pipeline introduces a custom `clean_text_for_chroma()` sanitizer that strips UTF-16 surrogates and null bytes across 525 pages, indexes 1,356 clean semantic chunks into 384-dimensional ChromaDB embeddings, and streams strictly page-cited answers via Groq Llama 3.3 70B.',
    featured: false,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/advanced_rag_demo_editorial.mp4',
    demoDuration: '01:02',
    demoLabel: 'Document Retrieval & Citation Verification Walkthrough',
    regionLabel: 'Citation RAG',
    kpis: [
      { value: '525', label: 'PDF Pages', sublabel: 'Ingested & sanitized cleanly', accent: 'blue' },
      { value: '1,356', label: 'Clean Chunks', sublabel: 'UTF-16 / null-byte sanitized', accent: 'blue' },
      { value: '384-D', label: 'ChromaDB Index', sublabel: 'all-MiniLM-L6-v2 embeddings', accent: 'emerald' },
      { value: 'Llama 3.3', unit: '70B', label: 'Grounded Q&A', sublabel: 'Verifiable page citations', accent: 'blue' },
    ],
    tools: ['LangChain', 'ChromaDB', 'MiniLM-L6-v2', 'Llama 3.3 70B', 'Python'],
    howItWorks: [
      {
        step: 'Step 01 · Sanitization',
        title: 'clean_text_for_chroma()',
        description:
          'Eliminates malformed UTF-16 surrogates, null bytes, and OCR artifacts across 525 PDF pages before chunking.',
        icon: 'shield',
      },
      {
        step: 'Step 02 · Vector Retrieval',
        title: '384-D ChromaDB Search',
        description:
          'Encodes 1,356 overlapping semantic chunks with all-MiniLM-L6-v2 and retrieves top-k evidence with page metadata.',
        icon: 'database',
      },
      {
        step: 'Step 03 · Synthesis',
        title: 'Llama 3.3 70B Citations',
        description:
          'Streams concise grounded answers through Groq Llama 3.3 70B anchored directly to exact source document pages.',
        icon: 'sparkles',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/Advanced-RAG-Pipeline',
    visualTheme: 'rag-pipeline',
  },
  {
    slug: 'telecom-churn-assistant',
    index: '07',
    category: 'Research & ML',
    categoryEyebrow: 'Local Privacy-First ML + LLM',
    shortTag: 'Privacy AI',
    title: 'Telecom Churn Assistant',
    cardBadge: '~80% Recall',
    cardOneLiner: 'Offline privacy-first retention copilot with XGBoost and Qwen2.5.',
    tagline:
      'Zero-cloud-PII retention copilot pairing SMOTE XGBoost (~80% recall) with a 100% offline local Qwen2.5-1.5B-Instruct advisor.',
    summary:
      'Privacy-preserving telecom retention assistant pairing SMOTE XGBoost (0.28 threshold) with 100% offline local Qwen2.5-1.5B-Instruct via FastAPI and Streamlit.',
    aboutExtended:
      'Enterprise telecom customer records cannot leave private infrastructure. This system addresses class imbalance with SMOTE + tuned XGBoost (calibrated 0.28 decision threshold reaching ~80% churn recall and ~81% 5-fold CV accuracy), then hands risk drivers directly to a 100% offline Qwen2.5-1.5B-Instruct model over FastAPI to craft tailored retention playbooks with zero cloud PII exposure.',
    featured: false,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/telecom_churn_demo_editorial.mp4',
    demoDuration: '00:56',
    demoLabel: 'Offline Churn Prediction & Local Retention Playbook',
    regionLabel: 'Zero Cloud PII',
    kpis: [
      { value: '~80%', label: 'Churn Recall', sublabel: 'Calibrated 0.28 threshold', accent: 'blue' },
      { value: '~81%', label: '5-Fold CV Acc', sublabel: 'SMOTE + XGBoost pipeline', accent: 'blue' },
      { value: 'Qwen2.5', unit: '1.5B', label: 'Offline Local LLM', sublabel: 'FastAPI + Streamlit runtime', accent: 'emerald' },
      { value: '0%', label: 'Cloud PII Sent', sublabel: '100% air-gapped inference', accent: 'blue' },
    ],
    tools: ['XGBoost', 'SMOTE', 'Qwen2.5-1.5B', 'FastAPI', 'Streamlit'],
    howItWorks: [
      {
        step: 'Step 01 · Risk Scoring',
        title: 'SMOTE + XGBoost',
        description:
          'Balances minority churn profiles and scores subscriber risk with a recall-tuned 0.28 decision threshold.',
        icon: 'cpu',
      },
      {
        step: 'Step 02 · Local Advisor',
        title: 'Offline Qwen2.5-1.5B',
        description:
          'Generates personalized customer retention recommendations completely on-premise with zero external API calls.',
        icon: 'lock',
      },
      {
        step: 'Step 03 · Operator UI',
        title: 'FastAPI + Streamlit',
        description:
          'Delivers sub-second churn diagnostics and actionable outreach scripts for telecom retention specialists.',
        icon: 'terminal',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/Telecom_churn_project',
    visualTheme: 'churn-local',
  },
  {
    slug: 'ml-from-scratch',
    index: '08',
    category: 'Research & ML',
    categoryEyebrow: 'First-Principles Math & NN',
    shortTag: 'Pure NumPy',
    title: 'ML from Scratch (Pure NumPy)',
    cardBadge: 'Pure NumPy',
    cardOneLiner: 'Core regression and neural networks built from scratch without frameworks.',
    tagline:
      'Pure NumPy implementations of Gradient Descent, Normal Equation polynomial regression, and Fashion-MNIST neural network backpropagation.',
    summary:
      'From-scratch mathematical implementations of Gradient Descent, Multivariate & Polynomial Regression, and Neural Network backpropagation without ML frameworks.',
    aboutExtended:
      'Built purely in NumPy with zero scikit-learn or PyTorch abstractions to master optimization dynamics from first principles: vectorized Gradient Descent, closed-form Normal Equation polynomial sweeps (d=1 to d=5 across 10,000+ rows), and full forward/backward differentiation with cross-entropy loss on Fashion-MNIST.',
    featured: false,
    mediaType: 'video',
    demoVideoUrl: 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/ml_from_scratch_chalkboard_demo.mp4',
    demoDuration: '00:52',
    demoLabel: 'Optimization Trajectories & Pure NumPy Backprop',
    regionLabel: 'First Principles',
    kpis: [
      { value: '100%', label: 'Pure NumPy', sublabel: 'Zero ML framework deps', accent: 'blue' },
      { value: '10,000+', label: 'Dataset Rows', sublabel: 'Vectorized matrix training', accent: 'blue' },
      { value: 'd=1→5', label: 'Normal Equation', sublabel: 'Bias-variance polynomial sweep', accent: 'emerald' },
      { value: 'Backprop', label: 'Fashion-MNIST NN', sublabel: 'Manual chain-rule gradients', accent: 'blue' },
    ],
    tools: ['Python', 'NumPy', 'Linear Algebra', 'Backpropagation'],
    howItWorks: [
      {
        step: 'Step 01 · Optimization',
        title: 'Vectorized Gradient Descent',
        description:
          'Derives analytical MSE & cross-entropy gradients in pure NumPy with learning-rate convergence diagnostics.',
        icon: 'cpu',
      },
      {
        step: 'Step 02 · Linear Algebra',
        title: 'Closed-Form Normal Eq.',
        description:
          'Solves multivariate & polynomial regression (degrees 1 through 5) over 10,000+ rows via direct matrix inversion.',
        icon: 'layers',
      },
      {
        step: 'Step 03 · Deep Learning',
        title: 'Fashion-MNIST Backprop',
        description:
          'Trains a multi-layer neural network from scratch with manual ReLU/Softmax activations and analytical backpropagation.',
        icon: 'sparkles',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/machine_learning_from_scratch',
    visualTheme: 'numpy-ml',
  },
  {
    slug: 'flight-reliability-bi',
    index: '09',
    category: 'BI & Analytics',
    categoryEyebrow: 'BI & Analytics · Power BI',
    shortTag: 'BI & Analytics',
    title: 'Flight Reliability & Delay Analytics Hub',
    cardBadge: '2M+ Flights',
    cardOneLiner: 'Power BI aviation analytics hub auditing 2M+ flight records and delay root causes.',
    tagline:
      'Power BI aviation analytics hub auditing 2M+ flight records, fleet on-time performance, and arrival delay root causes.',
    summary:
      'Power BI aviation analytics hub auditing 2M+ flight records, 5,000+ unique aircraft, and 1B+ miles analyzed with flight drill-through auditing.',
    aboutExtended:
      'An end-to-end Power BI Star Schema analytics hub built to evaluate fleet reliability across more than 2M+ flight records, 5,000+ unique aircraft, and 1B+ miles analyzed. Combines executive OTP monitoring with a dedicated flight drill-through audit page to isolate cascading evening cancellations and bottleneck origins.',
    insights: [
      'Late Aircraft and Carrier Delays are the primary drivers of operational disruption across 2M+ flights.',
      'Evening flights show the highest cancellation spike (203 cases) due to cascading daily delays.',
      'CMX and PLN emerge as top bottleneck origins with 90–120 min average arrival delays, auditable via integrated drill-through.',
    ],
    featured: false,
    mediaType: 'gallery',
    galleryImages: [
      {
        label: 'Executive Dashboard',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/4%20-%20Flight%20Reliability%20%26%20Delay%20Analytics%20Hub/images/dashboard.png',
      },
      {
        label: 'Flight Drill-Through Audit',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/4%20-%20Flight%20Reliability%20%26%20Delay%20Analytics%20Hub/images/details.png',
      },
    ],
    demoDuration: '2 Views',
    demoLabel: 'Interactive Power BI Dashboard Gallery',
    regionLabel: 'Aviation BI',
    kpis: [
      { value: '2M+', label: 'Flight Records', sublabel: 'Operational reliability audit', accent: 'cyan' },
      { value: '5,000+', label: 'Unique Aircraft', sublabel: 'Fleet-level coverage', accent: 'cyan' },
      { value: '1B+', label: 'Miles Analyzed', sublabel: 'Route distance tracked', accent: 'cyan' },
      { value: '11.02%', label: 'Fleet OTP', sublabel: 'On-time performance rate', accent: 'emerald' },
    ],
    tools: ['Power BI', 'DAX', 'Power Query', 'Star Schema'],
    howItWorks: [
      {
        step: 'Step 01 · ETL & Schema',
        title: 'Power Query Star Schema',
        description:
          'Shapes 2M+ flight records into a clean Star Schema model optimized for fast cross-filtering across airlines, routes, and schedules.',
        icon: 'database',
      },
      {
        step: 'Step 02 · Delay Attribution',
        title: 'Root-Cause DAX Measures',
        description:
          'Separates Late Aircraft, Carrier, and time-of-day cancellation spikes (203 evening cases) using centralized DAX KPIs.',
        icon: 'cpu',
      },
      {
        step: 'Step 03 · Operational Audit',
        title: 'Flight Drill-Through View',
        description:
          'Lets analysts drill directly into bottleneck origins such as CMX and PLN (90–120 min average arrival delays).',
        icon: 'eye',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/ITI-powerbi-dashboards',
    visualTheme: 'bi-flight',
  },
  {
    slug: 'executive-sales-bi',
    index: '10',
    category: 'BI & Analytics',
    categoryEyebrow: 'BI & Analytics · Power BI',
    shortTag: 'BI & Analytics',
    title: 'Executive & Strategic Sales BI Suite',
    cardBadge: '123.22M Revenue',
    cardOneLiner: 'Multi-page Power BI Star Schema sales suite tracking 31K orders and 123.22M revenue.',
    tagline:
      'Multi-page Power BI Star Schema sales suite tracking 31K orders, 123.22M total due, territory mix, and product drill-through.',
    summary:
      'Multi-page Power BI Star Schema sales suite with centralized DAX measures tracking 31K total orders, 123.22M total due, and 109.85M subtotal.',
    aboutExtended:
      'A multi-page Power BI executive suite engineered on a Star Schema data model with centralized DAX measures. Tracks 31K total orders, 123.22M Total Due, and 109.85M Subtotal across Order, Due, and Ship date timelines, with interactive Channel & Territory breakdowns and Product Drill-Through pages.',
    insights: [
      'Online sales channels significantly outperform offline personnel channels across Order, Due, and Ship date timelines.',
      'Bikes dominate total revenue volume while Australia, Southwest, and Canada lead territory performance.',
      'Centralized DAX measures and Product Drill-Through enable granular salesperson and subcategory financial audits.',
    ],
    featured: false,
    mediaType: 'gallery',
    galleryImages: [
      {
        label: 'Strategic Sales Overview',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/3%20-%20Strategic%20Sales%20Executive%20Insights/images/dashbord1.png',
      },
      {
        label: 'Channel & Territory Insights',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/3%20-%20Strategic%20Sales%20Executive%20Insights/images/dashboard2.png',
      },
      {
        label: 'Product Drill-Through',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/3%20-%20Strategic%20Sales%20Executive%20Insights/images/product-details.png',
      },
      {
        label: 'Executive Sales Dashboard',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/2%20-%20Executive%20Sales%20Performance%20Dashboard/images/dashboard.png',
      },
      {
        label: 'Star Schema Data Model',
        url: 'https://raw.githubusercontent.com/Mohamed-Elmasry16/ITI-powerbi-dashboards/main/3%20-%20Strategic%20Sales%20Executive%20Insights/images/star.png',
      },
    ],
    demoDuration: '5 Views',
    demoLabel: 'Multi-Page Power BI Dashboard Suite',
    regionLabel: 'Enterprise Sales BI',
    kpis: [
      { value: '31K', label: 'Total Orders', sublabel: 'Multi-channel order volume', accent: 'cyan' },
      { value: '123.22M', label: 'Total Due', sublabel: 'Gross billed revenue', accent: 'emerald' },
      { value: '109.85M', label: 'Subtotal', sublabel: 'Product sales subtotal', accent: 'cyan' },
      { value: 'Star Schema', label: 'Drill-Through', sublabel: 'Centralized DAX model', accent: 'cyan' },
    ],
    tools: ['Power BI', 'Power Query', 'DAX', 'Data Modeling'],
    howItWorks: [
      {
        step: 'Step 01 · Data Modeling',
        title: 'Star Schema Foundation',
        description:
          'Models orders, territories, products, and multi-role dates (Order, Due, Ship) cleanly in a Power BI Star Schema.',
        icon: 'database',
      },
      {
        step: 'Step 02 · Financial KPIs',
        title: 'Centralized DAX Suite',
        description:
          'Computes Total Due (123.22M), Subtotal (109.85M), and online vs offline channel performance consistently across views.',
        icon: 'layers',
      },
      {
        step: 'Step 03 · Deep Dives',
        title: 'Product Drill-Through',
        description:
          'Connects executive territory overview directly into salesperson and subcategory financial audit screens.',
        icon: 'eye',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/ITI-powerbi-dashboards',
    visualTheme: 'bi-sales',
  },
  {
    slug: 'product-sales-analysis',
    index: '11',
    category: 'BI & Analytics',
    categoryEyebrow: 'BI & Analytics · Python Statistics',
    shortTag: 'BI & Analytics',
    title: 'Product Sales Strategy Analysis (Pens & Printers)',
    cardBadge: '15,000 Orders',
    cardOneLiner: 'Python statistical evaluation of 3 B2B sales channels across 15,000 orders and 50 states.',
    tagline:
      'Python statistical evaluation comparing Email, Call, and Email+Call B2B sales channels across 15,000 orders and 50 US states.',
    summary:
      'Statistical B2B sales channel evaluation in Python across 15,000 orders ($1.31M total revenue) and 50 US states over 6 weeks.',
    aboutExtended:
      'A Python exploratory and statistical evaluation for Pens & Printers assessing three B2B sales channels—Email (7,466 orders), Call (4,962), and Email+Call (2,572)—over a 6-week launch across 50 US states. Standardized inconsistent channel labels, imputed 1,074 missing revenue values, and recommended an optimal channel mix balancing rep time against revenue per customer.',
    insights: [
      'Cleaned and validated 15,000 records across 50 US states, standardizing sales methods and imputing 1,074 missing revenue values.',
      'Compared Email (7,466 orders), Call (4,962), and Email+Call (2,572) strategies across revenue yield and customer retention.',
      'Delivered actionable channel-mix recommendations balancing sales rep time cost against revenue per customer.',
    ],
    featured: false,
    mediaType: 'gallery',
    galleryImages: [],
    demoDuration: 'Summary',
    demoLabel: 'Channel Mix Analytical Overview — Email vs Call vs Email+Call',
    regionLabel: '50 US States',
    kpis: [
      { value: '15,000', label: 'Orders Analyzed', sublabel: 'Validated B2B dataset', accent: 'cyan' },
      { value: '$1.31M', label: 'Total Revenue', sublabel: 'Across 3 sales methods', accent: 'emerald' },
      { value: '1,074', label: 'Imputed Values', sublabel: 'Missing revenue cleaned', accent: 'cyan' },
      { value: '50 States', label: '6 Weeks', sublabel: 'US rollout window', accent: 'cyan' },
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Jupyter'],
    howItWorks: [
      {
        step: 'Step 01 · Data Cleaning',
        title: 'Validation & Imputation',
        description:
          'Audits 15,000 records across 50 states, standardizes sales method categories, and imputes 1,074 missing revenue entries.',
        icon: 'database',
      },
      {
        step: 'Step 02 · Channel Analysis',
        title: '3-Method Comparison',
        description:
          'Evaluates Email (7,466), Call (4,962), and Email+Call (2,572) orders across revenue yield and retention over 6 weeks.',
        icon: 'cpu',
      },
      {
        step: 'Step 03 · Strategy Output',
        title: 'Channel-Mix Playbook',
        description:
          'Delivers clear commercial guidance balancing sales rep effort against revenue per customer.',
        icon: 'sparkles',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/Product_Sales_Analysis-Pens-and-Printers-',
    visualTheme: 'bi-channel-eval',
  },
  {
    slug: 'excel-churn-dashboard',
    index: '12',
    category: 'BI & Analytics',
    categoryEyebrow: 'BI & Analytics · Microsoft Excel',
    shortTag: 'BI & Analytics',
    title: 'Customer Churn Executive Dashboard (Excel)',
    cardBadge: 'Excel BI',
    cardOneLiner: 'Interactive Excel BI dashboard uncovering telecom customer churn drivers and at-risk segments.',
    tagline:
      'Interactive Excel BI dashboard uncovering telecom churn drivers, contract risk tiers, and regional attrition patterns.',
    summary:
      'Interactive Microsoft Excel Pivot Table BI dashboard isolating Month-to-Month contract risk, <5GB unlimited churn, California hotspot, and competitor switching.',
    aboutExtended:
      'An interactive executive churn analysis built in Microsoft Excel using Pivot Tables and dynamic BI visuals. Pinpoints the highest-risk telecom subscriber cohorts—including senior and new Month-to-Month contract holders, under-utilized unlimited-plan customers (<5GB/month), competitor-driven exits, and elevated regional churn in California.',
    insights: [
      'Senior customers and new Month-to-Month subscribers exhibit sharply higher churn than long-term contract holders.',
      'Unlimited-plan users consuming under 5GB/month churn heavily due to low perceived value-for-money.',
      'Competitor switching is the #1 exit driver, with California showing the highest regional churn rate.',
    ],
    featured: false,
    mediaType: 'gallery',
    galleryImages: [
      {
        label: 'Customer Churn Executive Dashboard (Excel)',
        url: '/assets/excel-churn-dashboard.png',
        originalUrl: '/assets/aistudio/1_3_investigating_churn_4ee12ff7.pdf',
      },
    ],
    demoDuration: '1 View',
    demoLabel: 'Customer Churn Executive Dashboard (Excel)',
    regionLabel: 'Excel BI',
    kpis: [
      { value: 'Month-to-Month', label: 'Top Risk', sublabel: 'Highest contract churn', accent: 'cyan' },
      { value: '<5GB', label: 'Unlimited Churn', sublabel: 'Low value-for-money cohort', accent: 'cyan' },
      { value: 'California', label: 'Highest Churn', sublabel: 'Top regional churn rate', accent: 'cyan' },
      { value: 'Competitors', label: '#1 Driver', sublabel: 'Primary exit reason', accent: 'emerald' },
    ],
    tools: ['Microsoft Excel', 'Pivot Tables', 'BI Dashboards', 'Data Analysis'],
    howItWorks: [
      {
        step: 'Step 01 · Segmentation',
        title: 'Pivot Table Profiling',
        description:
          'Cross-tabulates contract length, age demographics, data usage tiers, and state geography in Excel Pivot Tables.',
        icon: 'database',
      },
      {
        step: 'Step 02 · Risk Discovery',
        title: 'Usage & Contract Signals',
        description:
          'Exposes high churn among Month-to-Month contracts and unlimited-plan customers consuming under 5GB/month.',
        icon: 'layers',
      },
      {
        step: 'Step 03 · Executive View',
        title: 'Actionable Churn Drivers',
        description:
          'Highlights competitor switching as the #1 exit driver and flags California as the highest regional churn hotspot.',
        icon: 'eye',
      },
    ],
    repoUrl: 'https://github.com/Mohamed-Elmasry16/Data_Analysis',
    visualTheme: 'bi-excel-churn',
  },
];

export const TOOLS_AND_STACK: ToolItem[] = [
  // Row 1
  { id: 'python', name: 'Python' },
  { id: 'pytorch', name: 'PyTorch' },
  { id: 'langchain', name: 'LangChain' },
  { id: 'chromadb', name: 'ChromaDB' },
  { id: 'xgboost', name: 'XGBoost' },
  // Row 2
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'supabase', name: 'Supabase' },
  { id: 'sql', name: 'SQL' },
  { id: 'powerbi', name: 'Power BI' },
  { id: 'fastapi', name: 'FastAPI' },
  // Row 3
  { id: 'react', name: 'React' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'docker', name: 'Docker' },
  { id: 'azure', name: 'Azure' },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'oci-ai-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'Oct 30, 2025',
    category: 'AI & ML',
    credentialId: '323443246OCI25AICFA',
    previewImage:
      '/assets/certs/Oracle_Cloud_Infrastructure_2025_Certified_AI_Foundations_Associate_c1fd14fb.jpg',
    fileUrl:
      '/assets/aistudio/Oracle_Cloud_Infrastructure_2025_Certified_AI_Foundations_Associate_c1fd14fb.pdf',
    fileType: 'pdf',
  },
  {
    id: 'iti-generative-ai',
    title: 'Generative AI — Artificial Intelligence Academy',
    issuer: 'ITI Mahara-Tech',
    date: 'Jun 29, 2026',
    category: 'AI & ML',
    credentialId: 'iR0TTl5Ue8',
    previewImage: '/assets/certs/Genrative-AI_56ca87eb.jpg',
    fileUrl: '/assets/aistudio/Genrative-AI_56ca87eb.pdf',
    fileType: 'pdf',
  },
  {
    id: 'iti-practical-ml',
    title: 'Practical Machine Learning for Data Scientists',
    issuer: 'ITI Mahara-Tech',
    date: 'Jun 24, 2026',
    category: 'AI & ML',
    credentialId: 'My6DEsXuFr',
    previewImage: '/assets/certs/practical_Machine_Learning__for_Data_scince_2ba3b2a2.jpg',
    fileUrl: '/assets/aistudio/practical_Machine_Learning__for_Data_scince_2ba3b2a2.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-ade-sql',
    title: 'Associate Data Engineer in SQL (28 HR Track)',
    issuer: 'DataCamp',
    date: 'Jun 26, 2026',
    category: 'SQL & Data Engineering',
    credentialId: '#882,114',
    previewImage: '/assets/certs/Associate_Data_Engineer_in_SQL_b44b031b.jpg',
    fileUrl: '/assets/aistudio/Associate_Data_Engineer_in_SQL_b44b031b.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-python-data-associate',
    title: 'Python Data Associate Certification',
    issuer: 'DataCamp',
    date: 'Jul 05, 2025',
    category: 'Data Science & Python',
    credentialId: 'PDA0011678115836',
    previewImage: '/assets/certs/Python_Data_Associate_9bc7eb9d.jpg',
    fileUrl: '/assets/aistudio/Python_Data_Associate_9bc7eb9d.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-associate-data-analyst',
    title: 'Associate Data Analyst Certification',
    issuer: 'DataCamp',
    date: 'Jun 21, 2025',
    category: 'Analytics',
    credentialId: 'DAA0016381935827',
    previewImage: '/assets/certs/ASSOCIATE_DATA_ANALYST_46fbede1.jpg',
    fileUrl: '/assets/aistudio/ASSOCIATE_DATA_ANALYST_46fbede1.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-sql-associate',
    title: 'SQL Associate Certification',
    issuer: 'DataCamp',
    date: 'May 16, 2025',
    category: 'SQL & Data Engineering',
    credentialId: 'SQA0019736967195',
    previewImage: '/assets/certs/SQL_ASSOCIATE_b4ba0d03.jpg',
    fileUrl: '/assets/aistudio/SQL_ASSOCIATE_b4ba0d03.pdf',
    fileType: 'pdf',
  },
  {
    id: 'deloitte-data-analytics',
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Jul 12, 2025',
    category: 'Analytics',
    credentialId: 'CdhK24TAwtZkqkJDp',
    previewImage: '/assets/certs/Deloitte_Australia_-_Data_Analytics_Job_Simulation_f6705bc8.jpg',
    fileUrl: '/assets/aistudio/Deloitte_Australia_-_Data_Analytics_Job_Simulation_f6705bc8.pdf',
    fileType: 'pdf',
  },
  {
    id: 'stanford-advanced-learning',
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford',
    date: 'Jan 13, 2024',
    category: 'AI & ML',
    credentialId: 'YJTCBF3SZ55B',
    previewImage: '/assets/certs/Advanced_Learning_Algorithms_b2443732.jpg',
    fileUrl: '/assets/aistudio/Advanced_Learning_Algorithms_b2443732.pdf',
    fileType: 'pdf',
  },
  {
    id: 'stanford-supervised-ml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford',
    date: 'Dec 17, 2023',
    category: 'AI & ML',
    credentialId: 'B5U6YMNGM4UR',
    previewImage: '/assets/certs/Supervised_Machine_Learning_e4913ef6.jpg',
    fileUrl: '/assets/aistudio/Supervised_Machine_Learning_e4913ef6.pdf',
    fileType: 'pdf',
  },
  {
    id: 'deeplearning-math-ml',
    title: 'Mathematics for Machine Learning and Data Science Specialization',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'Nov 20, 2023',
    category: 'AI & ML',
    credentialId: 'ND4AJN4YABQF',
    honors: '3-Course Specialization',
    previewImage: '/assets/certs/Mathematics_for_Machine_Learning_dfe76248.jpg',
    fileUrl: '/assets/aistudio/Mathematics_for_Machine_Learning_dfe76248.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ibm-databases-sql-honors',
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM · Coursera',
    date: 'Jul 26, 2023',
    category: 'SQL & Data Engineering',
    credentialId: 'TL47J62FVNAM',
    honors: 'With Honors',
    previewImage: '/assets/certs/Databases_and_SQL_for_Data_Science_with_Python_ad26b744.jpg',
    fileUrl: '/assets/aistudio/Databases_and_SQL_for_Data_Science_with_Python_ad26b744.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ibm-python-project-ds',
    title: 'Python Project for Data Science',
    issuer: 'IBM · Coursera',
    date: 'Jun 22, 2023',
    category: 'Data Science & Python',
    credentialId: 'S7YVL22F7EFP',
    previewImage: '/assets/certs/Python_Project_for_Data_Science_0b58ebc9.jpg',
    fileUrl: '/assets/aistudio/Python_Project_for_Data_Science_0b58ebc9.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ibm-python-ds-ai',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    date: 'Jun 18, 2023',
    category: 'Data Science & Python',
    credentialId: '3FY7ZPKTNVPF',
    previewImage: '/assets/certs/Python_for_Data_Science__AI___Development_d3adfe29.jpg',
    fileUrl: '/assets/aistudio/Python_for_Data_Science__AI___Development_d3adfe29.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ibm-tools-ds',
    title: 'Tools for Data Science',
    issuer: 'IBM · Coursera',
    date: 'Apr 23, 2023',
    category: 'Data Science & Python',
    credentialId: '8LTNRWGJDPY2',
    previewImage: '/assets/certs/Tools_for_Data_Science_6c6d69a5.jpg',
    fileUrl: '/assets/aistudio/Tools_for_Data_Science_6c6d69a5.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ibm-what-is-ds',
    title: 'What is Data Science?',
    issuer: 'IBM · Coursera',
    date: 'Mar 25, 2023',
    category: 'Data Science & Python',
    credentialId: 'QN2LV5GUJ3ZU',
    previewImage: '/assets/certs/What_is_Data_Science_b42bae19.jpg',
    fileUrl: '/assets/aistudio/What_is_Data_Science_b42bae19.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-joining-sql',
    title: 'Joining Data in SQL',
    issuer: 'DataCamp',
    date: 'Apr 10, 2025',
    category: 'SQL & Data Engineering',
    credentialId: '#40,074,790',
    previewImage: '/assets/certs/Joining_Data_in_SQL_2e3423a7.jpg',
    fileUrl: '/assets/aistudio/Joining_Data_in_SQL_2e3423a7.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-intermediate-sql',
    title: 'Intermediate SQL',
    issuer: 'DataCamp',
    date: 'Apr 06, 2025',
    category: 'SQL & Data Engineering',
    credentialId: '#40,022,781',
    previewImage: '/assets/certs/Intermediate_SQL_9de6c6fd.jpg',
    fileUrl: '/assets/aistudio/Intermediate_SQL_9de6c6fd.pdf',
    fileType: 'pdf',
  },
  {
    id: 'datacamp-intro-sql',
    title: 'Introduction to SQL',
    issuer: 'DataCamp',
    date: 'Apr 05, 2025',
    category: 'SQL & Data Engineering',
    credentialId: '#40,006,460',
    previewImage: '/assets/certs/Introduction_to_SQL_ebd6a16e.jpg',
    fileUrl: '/assets/aistudio/Introduction_to_SQL_ebd6a16e.pdf',
    fileType: 'pdf',
  },
  {
    id: 'coursera-linear-regression-numpy',
    title: 'Linear Regression with NumPy and Python',
    issuer: 'Coursera Project Network',
    date: 'Apr 28, 2023',
    category: 'AI & ML',
    credentialId: '5QQBTMJT2RP4',
    previewImage: '/assets/certs/Linear_Regression_with_Nump_and_Python_0689ea0f.jpg',
    fileUrl: '/assets/aistudio/Linear_Regression_with_Nump_and_Python_0689ea0f.pdf',
    fileType: 'pdf',
  },
  {
    id: 'coursera-excel-data-analysis',
    title: 'Introduction to Data Analysis using Microsoft Excel',
    issuer: 'Coursera Project Network',
    date: 'Apr 26, 2023',
    category: 'Analytics',
    credentialId: 'RDWCRAP27UG8',
    previewImage: '/assets/certs/Introduction_to_Data_Analysis_using_Microsoft_Excel_d3d38b8c.jpg',
    fileUrl: '/assets/aistudio/Introduction_to_Data_Analysis_using_Microsoft_Excel_d3d38b8c.pdf',
    fileType: 'pdf',
  },
  {
    id: 'hackerrank-sql-basic',
    title: 'SQL (Basic) Skill Certification',
    issuer: 'HackerRank',
    date: 'Jul 30, 2023',
    category: 'SQL & Data Engineering',
    credentialId: 'D8C61869AE32',
    previewImage: '/assets/certs/SQL_basic__HackerRank_68225dfd.jpg',
    fileUrl: '/assets/aistudio/SQL_basic__HackerRank_68225dfd.pdf',
    fileType: 'pdf',
  },
  {
    id: 'hackerrank-python-basic',
    title: 'Python (Basic) Skill Certification',
    issuer: 'HackerRank',
    date: 'Mar 02, 2022',
    category: 'Data Science & Python',
    credentialId: '164D8CFAEC97',
    previewImage: '/assets/aistudio/python_basic__HackerRank_9e1d14db.png',
    fileUrl: '/assets/aistudio/python_basic__HackerRank_9e1d14db.png',
    fileType: 'png',
  },
];
