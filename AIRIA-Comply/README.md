# AIRIA-COMPLY: Autonomous Governance & Model-Agnostic SRE 🛡️✦

> **"Enterprise-Grade Agentic Governance: Moving from AI Chaos to Autonomous Compliance."**

AIRIA-Comply is a multi-agent system that automates complex business processes while enforcing strict governance. Built natively on the **AIRIA Platform**, it leverages advanced **Model Routing** to optimize operational costs and **Active Agent Workflows** to ensure every automated action is audited, scored, and safe.

---

### 📽️ The AIRIA-Native Experience
*AIRIA-Comply uses AIRIA's Routing Engine to orchestrate between Llama-3 (Efficiency) and GPT-4o (High-Stake Reasoning) in real-time.*

---

## 🏔️ The Problem: The AI Governance Rift
Enterprise automation is currently stuck in a dangerous rift. Traditional RPA is too rigid, while modern AI agents are often "black boxes" that hallucinate at scale. **AIRIA-COMPLY** is the auditable bridge, providing transparency through a live **Reasoning Stream**.

## 🗺️ System Architecture (AIRIA-Native)

### 1. AIRIA Model Routing (Cost Optimization)
Don't just use one model. AIRIA-Comply routes low-risk tasks to **Llama-3** and high-stake compliance checks to **GPT-4o** or **Claude 3.5**.
*   **Result**: Reduced operational costs by ~35% by triggering expensive models only for critical governance violations.

### 2. Active Agent Workflows (Multi-Agent Orchestration)
A 3-agent nested architecture with Human-in-the-Loop safety triggers:
- **Agent A (Collector)**: Pulls data from disparate sources (Slack, SharePoint, etc.).
- **Agent B (Compliance)**: Checks data against "Governed" logic defined in AIRIA.
- **Agent C (Human-in-the-Loop)**: If a violation is found or confidence is low, it requests admin approval before action.

### 3. AIRIA Evals (Continuous Validation)
Our system doesn't just act; it self-evaluates using AIRIA's native Evaluation features.
- **Faithfulness Score**: If the score drops below **0.8**, the agent automatically pauses and requests human review.

---

## 🏗️ Technical Stack
- **Platform**: [AIRIA](https://airia.com/) (Routing, Evals, Workflows)
- **Backend**: FastAPI, WebSockets
- **Frontend**: Next.js 14, Tailwind CSS
- **Models**: Llama-3-70B, GPT-4o, Claude 3.5 Sonnet

---

## 🚀 Quick Start (Demo Mode)

### 1. Environment Setup
```env
AIRIA_API_KEY=your_key
AIRIA_PROJECT_ID=airia-comply-001
```

### 2. Launch Stack
```powershell
.\run_airia_demo.bat
```
Visit [**http://localhost:3000**](http://localhost:3000) to see the **Reasoning Stream** in action.

---

## ❤️ Vision
AIRIA-COMPLY was built for the **AIRIA Hackathon** to prove that Agentic AI can be both autonomous and governed. By utilizing AIRIA’s complex features (Routing, Evals, HITL), we move from AI chaos to a structured, auditable enterprise future.

**"Auditable. Accountable. AIRIA-Native."**
