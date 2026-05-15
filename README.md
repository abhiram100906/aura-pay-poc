# Aura Pay: Agentic Ecommerce POC
> **Universal Commerce Protocol (UCP) + Google Gemini Integration**

Aura Pay is a high-performance Proof of Concept (POC) demonstrating the future of conversational shopping. It bridges the gap between Large Language Models (LLMs) and the **Universal Commerce Protocol (UCP)**, allowing AI agents to manage cart intents and checkout flows autonomously.

## 🏗️ Architecture
Aura Pay acts as an orchestration layer between a conversational interface and a UCP-compliant retail backend.

1.  **Intent Parser:** Utilizes Google Gemini to translate natural language (e.g., "I need a high-protein energy bar for my workout") into structured product searches.
2.  **Cart Manager:** Interfaces with UCP endpoints to manage session-based carts, executing "Add to Cart" payloads.
3.  **Checkout Orchestrator:** Handles the final UCP Checkout intent, ensuring secure transaction handoff.

## 🚀 Key Technologies
*   **Universal Commerce Protocol (UCP):** Standardized schema for agentic retail operations.
*   **Google Gemini SDK:** For intent extraction and conversational logic.
*   **TypeScript / Node.js:** Robust, type-safe backend orchestration.
*   **Docker:** Containerized deployment for scalable shared services.

## 🛠️ Getting Started

### Prerequisites
*   Node.js v18+
*   Google Gemini API Key

### Installation
```bash
npm install
cp .env.example .env
npm run dev
```

## 📜 Case Study: Principal-Level Implementation
This POC demonstrates several advanced architectural patterns:
*   **Schema Mapping:** Dynamic translation of LLM outputs to rigid UCP JSON schemas.
*   **Stateful Conversational Flows:** Maintaining context across multi-turn shopping dialogues.
*   **Security:** Implementing tokenized handoffs for final checkout to ensure the merchant remains the Merchant of Record.

---
Created by [Abhiram Mandyam](https://github.com/abhirammandyam) as part of the Live Innovation Portfolio.
