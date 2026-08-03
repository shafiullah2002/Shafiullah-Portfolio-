import {
  Bot,
  SearchCheck,
  BrainCircuit,
  Sparkles,
  Workflow,
  FileText,
  Cpu,
  PanelsTopLeft,
} from "lucide-react";

export const services = [
  {
    title: "AI Chatbots",
    description:
      "Build intelligent chatbots for websites, support systems, internal tools, and business workflows.",
    icon: Bot,
  },
  {
    title: "RAG Applications",
    description:
      "Develop grounded document assistants that answer questions using private knowledge bases and semantic search.",
    icon: SearchCheck,
  },
  {
    title: "AI Agents",
    description:
      "Create tool-using AI agents capable of reasoning, routing, memory, and multi-step execution.",
    icon: BrainCircuit,
  },
  {
    title: "LLM Applications",
    description:
      "Develop custom applications powered by OpenAI, Groq, Hugging Face, and other modern LLM providers.",
    icon: Sparkles,
  },
  {
    title: "AI Workflow Automation",
    description:
      "Automate repetitive processes with AI agents, LangGraph, APIs, and n8n integrations.",
    icon: Workflow,
  },
  {
    title: "Resume & HR Automation",
    description:
      "Build resume screening, ATS scoring, candidate matching, CV optimization, and recruitment automation systems.",
    icon: FileText,
  },
  {
    title: "AI API Development",
    description:
      "Create secure and scalable FastAPI backends for AI products and internal business systems.",
    icon: Cpu,
  },
  {
    title: "Full-Stack AI Products",
    description:
      "Build complete AI applications with React frontends, Python backends, databases, and deployment.",
    icon: PanelsTopLeft,
  },
];
