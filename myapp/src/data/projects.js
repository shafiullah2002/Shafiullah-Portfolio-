export const projects = [
  {
    title: "AI HR Assistant",
    category: "AI",
    summary:
      "An AI-powered HR management platform that automates recruitment, resume screening, ATS scoring, candidate ranking, interview communication, and document generation.",
    problem: "Recruitment teams needed a faster and more structured way to review resumes, rank candidates, and handle document-based communications.",
    solution:
      "Built a multi-step AI system combining LLMs, RAG, agents, and workflow orchestration to parse resumes, match them to roles, and generate structured HR outputs.",
    features: [
      "Resume upload and parsing",
      "PDF and DOCX text extraction",
      "ATS scoring",
      "Candidate ranking",
      "Job description matching",
      "Offer and interview letter generation",
      "RAG-based candidate retrieval",
    ],
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "LLMs", "RAG", "ChromaDB", "React.js"],
    architecture:
      "React Frontend → FastAPI Backend → LangGraph Workflow → AI Agents → RAG Retriever → Vector Database → LLM → Structured Response",
    github: null,
    demo: null,
    featured: true,
    caseStudy: {
      overview: "The system was designed to streamline HR operations using AI-generated insights and structured outputs.",
      workflow: "AI agents collect candidate documents, retrieve context from vector search, score them against role requirements, and return ranked recommendations.",
      challenges: "Balancing retrieval quality, document parsing consistency, and guardrails for HR workflows.",
      lessons: "Careful prompt design and workflow controls are essential for trustworthy recruitment automation.",
      future: "Extend with stronger evaluation pipelines, richer auditability, and more recruiter-focused automations.",
    },
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "AI CV Builder",
    category: "AI",
    summary:
      "An AI-powered CV generation and optimization system that creates ATS-friendly resumes based on user information and target job descriptions.",
    problem: "Users needed help translating experience into polished resumes that align with job requirements.",
    solution:
      "Built a workflow that analyzes job descriptions, extracts relevant skills, and generates tailored resume content with structured formatting.",
    features: [
      "User information collection",
      "Job description analysis",
      "ATS-friendly resume generation",
      "Skill recommendations",
      "Resume-job matching",
      "PDF resume generation",
    ],
    stack: ["Python", "FastAPI", "Generative AI", "LLMs", "Prompt Engineering", "React.js"],
    architecture:
      "User Input → Prompt Engine → LLM → Structured Resume Content → PDF Generation",
    github: null,
    demo: null,
    featured: true,
    caseStudy: {
      overview: "The product focused on helping job seekers create better resumes with AI-assisted writing.",
      workflow: "Input data is structured, job requirements are analyzed, and the model generates optimized sections for summary, experience, and skills.",
      challenges: "Maintaining clarity, correctness, and professional tone while tailoring content to different roles.",
      lessons: "Prompt templates and post-processing greatly improve output quality.",
      future: "Add more resume templates, multilingual support, and improved evaluation checks.",
    },
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Smart AI Student Guide",
    category: "RAG",
    summary:
      "A Generative AI-powered educational assistant that provides personalized support, document-based question answering, and study guidance.",
    problem: "Students needed a more conversational and context-aware way to access learning resources and academic support.",
    solution:
      "Developed a RAG-based assistant that retrieves information from educational documents and answers questions with grounded context.",
    features: [
      "Student question answering",
      "Educational document retrieval",
      "RAG-based responses",
      "Personalized study support",
      "Semantic search",
    ],
    stack: ["Python", "LangChain", "LangGraph", "RAG", "Embeddings", "FastAPI", "React.js"],
    architecture:
      "React UI → FastAPI API → Retriever → Vector Search → LLM → Context-Aware Response",
    github: null,
    demo: null,
    featured: true,
    caseStudy: {
      overview: "The assistant was built to deliver more helpful, contextual support for learners.",
      workflow: "Student queries are routed through a retriever that pulls from course documents and then generates a response grounded in the retrieved context.",
      challenges: "Ensuring retrieval quality for varied educational content and maintaining a natural conversational experience.",
      lessons: "Chunking strategy and prompt structure make a measurable difference in retrieval quality.",
      future: "Add subject-specific routing and richer memory for long-running study sessions.",
    },
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "University AI Assistant",
    category: "RAG",
    summary:
      "An AI assistant designed to answer university-related questions using university documents and structured data.",
    problem: "Students and staff needed a faster way to access university policies, guidance, and information from multiple sources.",
    solution:
      "Implemented a knowledge assistant that combines document ingestion, semantic search, and conversation memory for policy support.",
    features: [
      "PDF document ingestion",
      "CSV data handling",
      "Semantic search",
      "RAG question answering",
      "Conversation memory",
      "University policy assistance",
    ],
    stack: ["Python", "LangGraph", "LangChain", "RAG", "ChromaDB", "Embeddings", "LLMs"],
    architecture:
      " Documents → Chunking → Embeddings → Vector DB → Retriever → LangGraph → LLM Response",
    github: null,
    demo: null,
    featured: true,
    caseStudy: {
      overview: "The assistant focused on making university information easier to access and more conversational.",
      workflow: "Structured data and document embeddings are combined to retrieve relevant policy context before the LLM generates an answer.",
      challenges: "Handling both unstructured documents and structured institutional data in one workflow.",
      lessons: "Hybrid retrieval improves answer completeness for mixed data sources.",
      future: "Add role-based access and more advanced routing for domain-specific queries.",
    },
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Healthcare Clinic AI Assistant",
    category: "Agentic AI",
    summary:
      "A clinic assistant that answers patient questions related to appointments, doctors, fees, laboratory tests, prescriptions, and emergency policies.",
    problem: "Clinic teams needed a simple way to provide accurate information without manually checking multiple documentation sources.",
    solution:
      "Built an agentic assistant capable of retrieving clinic knowledge and answering context-aware questions in a structured way.",
    features: [
      "Clinic policy retrieval",
      "Appointment guidance",
      "Doctor availability information",
      "Fee-related responses",
      "Emergency policy handling",
    ],
    stack: ["Python", "LangGraph", "LangChain", "Groq", "RAG", "FastAPI"],
    architecture:
      "User Query → Agent Router → Knowledge Retriever → Policy Context → LLM Response",
    github: null,
    demo: null,
    featured: true,
    caseStudy: {
      overview: "The assistant focused on delivering helpful clinic information with minimal friction.",
      workflow: "The agent routes the request, retrieves the right knowledge, and generates a clear response tailored to the patient context.",
      challenges: "Making sure responses were accurate, safe, and easy to understand.",
      lessons: "Guardrails and structured validation are critical for domain-sensitive AI systems.",
      future: "Connect to appointment systems and richer live data sources.",
    },
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Weather AI System",
    category: "Full Stack",
    summary:
      "An AI-powered weather assistant that retrieves live weather data and generates clear, structured responses through an LLM.",
    problem: "Users wanted a more conversational experience for weather insights without reading raw API json.",
    solution:
      "Integrated a weather API with an LLM-based frontend experience and a FastAPI backend to deliver concise weather summaries.",
    features: [
      "Live weather data",
      "City-based search",
      "Structured JSON responses",
      "LLM-generated summaries",
      "Responsive interface",
    ],
    stack: ["Python", "FastAPI", "React.js", "LLMs", "LangChain", "Weather API"],
    architecture:
      "React Frontend → FastAPI → Weather API → LLM Summarizer → Structured UI Response",
    github: null,
    demo: null,
    featured: true,
    caseStudy: {
      overview: "The application emphasized turning raw weather data into a more helpful user experience.",
      workflow: "Weather data is fetched, normalized, and then summarized by the LLM for clearer end-user presentation.",
      challenges: "Designing a simple experience while still preserving reliable data handling.",
      lessons: "Simple orchestration layers can significantly improve usability.",
      future: "Add forecasting comparisons and richer historical analysis.",
    },
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Stokify Inventory Management",
    category: "Web Development",
    summary:
      "A responsive inventory management system designed to manage products, stock levels, sales, and business records.",
    problem: "Small businesses needed a practical dashboard to manage inventory and sales records more clearly.",
    solution:
      "Built a full-stack web application with reusable UI components, global state, authentication, and responsive dashboards.",
    features: [
      "Product management",
      "Stock monitoring",
      "Sales management",
      "Responsive dashboard",
      "User authentication",
    ],
    stack: ["React.js", "JavaScript", "Tailwind CSS", "Firebase", "Context API"],
    architecture: "React Frontend → Firebase Backend → Responsive Dashboard",
    github: null,
    demo: null,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Maheen Store",
    category: "Web Development",
    summary:
      "A responsive e-commerce web application featuring product browsing, cart management, and user authentication.",
    problem: "The store needed a modern, responsive storefront that could be updated quickly and easily.",
    solution:
      "Delivered a polished React-based storefront with reusable interface components and accessible interactions.",
    features: [
      "Product listing",
      "Shopping cart",
      "Firebase authentication",
      "Responsive UI",
      "Reusable React components",
    ],
    stack: ["React.js", "Tailwind CSS", "Firebase", "JavaScript"],
    architecture: "React Frontend → Firebase Auth & Data → E-Commerce Experience",
    github: null,
    demo: "https://maheen-store.vercel.app",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
  },
];

export const projectFilters = ["All", "AI", "RAG", "Agentic AI", "Full Stack", "Web Development"];
