# Seven Lines

A phone-first daily practice game for two AWS AI certifications, laid out as a metro map of seven lines.

**Play:** https://elcronos.github.io/seven-lines/

## Tracks

| Track | Exam | What's inside |
|---|---|---|
| Foundations | AWS Certified AI Practitioner (AIF-C01) | 30 stations, 219 questions, including 39 exam-style ones |
| GenAI Pro | AWS Certified Generative AI Developer – Professional (AIP-C01) | 30 stations, 279 questions, including 51 exam-style ones |

Switch tracks at the top of any screen. Each track keeps its own progress, rank and spaced-repetition schedule; the day streak is shared.

## Modes

- **Today's run**: reviews due today first, then new questions. Keeps the streak.
- **Exam drill**: 20 exam-style questions, weighted by domain (Pro track), no hints, scored by line.
- **Exam style**: scenario questions, choose-two and match-up, in the format the real exams use.
- **Pick your topics**, **True or trap**, **Which service**, **Line it up**, **Second look**.

## GenAI Pro lines and exam domains

| Line | Covers |
|---|---|
| 1 Models and inference | D1 model selection, D2 deployment |
| 2 Knowledge and RAG | D1 data, vector stores, retrieval |
| 3 Prompts and model APIs | D1 prompt governance, D2 FM APIs |
| 4 Agents and tools | D2 agents, MCP, A2A, AgentCore |
| 5 Integration and delivery | D2 enterprise integration, CI/CD |
| 6 Safety and governance | D3 |
| 7 Optimise, evaluate, debug | D4 and D5 |

## Accuracy notes

The GenAI Pro questions were written from a set of AIP-C01 study notes. Several "hard limits" in those notes are out of date, and the game teaches the current behaviour and treats the old claims as traps:

- Bedrock Knowledge Bases hybrid search is not OpenSearch-only: since April 2025 it also works on Aurora/RDS and MongoDB vector stores with a filterable text field.
- Bedrock fine-tuning does not require a customer managed KMS key. Custom models use AWS owned keys by default.
- The API Gateway REST 29-second integration timeout is a default. Regional and private REST APIs can raise it with a quota request.
- Custom models are not Provisioned-Throughput-only. Supported models can use on-demand custom model deployment.
- Titan Text Embeddings V2 defaults to 1,024 dimensions (1,536 was Titan V1).

AWS changes often. Check anything surprising against the AWS documentation.

## Run locally

It's a static site: open `index.html`, or serve the folder with any static server. Progress is stored in the browser's localStorage.
