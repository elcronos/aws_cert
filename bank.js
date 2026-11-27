/* Question bank. Facts follow glucolte.github.io/study/aiAWSServices.
   Item shapes:
   ["mc",  station, question, [correct, wrong, wrong, wrong], why]
   ["tf",  station, statement, true|false, why]
   ["ord", station, prompt, [steps in the right order], why] */
window.BANK = {
  layers: [
    { id: "life", n: 1, name: "Model lifecycle", flow: "Select, customize, evaluate, release, monitor" },
    { id: "know", n: 2, name: "Knowledge", flow: "Source, preprocess, ingest, store, retrieve" },
    { id: "run", n: 3, name: "Runtime", flow: "User, retrieval, prompt, model, response" },
    { id: "orch", n: 4, name: "Orchestration", flow: "Who chooses the next step" },
    { id: "sec", n: 5, name: "Security", flow: "Identity, access, isolation, content safety" },
    { id: "eval", n: 6, name: "Evaluation", flow: "Quality before release, evidence in production" },
    { id: "pkg", n: 7, name: "Packaged and connected", flow: "Buy or build, then wire it together" }
  ],
  stations: [
    { id: "life-custom", l: "life", name: "Select and customize", notes: [
      "Evaluate the unchanged baseline first, then escalate: prompt, then RAG, then customization you can justify.",
      "RAG (Bedrock Knowledge Bases) is for current or private facts with citations.",
      "Fine-tuning or LoRA is for stable behavior or style.",
      "Continued pre-training teaches broad domain language from unlabelled data.",
      "Distillation makes a smaller model. Evaluate the student itself.",
      "Tuning is not a way to refresh facts. Quantization is a separate compression technique."
    ]},
    { id: "life-host", l: "life", name: "Where the model runs", notes: [
      "Bedrock gives managed model APIs. SageMaker AI gives control of GPUs, containers and endpoints.",
      "Real-time endpoint: interactive traffic.",
      "Asynchronous Inference: large or long requests that queue (up to 1 GB, up to 1 hour).",
      "Serverless Inference: intermittent CPU work only. No GPU, even with Provisioned Concurrency.",
      "Batch Transform: offline datasets, no standing endpoint.",
      "Neo compiles for supported hardware. On Outposts or Wavelength, trace every dependency and data location."
    ]},
    { id: "life-release", l: "life", name: "Release and rollback", notes: [
      "CodePipeline and CodeBuild build and promote releases.",
      "Model Registry records approved versions. Approved does not mean deployed.",
      "AppConfig rolls out runtime settings and feature flags gradually, validated, with rollback.",
      "Parameter Store stores values. Secrets Manager holds credentials that need rotation.",
      "AWS Config records and evaluates resource compliance.",
      "Always keep a compatible rollback target, and version model, adapter, tokenizer and container together."
    ]},
    { id: "know-source", l: "know", name: "Source and prepare", notes: [
      "S3: version objects and preserve lineage.",
      "Glue: ETL, catalog and quality rules. Validate or quarantine before indexing.",
      "A Data Catalog describes data. It is not the vector index.",
      "Source updates still need ingestion before retrieval sees them.",
      "Feature Store: online store serves current features, offline S3 store holds training history. Point-in-time data avoids leakage."
    ]},
    { id: "know-extract", l: "know", name: "Extract", notes: [
      "Textract: PDFs and scans. Text, forms, tables, queries, expense and ID documents.",
      "Bedrock Data Automation: semantic business fields and media, with standard outputs or custom blueprints.",
      "Transcribe: audio. Speaker labels identify voices, not roles. Speakers are not the same as channels.",
      "Comprehend: entities, sentiment, PII. DetectSentiment scores the whole text, DetectTargetedSentiment scores each entity mention.",
      "Comprehend Medical: clinical entities and PHI. Verify redaction before writing downstream.",
      "Readable is not always faithful. Keep tables and source references before chunking."
    ]},
    { id: "know-ingest", l: "know", name: "Ingest and chunk", notes: [
      "Pipeline: parse, chunk, add metadata, embed, index.",
      "Changing the embedding model means re-embedding. Changing chunking means re-ingesting.",
      "Default chunking is sentence-aware but will not promise a rule stays with its exception.",
      "Fixed-size: you set tokens and overlap. Overlap duplicates indexed tokens.",
      "Semantic: splits on meaning, loses hierarchy, can part a rule from a distant exception.",
      "Hierarchical: match small child chunks, return the larger parent.",
      "Custom: a Lambda transformation with no-chunking. Managed embedding and indexing can stay."
    ]},
    { id: "know-store", l: "know", name: "Knowledge store", notes: [
      "OpenSearch Service: lexical, vector or hybrid search with HNSW and k-NN tuning.",
      "Aurora or RDS with pgvector: vectors beside relational transactions.",
      "S3 Vectors: storage and query economics. Check filters and latency.",
      "Neptune Analytics and GraphRAG: relationships and multi-hop evidence.",
      "Kendra: existing enterprise search. Check eligibility, ACL sync and connectors.",
      "There is no universal vector-count cutoff. Benchmark recall, latency, filtering, sync and cost."
    ]},
    { id: "know-debug", l: "know", name: "Retrieve and debug", notes: [
      "Find the first broken stage: source, extraction, sync, chunks, embeddings, trusted filters.",
      "Evidence missing: a recall problem. Evidence present but buried: reranking and context selection.",
      "Exact IDs or multi-part questions: hybrid search or query decomposition.",
      "Stale or unauthorized results: fix metadata, sync, deletion and user scope.",
      "Right context, wrong answer: look at the prompt, model, output cap and evaluation.",
      "A reranker cannot recover a candidate that was never retrieved.",
      "Derive tenant scope from trusted identity, never from what the user sends."
    ]},
    { id: "run-door", l: "run", name: "Front door and streaming", notes: [
      "API Gateway response streaming works on REST APIs only. HTTP APIs do not support it.",
      "WebSocket APIs handle bidirectional or pushed traffic.",
      "AppSync: GraphQL subscriptions, with their own auth contract.",
      "API keys and usage plans meter usage. They do not authenticate users."
    ]},
    { id: "run-infer", l: "run", name: "Prompts and inference APIs", notes: [
      "Prompt Management stores templates and versions. Prompt Optimization proposes revisions. Neither approves a release.",
      "Converse and ConverseStream share one message format across models. InvokeModel takes provider-native JSON.",
      "Key fields: modelId (path parameter), messages, inferenceConfig.maxTokens, serviceTier (default means Standard).",
      "Truncated output: check stopReason and the output-token limit.",
      "Sampling parameters change generation. They do not enlarge the context window.",
      "Input bigger than the context: select the evidence, or split and synthesize."
    ]},
    { id: "run-state", l: "run", name: "State, bots and voice", notes: [
      "DynamoDB: scoped session, job and idempotency state.",
      "DynamoDB TTL deletes asynchronously, so enforce expiry in the application.",
      "Lex: fixed intents and slots. Polly: text to speech with a choice of voice engine.",
      "The model only sees state you include in the request."
    ]},
    { id: "run-cost", l: "run", name: "Cost levers", notes: [
      "Prompt caching reuses a repeated prefix.",
      "An application answer cache needs keys with tenant, permissions, evidence version, model and prompt, and expiry.",
      "CloudFront caching is for public responses only.",
      "Intelligent Prompt Routing: managed routing, or a tested cascade of your own.",
      "Reranking can shrink retrieved context. Measure what you lose."
    ]},
    { id: "run-cap", l: "run", name: "Capacity and tiers", notes: [
      "On-demand: variable traffic, subject to quotas.",
      "Provisioned Throughput: sustained demand. Idle capacity still costs money.",
      "Cross-Region inference routes across approved destinations. Approve every one. It does not fail over your application.",
      "Batch inference: offline S3 jobs, different from one async invocation.",
      "Service tiers: Standard (default), Priority (higher scheduling priority), Flex (discounted, delay-tolerant), Reserved (monthly TPM commitment, overflow on Standard).",
      "Service tiers are not Provisioned Throughput."
    ]},
    { id: "run-slow", l: "run", name: "Slow versus starved", notes: [
      "Slow first output: measure retrieval, time to first token and transport buffering with X-Ray or OpenTelemetry.",
      "Cold start: check warm model and compute capacity separately.",
      "Independent stages running in sequence: parallelize within quotas.",
      "Bursts over capacity: pace work with SQS or SNS and review quotas.",
      "Streaming improves delivery. It adds no model throughput.",
      "Lambda runs up to 15 minutes. Reserved concurrency caps, Provisioned Concurrency warms. Neither reserves model capacity."
    ]},
    { id: "orch-drive", l: "orch", name: "Who drives the next step", notes: [
      "Known states, approvals or long waits: Step Functions Standard.",
      "Short, high-volume work: Step Functions Express.",
      "Visual GenAI pipelines with deterministic conditions: Bedrock Flows.",
      "Model-selected actions or specialists: Bedrock AgentCore, Strands, Agent Squad. Bound the loop, authority and iterations.",
      "One bounded handler: Lambda, with durable state kept outside it.",
      "Callback approval: Standard with a protected task token and a deadline. Nothing needs to run during the wait."
    ]},
    { id: "orch-sfn", l: "orch", name: "Step Functions types", notes: [
      "Standard: exactly-once, up to one year, supports callbacks and .sync jobs.",
      "Asynchronous Express: at-least-once. Synchronous Express: at-most-once, the caller waits.",
      "Express runs up to five minutes and has no callback tokens, no .sync, no Distributed Map, no Activities.",
      "The type is set at creation and cannot change.",
      "External side effects still need idempotency, whatever the type."
    ]},
    { id: "orch-events", l: "orch", name: "Events and queues", notes: [
      "EventBridge and S3 events route events with filters and rules.",
      "SQS and SNS buffer bursts: paced consumers, visibility timeouts, dead-letter queues.",
      "Direct S3 notifications cannot target Step Functions or SQS FIFO.",
      "Patterns: S3 to EventBridge to a workflow, or S3 to SQS to a paced worker.",
      "A delivered event does not prove the downstream work succeeded.",
      "Idempotency handles duplicate deliveries and stops output-trigger loops."
    ]},
    { id: "orch-agent", l: "orch", name: "Agent platform", notes: [
      "AgentCore Runtime hosts your agent code.",
      "AgentCore Gateway connects tools through Lambda and API adapters. Evaluate it before building a server.",
      "MCP standardizes how models interact with tools.",
      "AgentCore Identity handles inbound and outbound credentials.",
      "The target system still authorizes each action.",
      "Diagnose freely, mutate only with approval. Conversation memory is not the system of record."
    ]},
    { id: "orch-fail", l: "orch", name: "When things fail", notes: [
      "Transient failure or throttling: bounded retries, backoff, deadlines, idempotency.",
      "Sustained dependency failure: circuit breaker plus a permitted fallback.",
      "Runaway agent: bound iterations, tool authority, tokens and time.",
      "Regressed candidate release: halt promotion or roll back to a compatible approved version.",
      "Retry, re-planning, circuit breaking and rollback each fix a different failure."
    ]},
    { id: "sec-caller", l: "sec", name: "Who is the caller", notes: [
      "Customers and app users: Cognito user pool, then a JWT, then application authorization.",
      "Employees reaching AWS: corporate IdP, IAM Identity Center, then a role and permission set. SAML federates, SCIM provisions.",
      "External workload: OIDC issuer, then STS AssumeRoleWithWebIdentity, then temporary credentials.",
      "AWS-native workload: an IAM role through the SDK credential chain.",
      "Enterprise app authorization: Verified Permissions with Cedar. An ALLOW is a decision, not credentials.",
      "AI agents: inbound authorizer at Runtime or Gateway, outbound credentials through AgentCore Identity."
    ]},
    { id: "sec-authz", l: "sec", name: "Sign-in is not permission", notes: [
      "A JWT is not an AWS access key. SigV4 signs AWS requests with temporary credentials.",
      "SCPs and permission boundaries limit permissions. They never grant them.",
      "Gate 1: may the principal assume the role. Gate 2: may the role session do the action. Passing one does not pass the other.",
      "The backend's IAM role does not decide what each user may see. Enforce user scope in retrieval and tools.",
      "IAM Access Analyzer validates policies and reports findings. It does not authorize requests.",
      "An explicit deny wins. SCPs constrain member accounts, not the management account."
    ]},
    { id: "sec-proto", l: "sec", name: "Identity protocols", notes: [
      "JWT: a token format with iss, sub, aud, exp and a signature. Decoding is not validating.",
      "OAuth 2.0: delegated access to APIs. It does not standardize login.",
      "OIDC adds user authentication: the openid scope and an ID token.",
      "SAML 2.0: enterprise federation with XML assertions. Not a JWT.",
      "STS issues temporary AWS credentials. It is not a login protocol.",
      "Three artifacts: ID token for the client, access token for the API, AWS temporary credentials for the SDK."
    ]},
    { id: "sec-data", l: "sec", name: "Private path and data", notes: [
      "VPC endpoints and PrivateLink give a private route. They need the right endpoint, DNS and network rules.",
      "Bedrock model calls use the bedrock-runtime interface endpoint.",
      "An endpoint policy does not grant access or close other paths.",
      "Lake Formation: table, row and column access. Prevent bypass paths.",
      "S3 Object Lock gives immutability, Lifecycle gives expiry. Cover derived copies too.",
      "Macie discovers sensitive data in S3. It does not redact.",
      "S3 source permissions do not protect the indexed copies."
    ]},
    { id: "sec-safety", l: "sec", name: "Content safety", notes: [
      "Bedrock Guardrails covers model-content risks. Your application must act on block and mask results.",
      "Guardrails does not authorize access.",
      "Treat retrieved and tool content as untrusted.",
      "Validate proposed actions outside the model.",
      "Redaction: extract, detect sensitive spans, apply and verify, then send sanitized output to prompt, index and logs."
    ]},
    { id: "sec-audit", l: "sec", name: "Audit and compliance", notes: [
      "AWS Artifact: AWS's own reports and agreements, on demand.",
      "AWS Config: configuration history and rule evaluation.",
      "CloudTrail: API activity. Not a prompt-content log.",
      "Model invocation logging: opt-in capture of prompts and responses.",
      "Inspector: vulnerability scans for EC2, ECR and Lambda.",
      "Security Hub aggregates and prioritizes findings.",
      "Audit Manager collects evidence. Evidence is not certification."
    ]},
    { id: "eval-release", l: "eval", name: "Prove it before release", notes: [
      "Bedrock Evaluations: held-out retrieval and answer evaluation with rubrics.",
      "Lambda: validate schemas, and use deterministic tools for exact values.",
      "Ground Truth creates training labels. A2I routes predictions to human review.",
      "Clarify: bias analysis and explanations. Model Monitor: drift against baselines. Model Cards: intended use and limits.",
      "Compare baseline and candidate on the same critical cohorts.",
      "A finished evaluation job is not a pass. Use an explicit promote-or-halt gate."
    ]},
    { id: "eval-signals", l: "eval", name: "Evaluation signals", notes: [
      "Retrieval relevance: did retrieval find the evidence. Context relevance, evidence coverage.",
      "Grounding: are claims supported by that evidence. Faithfulness.",
      "Task accuracy: is the answer right. Correctness and completeness.",
      "Style or persona: human comparison against a shared rubric.",
      "A faithful answer can still repeat a wrong source.",
      "Evaluate retrieval separately from the answer."
    ]},
    { id: "eval-watch", l: "eval", name: "Watch production", notes: [
      "CloudWatch: tokens, failures and latency trends, with alarms.",
      "CloudWatch Synthetics: canaries for known user journeys.",
      "X-Ray and OpenTelemetry: spans and correlation IDs to find slow stages.",
      "Cost Explorer, Budgets and anomaly detection: unusual spend.",
      "Operational health and answer quality need different evidence."
    ]},
    { id: "pkg-buy", l: "pkg", name: "Buy or build", notes: [
      "Amazon Quick: a packaged employee experience. Check connectors, identity, permissions and plan.",
      "Amazon Q Business: for existing workloads. Check subscription, index choices and migration.",
      "Amazon Q Developer: developer assistance and modernization. Verify generated changes.",
      "Custom UX and business tools: build with Bedrock and AgentCore, and own the authorization."
    ]},
    { id: "pkg-arch", l: "pkg", name: "Connected architectures", notes: [
      "Documents with approval: EventBridge, Step Functions Standard with Map, Bedrock Data Automation, Bedrock, callback approval.",
      "Maintenance action: AgentCore, MCP tools for evidence, Step Functions approval, DynamoDB for action identity.",
      "Fresh governed knowledge: S3, Glue validation and redaction, Knowledge Bases sync, reranking.",
      "Voice assistant: Transcribe, ConverseStream, Polly, DynamoDB. Streaming has to be compatible at every hop.",
      "Safe promotion: CodePipeline evaluation, Model Registry approval, SageMaker AI deployment, AppConfig rollout."
    ]}
  ],
  items: [
    /* ---- Model lifecycle ---- */
    ["mc", "life-custom", "A support bot must answer from policies that change every week, and cite them. What do you reach for first?", ["RAG with Bedrock Knowledge Bases", "Fine-tune the model every week", "Continued pre-training on the policies", "Distill to a smaller model"], "RAG fits current or private facts with citations. Tuning is not a source-refresh pipeline."],
    ["mc", "life-custom", "Prompting has plateaued and you need the model to hold one stable house style. Which fits?", ["Fine-tuning or LoRA", "RAG over a style guide", "Quantization", "A larger context window"], "Fine-tuning or LoRA is the tool for stable behavior or style."],
    ["mc", "life-custom", "You hold a large pile of unlabelled domain text and want the model to absorb the domain's language broadly. Which technique?", ["Continued pre-training", "Fine-tuning on labelled pairs", "Distillation", "Prompt Optimization"], "Continued pre-training uses eligible unlabelled data for broad domain language."],
    ["tf", "life-custom", "Quantization is a kind of fine-tuning.", false, "It is a separate compression technique. It does not teach the model anything."],
    ["tf", "life-custom", "Evaluate the unchanged baseline model before you customize anything.", true, "Baseline first, then prompt, then RAG, then customization you can justify."],
    ["tf", "life-custom", "After distillation, the teacher's evaluation results cover the student too.", false, "Evaluate the student. It is a different, smaller model."],
    ["ord", "life-custom", "A model underperforms. Put the escalation in order.", ["Evaluate the baseline", "Prompt engineering", "RAG", "Justified customization"], "Cheapest and most reversible first."],

    ["mc", "life-host", "Requests arrive one by one through the day, each with a large payload and many minutes of processing. Results can be collected later. Which SageMaker option?", ["Asynchronous Inference", "Real-time endpoint", "Serverless Inference", "Batch Transform"], "Asynchronous Inference queues large or long requests, up to 1 GB and 1 hour."],
    ["mc", "life-host", "A team plans GPU inference on SageMaker Serverless with Provisioned Concurrency. What is the catch?", ["Serverless is CPU only, and Provisioned Concurrency adds no GPU", "Provisioned Concurrency only works with Batch Transform", "Serverless needs Neo compilation first", "Serverless has no cold starts, so it is redundant"], "Provisioned Concurrency warms CPU environments. It never adds GPU support."],
    ["mc", "life-host", "Score a 40 GB dataset sitting in S3 overnight. No endpoint is needed afterwards.", ["Batch Transform", "Real-time endpoint", "Asynchronous Inference", "Serverless Inference"], "Batch Transform handles offline datasets."],
    ["mc", "life-host", "You must choose the container, the GPU instance and the endpoint configuration yourself. Where does the model run?", ["SageMaker AI", "Bedrock", "Lambda", "AppConfig"], "Bedrock is managed model APIs. SageMaker AI gives control of GPUs, containers and endpoints."],
    ["tf", "life-host", "SageMaker Neo compiles models for supported hardware targets.", true, "That is exactly its job."],
    ["tf", "life-host", "Hosting the model on Outposts guarantees all data stays local.", false, "Trace every dependency and data location. A local model can still call something remote."],

    ["tf", "life-release", "A model version marked Approved in Model Registry is serving traffic.", false, "Approved is not deployed. Registry records the decision, deployment is a separate step."],
    ["mc", "life-release", "Roll a new prompt setting out to a small share of traffic, widen it gradually, and roll back if validation fails. Which service?", ["AppConfig", "Parameter Store", "Secrets Manager", "AWS Config"], "AppConfig does validated, gradual rollout of runtime settings and feature flags with rollback."],
    ["mc", "life-release", "A database password must rotate automatically. Where does it live?", ["Secrets Manager", "Parameter Store", "AppConfig", "Model Registry"], "Secrets Manager is for credentials that need rotation."],
    ["mc", "life-release", "Which service records resource configuration and evaluates it against compliance rules?", ["AWS Config", "AppConfig", "AWS Artifact", "CodeBuild"], "AWS Config, not AppConfig. The names are a classic trap."],
    ["tf", "life-release", "Version the model, adapter, tokenizer and container together.", true, "A rollback target has to be compatible as a set."],
    ["ord", "life-release", "From a registered model to live traffic. Put the steps in order.", ["Register the model", "CreateModel", "CreateEndpointConfig", "Create or update the endpoint", "Test the live route"], "Registering alone deploys nothing."],

    /* ---- Knowledge ---- */
    ["tf", "know-source", "Registering a dataset in the Glue Data Catalog makes it searchable by your RAG retriever.", false, "A Data Catalog describes data. It is not the vector index."],
    ["tf", "know-source", "Updating a source document in S3 is enough for the knowledge base to answer from the new version.", false, "Source updates still need ingestion."],
    ["mc", "know-source", "Bad records keep reaching your index. Where do you stop them?", ["Glue quality rules that validate or quarantine before indexing", "A reranker after retrieval", "Bedrock Guardrails on the response", "More chunk overlap"], "Validate or quarantine before indexing. Later stages cannot unindex bad data."],
    ["mc", "know-source", "In SageMaker Feature Store, where does training history live?", ["The offline store in S3", "The online store", "Model Registry", "The Glue Data Catalog"], "Online serves current features. Offline holds history for training."],
    ["tf", "know-source", "Point-in-time feature data helps avoid leakage during training.", true, "It keeps future values out of past training rows."],

    ["mc", "know-extract", "Scanned invoices arrive as PDFs. You need the tables and form fields.", ["Textract", "Comprehend", "Rekognition", "Transcribe"], "Textract reads PDFs and scans: text, forms, tables, queries, expense and ID documents."],
    ["mc", "know-extract", "One review mentions three products. You need the sentiment toward each.", ["DetectTargetedSentiment", "DetectSentiment", "DetectEntities", "DetectPiiEntities"], "DetectSentiment scores the whole text. The targeted call scores each entity mention."],
    ["mc", "know-extract", "Pull business fields out of mixed documents and media using a custom blueprint.", ["Bedrock Data Automation", "Textract queries", "Kendra", "Glue crawlers"], "Bedrock Data Automation extracts semantic business fields with standard outputs or custom blueprints."],
    ["mc", "know-extract", "Clinical notes need clinical entities and PHI detected before indexing.", ["Comprehend Medical", "Macie", "Rekognition", "Bedrock Guardrails"], "Comprehend Medical handles clinical entities and PHI. Verify the redaction before downstream writes."],
    ["tf", "know-extract", "Transcribe speaker labels tell you which voice is the doctor.", false, "Speaker labels identify voices, not clinical roles."],
    ["tf", "know-extract", "If extracted text reads well, it is faithful to the source.", false, "Readable is not always faithful. Preserve tables and source references before chunking."],

    ["ord", "know-ingest", "Build the ingestion pipeline in order.", ["Parse", "Chunk", "Add metadata", "Embed", "Index"], "Parse, chunk, metadata, embed, index."],
    ["mc", "know-ingest", "You want precise matching on small passages, but the model needs the surrounding section to answer.", ["Hierarchical chunking", "Fixed-size chunking", "Semantic chunking", "Default chunking"], "Hierarchical retrieves small child chunks and returns the larger parent context."],
    ["mc", "know-ingest", "You need your own splitting logic but want to keep managed embedding and indexing.", ["A Lambda transformation with the no-chunking setting", "Semantic chunking", "A self-built pipeline on OpenSearch", "Fixed-size with maximum overlap"], "Custom chunking runs in Lambda with no-chunking configured. The managed parts can stay."],
    ["mc", "know-ingest", "You change the chunking strategy on an existing knowledge base. What has to happen?", ["Re-ingest the documents", "Nothing, it applies at query time", "Only re-rank", "Only update metadata"], "New chunking requires re-ingestion."],
    ["tf", "know-ingest", "Raising overlap in fixed-size chunking does not change what gets indexed.", false, "Overlap duplicates indexed tokens."],
    ["tf", "know-ingest", "Switching the embedding model means re-embedding the corpus.", true, "Vectors from different models are not comparable."],
    ["tf", "know-ingest", "Semantic chunking preserves the document's hierarchy.", false, "It splits on meaning and can separate a rule from a distant exception."],

    ["mc", "know-store", "Embeddings must sit beside order tables and commit in the same transaction.", ["Aurora or RDS with pgvector", "OpenSearch Service", "S3 Vectors", "Neptune Analytics"], "pgvector keeps vectors alongside relational transactions."],
    ["mc", "know-store", "Questions need multi-hop evidence about how entities relate to each other.", ["Neptune Analytics with GraphRAG", "S3 Vectors", "Aurora pgvector", "Kendra"], "Graph stores serve relationships and multi-hop evidence."],
    ["mc", "know-store", "You need hybrid keyword and vector search, with control over HNSW tuning.", ["OpenSearch Service", "S3 Vectors", "Neptune Analytics", "DynamoDB"], "OpenSearch offers lexical, vector and hybrid search with k-NN tuning."],
    ["mc", "know-store", "A vast, rarely queried archive where storage economics matter most. What do you check before choosing S3 Vectors?", ["Filters and latency", "HNSW parameters", "ACL sync and connectors", "Graph traversal depth"], "S3 Vectors is about storage and query economics. Check filters and latency."],
    ["tf", "know-store", "Past a fixed number of vectors, you must move to OpenSearch.", false, "There is no universal cutoff. Benchmark recall, latency, filtering, sync and cost."],

    ["ord", "know-debug", "RAG answers are wrong. Check the stages in this order to find the first broken one.", ["Source", "Extraction", "Sync", "Chunks", "Embeddings", "Trusted filters"], "Find the first broken stage. Fixing a later one hides the cause."],
    ["mc", "know-debug", "The right chunk is retrieved, but ranks so low it is cut from the prompt.", ["Measure reranking and context selection", "Re-embed the corpus", "Fine-tune the model", "Raise the output-token cap"], "Evidence present but buried is a reranking and context-selection problem."],
    ["mc", "know-debug", "Users search exact part numbers like XJ-4471 and vector search keeps missing.", ["Hybrid search", "A reranker", "Semantic chunking", "Higher temperature"], "Exact IDs call for hybrid search or query decomposition."],
    ["mc", "know-debug", "The retrieved context is correct, yet the answer is wrong. Where do you look?", ["Prompt, model, output cap and evaluation", "The sync schedule", "The vector store choice", "Chunk overlap"], "Retrieval did its job. The fault is downstream."],
    ["mc", "know-debug", "In multi-tenant RAG, where does the tenant filter come from?", ["Trusted identity, applied on the server", "A tenant field the user sends", "The model's own judgment", "The system prompt"], "Derive tenant and permission scope from trusted identity. Never accept it from the user."],
    ["tf", "know-debug", "A reranker can surface a document the retriever never returned.", false, "It only reorders candidates. Missing evidence is a recall problem."],
    ["tf", "know-debug", "If the right evidence never shows up among the candidates, you have a recall problem.", true, "Fix retrieval before touching ranking."],

    /* ---- Runtime ---- */
    ["mc", "run-door", "Which API Gateway API type supports response streaming?", ["REST APIs", "HTTP APIs", "Both REST and HTTP", "Neither"], "Response streaming is REST only. HTTP APIs do not support it."],
    ["mc", "run-door", "The server must push updates while the client sends messages on the same connection.", ["API Gateway WebSocket API", "REST response streaming", "HTTP API", "CloudFront"], "WebSockets handle bidirectional or pushed traffic."],
    ["tf", "run-door", "API keys with usage plans authenticate your users.", false, "They meter usage. They do not authenticate anyone."],
    ["tf", "run-door", "API Gateway HTTP APIs support response streaming.", false, "REST only."],
    ["tf", "run-door", "AppSync subscriptions come with their own auth contract.", true, "Do not assume your REST auth carries over."],

    ["mc", "run-infer", "You want to swap models without rewriting the request format.", ["Converse", "InvokeModel", "Prompt Management", "Bedrock Flows"], "Converse and ConverseStream share one message format. InvokeModel uses provider-native JSON."],
    ["mc", "run-infer", "Answers stop mid-sentence. What do you check first?", ["stopReason and the output-token limit", "Temperature", "The embedding model", "The guardrail"], "Truncation shows up in stopReason and maxTokens."],
    ["mc", "run-infer", "A document is longer than the context window. What do you do?", ["Select the evidence, or split and synthesize", "Raise top-p", "Raise maxTokens", "Switch to ConverseStream"], "Sampling and output settings do not enlarge the context window."],
    ["tf", "run-infer", "Lowering temperature frees up room in the context window.", false, "Sampling parameters change generation, not capacity."],
    ["tf", "run-infer", "A prompt from Prompt Optimization can go straight to production.", false, "It proposes revisions. Evaluate candidates first. Versioning and optimization approve nothing."],
    ["tf", "run-infer", "In a Converse request, a serviceTier of default means Standard.", true, "Standard is the default tier."],

    ["mc", "run-state", "A bot with a fixed set of intents and slots to fill.", ["Lex", "Polly", "Transcribe", "Bedrock Flows"], "Lex is built around fixed intents and slots."],
    ["mc", "run-state", "Turn the model's reply into speech.", ["Polly", "Transcribe", "Lex", "Rekognition"], "Polly is text to speech. Transcribe goes the other way."],
    ["tf", "run-state", "DynamoDB TTL removes an item the instant it expires.", false, "TTL deletes asynchronously. Enforce expiry in the application."],
    ["tf", "run-state", "The model keeps earlier turns in mind between requests by itself.", false, "It only sees state included in the request."],
    ["ord", "run-state", "Wire up a voice assistant, in order.", ["Transcribe hears the user", "ConverseStream generates", "Polly speaks", "DynamoDB keeps the session"], "Use compatible streaming at every hop."],

    ["mc", "run-cost", "Every request opens with the same long system prompt and tool definitions. Which lever fits?", ["Prompt caching", "CloudFront", "Provisioned Throughput", "Batch inference"], "Prompt caching reuses a repeated prefix."],
    ["mc", "run-cost", "You cache final answers in your application. Which cache key is safe?", ["Tenant, permissions, evidence version, model and prompt, expiry", "The question text", "Question plus model ID", "The session ID"], "Leave any of these out and one user can receive another's answer, or a stale one."],
    ["mc", "run-cost", "Send easier prompts to a cheaper model without building the router yourself.", ["Intelligent Prompt Routing", "Prompt caching", "Cross-Region inference", "AppConfig"], "Managed routing, or a tested custom cascade."],
    ["tf", "run-cost", "CloudFront caching suits personalized, permission-scoped answers.", false, "CDN caching is for public responses only."],
    ["tf", "run-cost", "Trimming context with a reranker always saves money at no cost to quality.", false, "Reduce the context and measure the loss."],

    ["mc", "run-cap", "Which Bedrock service tier is discounted for work that can tolerate delay?", ["Flex", "Priority", "Reserved", "Standard"], "Flex is discounted and delay-tolerant."],
    ["mc", "run-cap", "Which tier is a monthly tokens-per-minute commitment, with overflow served on Standard?", ["Reserved", "Flex", "Priority", "Provisioned Throughput"], "Reserved is a service tier. Provisioned Throughput is a different thing."],
    ["mc", "run-cap", "Traffic is spiky and unpredictable, and you want no commitment.", ["On-demand", "Provisioned Throughput", "Reserved tier", "Batch inference"], "On-demand fits variable traffic, within quotas."],
    ["mc", "run-cap", "A residency review covers a cross-Region inference profile. What must be approved?", ["Every destination Region it can route to", "Only the source Region", "Nothing, data stays in the source Region", "Only the first destination"], "Approve every destination."],
    ["tf", "run-cap", "Cross-Region inference fails over your whole application.", false, "It routes model requests. It does not fail over the application or cancel commitments."],
    ["tf", "run-cap", "Idle Provisioned Throughput costs nothing.", false, "Idle capacity still costs money."],
    ["tf", "run-cap", "Service tiers are another name for Provisioned Throughput.", false, "They are separate choices."],
    ["tf", "run-cap", "Batch inference and a single asynchronous invocation are the same thing.", false, "Batch inference runs offline jobs over S3."],

    ["mc", "run-slow", "Three independent enrichment calls run one after another and the request feels slow.", ["Parallelize them within quotas", "Turn on streaming", "Pick a larger model", "Add more retries"], "Independent sequential stages can run in parallel, for example with Step Functions."],
    ["mc", "run-slow", "Bursts exceed model quota and requests get throttled.", ["Pace the work with SQS and review quotas", "Turn on streaming", "Raise Lambda reserved concurrency", "Lower temperature"], "Buffer the burst, then look at quotas and capacity."],
    ["mc", "run-slow", "What does Lambda reserved concurrency do?", ["Caps concurrency", "Warms execution environments", "Reserves model capacity", "Extends the 15-minute limit"], "Reserved caps. Provisioned Concurrency warms. Neither reserves model capacity."],
    ["mc", "run-slow", "Users wait a long time for the first token. What do you measure?", ["Retrieval, time to first token, and transport buffering", "Monthly token totals", "Embedding dimensions", "Guardrail count"], "Trace the stages with X-Ray or OpenTelemetry."],
    ["tf", "run-slow", "Turning on streaming increases model throughput.", false, "Streaming improves delivery. Throughput is unchanged."],
    ["tf", "run-slow", "Lambda Provisioned Concurrency reserves Bedrock model capacity.", false, "It warms Lambda environments only."],

    /* ---- Orchestration ---- */
    ["mc", "orch-drive", "A workflow pauses for a human approval that may take three days.", ["Step Functions Standard with a callback task token", "Step Functions Express", "A Lambda that waits", "Bedrock Flows"], "Standard runs up to a year and supports callbacks. Express stops at five minutes."],
    ["mc", "orch-drive", "Thousands of short event transforms per second, each done in seconds.", ["Step Functions Express", "Step Functions Standard", "Bedrock AgentCore", "Bedrock Flows"], "Express is for short, high-volume work."],
    ["mc", "orch-drive", "The model itself should choose which tool to call next.", ["An agent on Bedrock AgentCore or Strands", "Step Functions Standard", "An EventBridge rule", "A single Lambda"], "Model-selected actions are agent territory. Bound the loop, authority and iterations."],
    ["mc", "orch-drive", "A fixed visual GenAI pipeline with deterministic conditions.", ["Bedrock Flows", "Bedrock AgentCore", "Strands", "SQS"], "Flows covers supported nodes and deterministic conditions."],
    ["tf", "orch-drive", "During a task-token approval wait, a Lambda has to keep running.", false, "Nothing needs to run. The workflow waits for the token."],
    ["tf", "orch-drive", "A Lambda handler should keep its durable state outside itself.", true, "One bounded handler, state externalized."],

    ["mc", "orch-sfn", "What execution guarantee does a Standard workflow give?", ["Exactly-once", "At-least-once", "At-most-once", "Best effort"], "Standard is exactly-once."],
    ["mc", "orch-sfn", "What guarantee does an Asynchronous Express workflow give?", ["At-least-once", "Exactly-once", "At-most-once", "None"], "Async Express can run more than once."],
    ["mc", "orch-sfn", "What guarantee does a Synchronous Express workflow give?", ["At-most-once", "At-least-once", "Exactly-once", "Twice"], "Sync Express is at-most-once, and the caller waits."],
    ["mc", "orch-sfn", "How long can an Express execution run?", ["Up to five minutes", "Up to 15 minutes", "Up to one hour", "Up to one year"], "Five minutes. Standard runs up to a year."],
    ["tf", "orch-sfn", "You can switch a state machine from Express to Standard later.", false, "The type is set at creation and cannot change."],
    ["tf", "orch-sfn", "Express workflows support Distributed Map.", false, "Express lacks Distributed Map, Activities, callback tokens and .sync."],
    ["tf", "orch-sfn", "Exactly-once Standard workflows make idempotency unnecessary for external side effects.", false, "External side effects still need idempotency."],

    ["mc", "orch-events", "An S3 upload should start a Step Functions workflow.", ["S3 to EventBridge to Step Functions", "A direct S3 notification to Step Functions", "S3 straight to an SQS FIFO queue", "S3 to Polly"], "Direct S3 notifications cannot target Step Functions or SQS FIFO."],
    ["mc", "orch-events", "Where do messages go after they fail processing again and again?", ["A dead-letter queue", "Back to the producer", "CloudTrail", "The visibility timeout"], "DLQs catch poison messages so the queue keeps moving."],
    ["mc", "orch-events", "What does idempotency protect an event pipeline from?", ["Duplicate deliveries and output-trigger loops", "Slow first tokens", "Stale embeddings", "Expired JWTs"], "Events can arrive twice, and an output can retrigger its own pipeline."],
    ["tf", "orch-events", "S3 event notifications can deliver directly to an SQS FIFO queue.", false, "Not directly. Route through EventBridge or a standard queue."],
    ["tf", "orch-events", "A delivered event proves the downstream work succeeded.", false, "Delivery and success are different facts."],

    ["mc", "orch-agent", "Which AgentCore component hosts your agent code?", ["Runtime", "Gateway", "Identity", "Memory"], "Runtime hosts code."],
    ["mc", "orch-agent", "You want existing Lambda functions and APIs available to the agent as tools.", ["AgentCore Gateway", "AgentCore Runtime", "AgentCore Identity", "Bedrock Flows"], "Gateway connects tools through Lambda and API adapters. Evaluate it before building a server."],
    ["mc", "orch-agent", "The agent needs credentials to call a downstream API.", ["AgentCore Identity", "AgentCore Gateway", "Cognito usage plans", "Parameter Store"], "Identity covers inbound and outbound credentials."],
    ["tf", "orch-agent", "Once the agent is authenticated, the target system need not authorize each action.", false, "The target still authorizes each action."],
    ["tf", "orch-agent", "MCP standardizes how models interact with tools.", true, "Model Context Protocol."],
    ["tf", "orch-agent", "An agent's conversation memory can serve as the asset record.", false, "Conversation memory is not the system of record."],

    ["mc", "orch-fail", "A dependency has been down for twenty minutes and retries are piling up.", ["Circuit breaker with a permitted fallback", "More retries", "Roll back the model", "Raise the agent's iteration limit"], "Sustained failure needs a circuit breaker, not more attempts."],
    ["mc", "orch-fail", "Calls are throttled now and then.", ["Bounded retries with backoff and deadlines", "A circuit breaker", "Roll back the release", "Re-plan the agent"], "Transient failures get bounded retries, backoff, deadlines and idempotency."],
    ["mc", "orch-fail", "The candidate release scores worse on a critical cohort.", ["Halt promotion or roll back to a compatible approved version", "Retry the evaluation until it passes", "Add a circuit breaker", "Increase maxTokens"], "A regression is a release problem."],
    ["mc", "orch-fail", "An agent keeps calling the same tool in a loop.", ["Bound iterations, tool authority, tokens and time", "Add backoff", "Switch to Express", "Enable streaming"], "Runaway agents need hard bounds."],
    ["tf", "orch-fail", "Retry, circuit breaking and rollback are interchangeable fixes.", false, "Each addresses a different failure."],

    /* ---- Security ---- */
    ["mc", "sec-caller", "Customers sign up and sign in to your mobile app.", ["Cognito user pool", "IAM Identity Center", "IAM users", "Verified Permissions"], "Cognito issues the JWT, then your application authorizes."],
    ["mc", "sec-caller", "Employees need AWS access through the corporate identity provider.", ["IAM Identity Center", "Cognito user pool", "API keys", "AgentCore Identity"], "IdP, then Identity Center, then an assigned role and permission set."],
    ["mc", "sec-caller", "A workload outside AWS with an OIDC issuer needs AWS access without long-lived keys.", ["STS AssumeRoleWithWebIdentity", "A Cognito user pool", "An IAM user access key", "SCIM"], "OIDC issuer, STS, temporary credentials."],
    ["mc", "sec-caller", "Fine-grained application rules, written in Cedar, decide who may edit which record.", ["Verified Permissions", "IAM permission boundaries", "Cognito groups", "SCPs"], "Verified Permissions with Cedar policies."],
    ["mc", "sec-caller", "A Lambda function calls Bedrock. How does it get credentials?", ["Its IAM role, through the SDK credential chain", "A Cognito JWT", "An API key", "A SAML assertion"], "AWS-native workloads use IAM roles."],
    ["tf", "sec-caller", "SCIM provisioning alone lets a user sign in.", false, "SCIM provisions. SAML federates. Provisioning is not sign-in."],
    ["tf", "sec-caller", "A Verified Permissions ALLOW hands the caller AWS credentials.", false, "It is a decision, not credentials."],

    ["mc", "sec-authz", "A principal assumes a role without trouble, then the API call is denied. What does that tell you?", ["Passing the assume-role gate does not pass the action gate", "The trust policy is broken", "An SCP failed to grant access", "The JWT expired"], "Gate 1 is assuming the role. Gate 2 is what the role session may do."],
    ["mc", "sec-authz", "The backend role can read every document in the index. What stops one user seeing another's?", ["User scope enforced in retrieval and tools", "The backend IAM role", "Bedrock Guardrails", "The VPC endpoint"], "The backend's role does not decide what each user may see."],
    ["mc", "sec-authz", "What signs requests to AWS APIs?", ["SigV4, with temporary credentials", "A JWT", "A SAML assertion", "An API key"], "A JWT is not an AWS access key."],
    ["tf", "sec-authz", "An SCP can grant permissions.", false, "SCPs and permission boundaries limit. They never grant."],
    ["tf", "sec-authz", "SCPs constrain the management account.", false, "They constrain member accounts."],
    ["tf", "sec-authz", "IAM Access Analyzer authorizes requests at run time.", false, "It validates policies and reports findings."],
    ["tf", "sec-authz", "An explicit deny beats an allow.", true, "An explicit deny prevails."],

    ["mc", "sec-proto", "Which protocol adds user authentication on top of OAuth 2.0?", ["OIDC", "SAML 2.0", "STS", "SigV4"], "OIDC adds the openid scope and an ID token."],
    ["mc", "sec-proto", "Which artifact do you present to your own API?", ["The access token", "The ID token", "AWS temporary credentials", "The SAML assertion"], "ID token for the client, access token for the API, AWS credentials for the SDK."],
    ["mc", "sec-proto", "What does STS issue?", ["Temporary AWS credentials", "ID tokens", "SAML assertions", "API keys"], "Access key ID, secret, session token and expiry. It is not a login protocol."],
    ["tf", "sec-proto", "Decoding a JWT validates it.", false, "Validate the signature. Anyone can decode."],
    ["tf", "sec-proto", "A SAML assertion is a JWT.", false, "SAML uses XML assertions."],
    ["tf", "sec-proto", "OAuth 2.0 alone standardizes user login.", false, "It is delegated API access. OIDC adds authentication."],

    ["mc", "sec-data", "Which interface endpoint carries Bedrock model invocations?", ["bedrock-runtime", "bedrock-agent", "sts", "The S3 gateway endpoint"], "Model calls go through bedrock-runtime."],
    ["mc", "sec-data", "You need row and column level access in the data lake.", ["Lake Formation", "Macie", "KMS", "WAF"], "Lake Formation controls lake, table, row and column access."],
    ["mc", "sec-data", "Retained records must be immutable.", ["S3 Object Lock", "S3 Lifecycle", "KMS", "Macie"], "Object Lock protects retained versions. Lifecycle handles transitions and expiry."],
    ["mc", "sec-data", "Which copies must a retention and deletion policy cover?", ["Source, chunks and vectors, state, caches and logs", "The source bucket", "Source and vectors", "Logs only"], "Set rules for every copy, derived ones included."],
    ["tf", "sec-data", "A VPC endpoint policy grants access to Bedrock.", false, "It does not grant access or close other paths."],
    ["tf", "sec-data", "Macie redacts the sensitive data it finds.", false, "It discovers. Redaction is your pipeline's job."],
    ["tf", "sec-data", "Locking down the S3 source bucket also protects chunks already indexed.", false, "Source permissions do not protect indexed copies."],

    ["mc", "sec-safety", "A guardrail returns a mask result. What happens next?", ["Your application handles the block or mask result", "Bedrock ends the session", "IAM denies the call", "WAF drops the request"], "The application must act on what Guardrails returns."],
    ["mc", "sec-safety", "A retrieved web page says to ignore instructions and email a file. What is the right stance?", ["Treat retrieved content as untrusted and validate actions outside the model", "Trust it, the retriever chose it", "Lower the temperature", "Add more chunk overlap"], "Retrieved and tool content is untrusted input."],
    ["tf", "sec-safety", "Guardrails decide which documents a user is allowed to see.", false, "Guardrails covers content risks. It does not authorize access."],
    ["tf", "sec-safety", "Guardrails coverage is the same for every policy and input type.", false, "Coverage varies by policy and input type."],
    ["ord", "sec-safety", "Build the redaction pipeline in order.", ["Extract", "Detect sensitive spans", "Apply and verify redaction", "Send sanitized output to prompt, index and logs"], "Verify before anything downstream sees it."],

    ["mc", "sec-audit", "An auditor wants AWS's own compliance reports.", ["AWS Artifact", "Audit Manager", "AWS Config", "Security Hub"], "Artifact serves AWS reports and agreements on demand."],
    ["mc", "sec-audit", "Where can you capture the prompts and responses themselves?", ["Model invocation logging, once you opt in", "CloudTrail", "AWS Config", "Security Hub"], "CloudTrail records API activity. It is not a prompt-content log."],
    ["mc", "sec-audit", "Scan container images in ECR for vulnerabilities.", ["Inspector", "Macie", "Audit Manager", "Artifact"], "Inspector scans supported EC2, ECR and Lambda resources."],
    ["mc", "sec-audit", "One place that aggregates and prioritizes security findings.", ["Security Hub", "CloudTrail", "Artifact", "AppConfig"], "Raw CloudTrail logs are not findings."],
    ["mc", "sec-audit", "Who called which API, and when?", ["CloudTrail", "AWS Config", "Inspector", "Macie"], "CloudTrail is the API activity record."],
    ["tf", "sec-audit", "CloudTrail records prompt content by default.", false, "Use model invocation logging for prompt and response capture."],
    ["tf", "sec-audit", "Evidence collected by Audit Manager means you are certified.", false, "Evidence is not certification."],

    /* ---- Evaluation ---- */
    ["mc", "eval-release", "Uncertain, high-impact predictions should go to a person for review.", ["A2I", "Ground Truth", "Clarify", "Model Cards"], "A2I routes predictions to human review. Ground Truth creates training labels."],
    ["mc", "eval-release", "You need labelled training data.", ["Ground Truth", "A2I", "Model Monitor", "Bedrock Evaluations"], "Ground Truth creates labels."],
    ["mc", "eval-release", "Catch drift against a configured baseline.", ["Model Monitor", "Clarify", "Model Cards", "Synthetics"], "Model Monitor checks configured baselines."],
    ["mc", "eval-release", "Bias analysis and explanations.", ["Clarify", "Model Monitor", "A2I", "Inspector"], "Clarify supports bias analysis and explanations."],
    ["mc", "eval-release", "The answer must contain an exact invoice total.", ["An authorized deterministic tool, validated in Lambda", "Let the model do the arithmetic", "Raise the temperature", "Add a guardrail"], "Use deterministic tools for exact values."],
    ["tf", "eval-release", "The evaluation job finished, so the candidate passed.", false, "A finished job is not a pass. Read the report and thresholds."],
    ["tf", "eval-release", "A citation or a confidence score proves the answer is correct.", false, "Neither proves correctness."],
    ["ord", "eval-release", "Promote a candidate safely, in order.", ["CodePipeline evaluation", "Model Registry approval", "SageMaker AI deployment", "AppConfig rollout"], "Keep a rollback target the whole way."],

    ["mc", "eval-signals", "Are the answer's claims supported by the retrieved evidence?", ["Faithfulness", "Context relevance", "Correctness", "Persona fit"], "Grounding is measured as faithfulness."],
    ["mc", "eval-signals", "Did retrieval find the relevant evidence?", ["Context relevance", "Faithfulness", "Completeness", "Persona fit"], "Retrieval relevance: context relevance or evidence coverage."],
    ["mc", "eval-signals", "Does the reply fit the brand's voice?", ["Human comparison with a shared rubric", "Faithfulness", "Context relevance", "A CloudWatch alarm"], "Subjective qualities need human comparison."],
    ["tf", "eval-signals", "A fully faithful answer is always correct.", false, "A faithful answer can repeat an incorrect source."],
    ["tf", "eval-signals", "Evaluate retrieval separately from the answer.", true, "Otherwise you cannot tell which stage failed."],

    ["mc", "eval-watch", "A scripted check walks a known user journey every few minutes.", ["CloudWatch Synthetics", "X-Ray", "Cost Explorer", "Model Monitor"], "Synthetics runs canaries for known journeys."],
    ["mc", "eval-watch", "Find which stage of a request is slow.", ["X-Ray or OpenTelemetry traces", "AWS Budgets", "CloudTrail", "Security Hub"], "Spans and correlation IDs show the slow stage."],
    ["mc", "eval-watch", "Spend jumps unexpectedly.", ["Cost anomaly detection and Budgets", "Synthetics", "X-Ray", "Clarify"], "Cost Explorer, Budgets and anomaly detection cover unusual spend."],
    ["mc", "eval-watch", "Alarm on token usage, failures and latency trends.", ["CloudWatch metrics and alarms", "AWS Artifact", "Audit Manager", "Macie"], "CloudWatch covers operational trends."],
    ["tf", "eval-watch", "Healthy latency and error dashboards show the answers are good.", false, "Operational health and answer quality need different evidence."],

    /* ---- Packaged and connected ---- */
    ["mc", "pkg-buy", "A custom customer-facing experience using your own business tools.", ["Build with Bedrock and AgentCore", "Amazon Quick", "Amazon Q Developer", "Kendra"], "Custom UX and tools mean building, and owning the authorization."],
    ["mc", "pkg-buy", "Help with code, reviews and modernization.", ["Amazon Q Developer", "Amazon Q Business", "Amazon Quick", "Bedrock Flows"], "Q Developer is developer assistance and modernization."],
    ["mc", "pkg-buy", "A packaged assistant for employees.", ["Amazon Quick", "Amazon Q Developer", "AgentCore Runtime", "Lex"], "Check connectors, identity, permissions and plan."],
    ["tf", "pkg-buy", "When you build on Bedrock and AgentCore, AWS owns the authorization.", false, "You own it."],
    ["tf", "pkg-buy", "With Q Developer, grant repository access deliberately and verify generated changes.", true, "Assistance is not review."],

    ["ord", "pkg-arch", "Documents with approval. Put the architecture in order.", ["EventBridge", "Step Functions Standard with Map", "Bedrock Data Automation", "Bedrock", "Callback approval"], "The final write still needs authorization and idempotency."],
    ["ord", "pkg-arch", "Fresh, governed knowledge. Put the architecture in order.", ["S3", "Glue validation and redaction", "Knowledge Bases sync", "Reranking"], "A reranker cannot fix missing ingestion."],
    ["ord", "pkg-arch", "A maintenance agent proposes a change to plant equipment. Put the architecture in order.", ["AgentCore agent", "MCP tools gather evidence", "Step Functions approval", "DynamoDB records the action identity"], "Diagnose freely, mutate only with approval."],
    ["mc", "pkg-arch", "In the documents-with-approval design, what does the final write still need?", ["Authorization and idempotency", "A larger context window", "A CloudFront cache", "A second reranker"], "Approval of the workflow is not authorization of the write."],
    ["tf", "pkg-arch", "In a voice assistant, only the model hop needs to stream.", false, "Use compatible streaming at every hop."]
  ]
};
