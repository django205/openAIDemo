# Node TypeScript Perplexity Sonar & RAG Example

This repository demonstrates two simple Node.js + TypeScript applications using the [Perplexity Sonar](https://www.perplexity.ai/) model via the OpenAI SDK:

- **Direct Chat Completion**: Query Perplexity Sonar using the OpenAI SDK.
- **Simple RAG (Retrieval-Augmented Generation)**: Combine document context with LLM responses.

## Prerequisites

- Node.js (v18+ recommended)
- TypeScript

## Setup

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Configure environment variables:**

   Create a `.env` file in the project root with the following:

   ```
   PERPLEXITY_API_KEY=your-perplexity-api-key
   PERPLEXITY_BASE_URL=https://api.perplexity.ai
   ```

## Usage

### 1. Perplexity Sonar Chat Completion

See [`src/callopenaisdk.ts`](src/callopenaisdk.ts) for a simple example using the OpenAI SDK to query the Sonar model.

Run:

```sh
npx ts-node src/callopenaisdk.ts
```

### 2. Simple RAG Application

See [`src/index.ts`](src/index.ts) for a basic RAG implementation that combines document context with LLM output.

Run:

```sh
npx ts-node src/index.ts
```

## Environment Variables

- `PERPLEXITY_API_KEY`: Your Perplexity API key.
- `PERPLEXITY_BASE_URL`: The Perplexity API base URL (default: `https://api.perplexity.ai`).

## Files

- [`src/callopenaisdk.ts`](src/callopenaisdk.ts): Direct chat completion example.
- [`src/index.ts`](src/index.ts): Simple RAG application.
- [`src/calldirecturl.ts`](src/calldirecturl.ts): Direct API call example (using `fetch`).
- [`src/app.ts`](src/app.ts): Express server starter (not used in RAG/Sonar examples).

##