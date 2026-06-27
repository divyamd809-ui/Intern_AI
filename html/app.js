/* ==========================================================================
   INTERVAI APPLICATION ENGINE (app.js)
   ========================================================================== */

// 1. DATA CONSTANTS: QUESTION BANK WITH KEYWORDS & MODEL ANSWERS
const QUESTION_BANK = {
    frontend: [
        {
            title: "React Performance Optimization",
            question: "How would you optimize a slow React application that has deep component trees and suffers from excessive re-renders?",
            keywords: ["memo", "usememo", "usecallback", "virtualization", "re-render", "context", "state", "profiler", "lazy"],
            idealAnswer: "To optimize React re-renders, use React.memo to prevent functional components from updating if props don't change. Cache expensive computations with useMemo, and memoize callback references with useCallback. For deep state propagation, avoid bloating Context; instead, use state colocating or atomic state libraries (Zustand, Redux). For long lists, implement list virtualization (React Window). Use the React Developer Tools Profiler to pinpoint laggy component renders and code-split using React.lazy.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Critical Rendering Path",
            question: "Explain the browser's critical rendering path. How do CSS and JS resource loading block parsing and updates?",
            keywords: ["dom", "cssom", "render tree", "layout", "paint", "defer", "async", "parser", "reflow"],
            idealAnswer: "The Critical Rendering Path (CRP) is the sequence of steps the browser takes to convert HTML, CSS, and JS into pixels. It goes: DOM Construction -> CSSOM Construction -> Render Tree -> Layout (reflow) -> Paint. HTML parsing is blocked by synchronous scripts. Adding async downloads the JS in parallel and executes immediately, blocking parsing. Adding defer downloads in parallel and executes after HTML is parsed. CSS blocks JS execution because scripts wait for CSSOM to build before executing.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Web Security (XSS and CSRF)",
            question: "Explain Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF). How do you defend against them in modern web apps?",
            keywords: ["xss", "csrf", "sanitization", "csp", "content security policy", "token", "samesite", "jwt", "cookie"],
            idealAnswer: "XSS occurs when an attacker injects malicious scripts into trusted websites. Defenses include input validation, HTML sanitization, escaping output data, and setting a strict Content Security Policy (CSP). CSRF exploits trust by forcing an authenticated user to run unwanted commands. Defenses include using anti-CSRF tokens, checking Origin/Referer headers, and storing authentication tokens (JWT) in HttpOnly, Secure, SameSite=Strict cookies to block automatic ambient credentials.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "State Management Architectures",
            question: "Compare local state, React Context, and state management libraries (like Redux or Zustand). When should you choose each?",
            keywords: ["redux", "context", "zustand", "local state", "atomic", "selector", "re-render", "global state"],
            idealAnswer: "Use local state (useState) for isolated UI states. Context is perfect for low-frequency global updates like themes or auth states, but it causes re-renders of all consumers on any change. For high-frequency, complex, or large-scale states, use dedicated libraries. Zustand uses simple hook-based selectors with minimal boilerplate. Redux provides strict unidirectional flows, middleware, and debugging tools suitable for large enterprise apps requiring testability.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        },
        {
            title: "CSS Layouts & Performance",
            question: "How do Flexbox and CSS Grid differ, and what are the performance implications of CSS animations vs. JS-driven animations?",
            keywords: ["flexbox", "grid", "animation", "composite", "gpu", "transform", "opacity", "layout", "repaint"],
            idealAnswer: "Flexbox is one-dimensional (row or column) ideal for content-driven layouts. Grid is two-dimensional (rows and columns) best for layout-driven templates. For animations, CSS animations animating transform and opacity are performant because they bypass Layout and Paint, running on the GPU during the Composite phase. JS animations animating layout triggers (top, left, width) force CPU-heavy reflows and repaints, dragging down frame rates.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        }
    ],
    backend: [
        {
            title: "Caching Strategies",
            question: "How would you design a caching strategy for a high-traffic read-heavy application, and how do you handle cache invalidation?",
            keywords: ["redis", "ttl", "cache-aside", "write-through", "eviction", "lru", "stampede", "invalidation", "consistency"],
            idealAnswer: "Implement a Cache-Aside pattern (Redis/Memcached) for read-heavy systems: query cache first; on miss, query database, populate cache, and return. To maintain data consistency, use cache invalidation strategies: Time-To-Live (TTL) expiration, active invalidation on database write, or Write-Through updates. To prevent cache stampede (multiple clients querying database simultaneously during cache miss), implement mutex locks or pre-warm caches before high-traffic events.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "SQL vs. NoSQL Databases",
            question: "Compare SQL and NoSQL databases. How would you choose between them for a financial transaction system versus a social media feed?",
            keywords: ["acid", "relational", "schema", "scaling", "sharding", "document", "joins", "transactions", "base"],
            idealAnswer: "SQL databases (PostgreSQL, MySQL) are relational, use structured schemas, support JOINs, and guarantee ACID compliance, making them essential for financial transactions where consistency is absolute. NoSQL databases (MongoDB, DynamoDB) are document/key-value based, schemaless, and designed for horizontal scaling (sharding) under eventual consistency (BASE), matching the high-write, unstructured nature of a social feed.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Microservices Architecture",
            question: "What are the pros and cons of microservices, and how do you manage data consistency across distributed database stores?",
            keywords: ["saga", "saga pattern", "outbox", "event-driven", "kafka", "rabbitmq", "consistency", "distributed", "network"],
            idealAnswer: "Microservices offer independent deployment, scaling, and technology stacks but introduce network latency, debugging difficulty, and distributed data challenges. To achieve data consistency, avoid 2-Phase Commit (2PC) due to blocking. Instead, use Event-Driven architecture with the Saga Pattern (orchestrated or choreographed transaction steps with compensating rollback events) or the Transactional Outbox pattern to safely publish messages to queues (Kafka, RabbitMQ).",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "REST vs. gRPC vs. GraphQL",
            question: "Compare REST, gRPC, and GraphQL APIs. Detail their communication protocols, payloads, and ideal use cases.",
            keywords: ["http/2", "json", "protobuf", "protobufs", "grpc", "graphql", "rest", "overfetching", "payload"],
            idealAnswer: "REST is simple, uses HTTP/1.1 and JSON, and is ideal for public web APIs. GraphQL runs over HTTP, resolves underfetching and overfetching by letting clients query specific fields in a single call, making it great for dynamic frontends. gRPC runs on HTTP/2, uses Protocol Buffers (binary payload), supports streaming, and is optimal for high-performance, low-latency microservice-to-microservice communication.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        },
        {
            title: "API Rate Limiting",
            question: "How would you design an API rate limiting mechanism? What algorithms and storage backends would you utilize?",
            keywords: ["redis", "token bucket", "leaky bucket", "sliding window", "rate limit", "middleware", "distributed", "counter"],
            idealAnswer: "Rate limiters protect servers from DOS attacks and resource exhaustion. Key algorithms are Token Bucket (allows bursts), Leaky Bucket (smooths output rate), and Sliding Window Log/Counter (accurate). Implement it as an API Gateway middleware. Store rate counters in a fast, in-memory database like Redis. Use Redis pipelines or Lua scripts to increment keys atomically and prevent race conditions in distributed systems.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        }
    ],
    system_design: [
        {
            title: "Design a URL Shortener",
            question: "Design a scalable URL shortening service (like Bitly). Explain alias generation, storage, and handling high read load.",
            keywords: ["base62", "hash", "load balancer", "cdn", "sharding", "collision", "redis", "nosql", "redirect"],
            idealAnswer: "alias generation requires mapping long URLs to short keys. Convert auto-incrementing integer IDs to Base62 strings (a-z, A-Z, 0-9) to get unique, short keys, using a distributed range coordinator (Zookeeper) to prevent ID conflicts across servers. Store mappings in a NoSQL database (MongoDB/DynamoDB) for simple key-value lookups. Handle read load by caching hot redirects in Redis, using a CDN for static assets, and employing load balancers.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Design a Notification Service",
            question: "Design a real-time notification service that sends millions of push, SMS, and email alerts daily. How do you handle delivery guarantees?",
            keywords: ["queue", "kafka", "rabbitmq", "worker", "retry", "idempotency", "rate limit", "dead letter", "pub/sub"],
            idealAnswer: "Decouple API request receipt from delivery. Place requests into message queues (Kafka, RabbitMQ) partitioned by channel. Dynamic workers consume tasks and call third-party gateways (APNs, Twilio, Sendgrid). Ensure 'At-least-once' delivery with retries and exponential backoff. Use a Dead Letter Queue (DLQ) for permanently failing messages. Enforce idempotency keys on workers to prevent double-sends on network retries.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Design a Chat System",
            question: "Design a real-time chat application (like WhatsApp). How do you handle connection state, message delivery, and offline storage?",
            keywords: ["websocket", "heartbeat", "polling", "redis pub/sub", "nosql", "cassandra", "offline", "push notification"],
            idealAnswer: "Establish persistent WebSockets connections between clients and chat servers for bidirectional delivery. Implement heartbeats to monitor active connections. Use Redis Pub/Sub to route messages between chat servers if users are on different instances. For active users, deliver instantly over WebSockets. For offline users, store messages in a write-heavy database (Cassandra) and trigger mobile push notifications.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Scalable Image Upload",
            question: "How would you design a scalable system for users to upload and view photos? Focus on latency and storage cost optimization.",
            keywords: ["s3", "bucket", "presigned url", "cdn", "cloudfront", "compress", "lambda", "blob", "cache"],
            idealAnswer: "To optimize uploads, bypass application servers: generate a Presigned URL from the client to upload photos directly to object storage (AWS S3). Trigger a serverless function (AWS Lambda) on upload to compress images and generate thumbnails. Optimize viewing latency by caching images globally via a Content Delivery Network (CDN, CloudFront). Use S3 lifecycle policies to transition cold, older photos to cheaper archive classes.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        },
        {
            title: "Global Load Balancing",
            question: "Explain how to scale a system globally. How do DNS load balancing, Anycast, and CDN caching differ?",
            keywords: ["dns", "anycast", "cdn", "geo-routing", "latency", "load balancer", "edge", "caching"],
            idealAnswer: "DNS load balancing maps domains to different IPs based on geographical health. Anycast routing routes packets to the closest physical router sharing the same IP address, useful for entry-point servers. CDNs cache static assets and dynamic content at edge locations close to users. Place a global load balancer (layer 7) behind Anycast to route traffic to regional application clusters based on latency and server load.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        }
    ],
    data_science: [
        {
            title: "Bagging vs. Boosting",
            question: "Explain the difference between bagging and boosting ensemble methods. In what scenarios would you prefer Random Forest over Gradient Boosting?",
            keywords: ["variance", "bias", "ensemble", "parallel", "sequential", "overfitting", "random forest", "gradient boosting", "tree"],
            idealAnswer: "Bagging (Bootstrap Aggregating) trains models in parallel on random subsets of data to reduce variance (e.g. Random Forest). Boosting trains models sequentially, where each model corrects the errors of its predecessor, reducing bias (e.g. XGBoost). Choose Random Forest if the dataset has high noise, since boosting easily overfits noise. Random Forest is also faster to train because trees are independent and can be computed in parallel.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Vanishing Gradient Problem",
            question: "What is the vanishing gradient problem in deep neural networks? Explain its causes and how to address it.",
            keywords: ["vanishing gradient", "activation", "relu", "backpropagation", "batch normalization", "residual", "resnet", "sigmoid"],
            idealAnswer: "The vanishing gradient problem occurs during backpropagation when gradients shrink exponentially as they propagate backward to early layers, preventing weights from updating. It is caused by saturating activation functions (like sigmoid or tanh) whose derivatives are small. Fixes include: using non-saturating activations (ReLU, LeakyReLU), batch normalization (scaling layer inputs), weight initialization (He/Xavier), and residual connections (ResNet).",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Bias-Variance Tradeoff",
            question: "Explain the bias-variance tradeoff. How do regularization methods (L1/L2) affect this tradeoff?",
            keywords: ["bias", "variance", "overfitting", "underfitting", "regularization", "l1", "l2", "lasso", "ridge"],
            idealAnswer: "Bias represents errors from overly simple assumptions (leads to underfitting). Variance represents sensitivity to training set fluctuations (leads to overfitting). Modern models try to minimize both. Regularization adds a penalty to the loss function to prevent overfitting (reduces variance, slightly increases bias). L1 (Lasso) adds absolute weight values forcing weights to zero (feature selection). L2 (Ridge) adds squared weights, shrinking them smoothly.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        },
        {
            title: "A/B Testing & p-values",
            question: "How do you design a statistically sound A/B test? Explain p-value, sample size calculation, and statistical power.",
            keywords: ["hypothesis", "p-value", "statistical power", "sample size", "significance", "type i error", "type ii error", "control"],
            idealAnswer: "Define null and alternative hypotheses. Calculate the minimum sample size beforehand using target statistical power (typically 80%) and significance level (alpha, typically 5%). Run the test until sample size is met (avoid 'peeking'). The p-value is the probability of observing the result if the null hypothesis is true. Reject the null if p-value < alpha, meaning the difference between control and variant is statistically significant.",
            scoreWeights: { tech: 0.4, struct: 0.3, comm: 0.3 }
        },
        {
            title: "Overfitting Detection & Prevention",
            question: "How do you detect overfitting in machine learning models, and what techniques do you use to combat it?",
            keywords: ["cross-validation", "overfitting", "dropout", "regularization", "early stopping", "validation set", "train set"],
            idealAnswer: "Overfitting is detected when performance on the training set is high but validation/test set performance degrades. To prevent it: use K-Fold cross-validation, gather more training data, apply L1/L2 regularization, use Dropout (randomly disabling neurons during training in neural nets), simplify the model architecture, or employ early stopping by ending training when validation loss starts increasing.",
            scoreWeights: { tech: 0.35, struct: 0.35, comm: 0.3 }
        }
    ],
    behavioral: [
        {
            title: "Technical Disagreement",
            question: "Describe a time when you had a major technical disagreement with a colleague. How did you approach the situation and resolve it?",
            keywords: ["disagree", "compromise", "data-driven", "star", "conflict", "empathy", "consensus", "listen"],
            idealAnswer: "I approach technical disagreements by removing personal bias and focusing on data. I list the requirements, schedule a sync to listen to their design constraints, and document the pros/cons of both approaches (cost, complexity, maintainability). If needed, I build a small proof-of-concept (POC) to benchmark performance. My goal is to reach a consensus, but if a decision must be made, I advocate for compromise or escalate objectively.",
            scoreWeights: { tech: 0.25, struct: 0.45, comm: 0.3 }
        },
        {
            title: "Dealing with Project Failure",
            question: "Tell me about a project you led or participated in that failed or did not meet its initial objectives. What did you learn?",
            keywords: ["failure", "retrospective", "post-mortem", "risk", "communication", "scope", "star", "ownership"],
            idealAnswer: "When projects fail, my primary focus is accountability and taking ownership. In a previous project, scope creep and misaligned third-party dependencies caused a deadline miss. I conducted a blameless post-mortem retrospective to identify the bottlenecks. I learned that we must set strict MVP boundaries, establish earlier integration testing, and set up transparent risk triggers to alert stakeholders when tasks slip.",
            scoreWeights: { tech: 0.2, struct: 0.5, comm: 0.3 }
        },
        {
            title: "Handling Tight Deadlines",
            question: "Describe a situation where you had to deliver a high-stakes deliverable under an extremely tight deadline. How did you manage your time?",
            keywords: ["deadline", "prioritize", "mvp", "delegate", "communication", "timeline", "star", "focus"],
            idealAnswer: "Under tight deadlines, I immediately audit the scope and prioritize the critical user path (the MVP). I break tasks down, communicate resource constraints to project managers, and request deferment of non-essential features. I eliminate distractions, schedule daily stand-ups to resolve blockers instantly, and maintain close communication with stakeholders regarding trade-offs, ensuring quality isn't compromised.",
            scoreWeights: { tech: 0.2, struct: 0.5, comm: 0.3 }
        },
        {
            title: "Adaptability to Change",
            question: "Tell me about a time when a project direction or team priority shifted suddenly. How did you adapt?",
            keywords: ["pivot", "adapt", "flexibility", "communication", "positive", "agile", "priority", "star"],
            idealAnswer: "In agile environments, pivots are natural. When our product direction shifted, I quickly refocused. I helped audit our current codebase to salvage reusable modules, keeping architectural debt low. I scheduled team alignments to discuss the new roadmap, ensuring we understood the 'why' behind the pivot. Approaching changes with flexibility helps maintain team morale and keeps delivery on track.",
            scoreWeights: { tech: 0.2, struct: 0.5, comm: 0.3 }
        },
        {
            title: "Helping a Struggling Teammate",
            question: "Describe a time when you noticed a fellow teammate was struggling with their tasks. What actions did you take?",
            keywords: ["mentor", "struggle", "help", "pair programming", "collaboration", "empathy", "blocker", "star"],
            idealAnswer: "I approach struggling teammates with empathy. I reach out privately to offer help, ensuring they don't feel judged. In one case, a teammate was blocked on a complex service integration. I suggested a pair programming session to debug it together. We identified the issue, documented the solution, and I checked in periodically. This improved their confidence and unblocked the project delivery timeline.",
            scoreWeights: { tech: 0.25, struct: 0.45, comm: 0.3 }
        }
    ]
};

// 2. AUDIO SYNTHESIZER UTILITY (Web Audio API)
class AudioSynthesizer {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playStartBeep() {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, this.ctx.currentTime); // A5 note
        
        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.1);
    }

    playStopBeep() {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, this.ctx.currentTime); // D5 note
        osc.frequency.setValueAtTime(440, this.ctx.currentTime + 0.08); // A4 note
        
        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + 0.18);
    }

    playSuccessChime() {
        this.init();
        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 major arpeggio
        
        notes.forEach((freq, index) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + (index * 0.08));
            
            gain.gain.setValueAtTime(0.08, now + (index * 0.08));
            gain.gain.exponentialRampToValueAtTime(0.001, now + (index * 0.08) + 0.3);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(now + (index * 0.08));
            osc.stop(now + (index * 0.08) + 0.3);
        });
    }
}

const audioSynth = new AudioSynthesizer();

// 3. APPLICATION STATE MANAGER
class StateManager {
    constructor() {
        // App settings and states
        this.activeScreen = 'dashboard';
        this.theme = localStorage.getItem('theme') || 'dark';
        
        // Session storage
        this.sessions = JSON.parse(localStorage.getItem('sessions')) || [];
        
        // Active interview state
        this.activeSession = {
            track: 'frontend',
            level: 'mid',
            mode: 'voice',
            totalQuestions: 5,
            questions: [],
            currentQuestionIndex: 0,
            answers: [],
            timestamps: [],
            timerInterval: null,
            timeSpentSec: 0,
            questionTimeLeft: 120 // 2 minutes per question
        };
        
        // Voice speech variables
        this.synth = window.speechSynthesis;
        this.recognition = null;
        this.isRecording = false;
        this.speechVoice = null;
    }

    init() {
        // Apply initial theme
        document.documentElement.setAttribute('data-theme', this.theme);
        
        // Setup voices selection
        if (this.synth) {
            this.synth.onvoiceschanged = () => this.loadSpeechVoice();
            this.loadSpeechVoice();
        }

        // Setup speech recognition
        this.setupSpeechRecognition();

        // Load stats & table
        this.updateStats();
        this.renderHistoryTable();
        this.renderTrendChart();
    }

    switchScreen(screenId) {
        document.querySelectorAll('.app-screen').forEach(screen => {
            screen.classList.remove('active');
        });
        const targetScreen = document.getElementById(`screen-${screenId}`);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
        this.activeScreen = screenId;

        // Sync header navigation buttons
        document.querySelectorAll('.nav-link').forEach(btn => {
            btn.classList.remove('active');
        });
        if (screenId === 'dashboard') {
            document.getElementById('btn-nav-dashboard').classList.add('active');
        } else if (screenId === 'history') {
            document.getElementById('btn-nav-history').classList.add('active');
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
        this.renderTrendChart(); // redraw with new colors
    }

    loadSpeechVoice() {
        if (!this.synth) return;
        const voices = this.synth.getVoices();
        // Prefer natural sounding English voices, fallback to first English voice
        this.speechVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Microsoft David')) ||
                           voices.find(v => v.lang.startsWith('en')) || 
                           voices[0];
    }

    setupSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn("Web Speech Recognition API is not supported in this browser.");
            document.getElementById('voice-controls').style.display = 'none';
            document.getElementById('audio-hint-text').innerText = "Voice transcription is unavailable in this browser. Please use text entry.";
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        this.recognition.onstart = () => {
            this.isRecording = true;
            document.getElementById('screen-interview').classList.add('mic-active');
            document.getElementById('label-mic-status').innerText = "Listening... Speak now";
            document.getElementById('ai-status').className = "ai-status-label status-listening";
            document.getElementById('ai-status').querySelector('.status-text').innerText = "Listening";
            audioSynth.playStartBeep();
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript + ' ';
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }

            const textarea = document.getElementById('input-response');
            if (finalTranscript) {
                textarea.value += finalTranscript;
            }
            
            const interimDiv = document.getElementById('speech-interim');
            if (interimTranscript) {
                interimDiv.style.display = 'block';
                interimDiv.innerText = interimTranscript;
            } else {
                interimDiv.style.display = 'none';
            }
        };

        this.recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
            this.stopRecording();
        };

        this.recognition.onend = () => {
            this.isRecording = false;
            document.getElementById('screen-interview').classList.remove('mic-active');
            document.getElementById('label-mic-status').innerText = "Click mic to speak";
            document.getElementById('ai-status').className = "ai-status-label status-idle";
            document.getElementById('ai-status').querySelector('.status-text').innerText = "Idle";
            document.getElementById('speech-interim').style.display = 'none';
            audioSynth.playStopBeep();
        };
    }

    startRecording() {
        if (!this.recognition) return;
        this.synth.cancel(); // Stop talking before listening
        try {
            this.recognition.start();
        } catch (e) {
            console.error("Recognition start error:", e);
        }
    }

    stopRecording() {
        if (!this.recognition) return;
        try {
            this.recognition.stop();
        } catch (e) {
            console.error("Recognition stop error:", e);
        }
    }

    toggleRecording() {
        if (this.isRecording) {
            this.stopRecording();
        } else {
            this.startRecording();
        }
    }

    // 4. MOCK INTERVIEW CONTROLLER FLOW
    startInterview(track, level, mode, qCount) {
        audioSynth.init();
        this.synth.cancel(); // Cancel any lingering speech

        this.activeSession.track = track;
        this.activeSession.level = level;
        this.activeSession.mode = mode;
        this.activeSession.totalQuestions = parseInt(qCount);
        this.activeSession.currentQuestionIndex = 0;
        this.activeSession.answers = [];
        this.activeSession.timestamps = [];
        
        // Fetch question subset randomly
        const fullPool = QUESTION_BANK[track] || QUESTION_BANK.frontend;
        // Shuffle pool
        const shuffled = [...fullPool].sort(() => 0.5 - Math.random());
        this.activeSession.questions = shuffled.slice(0, this.activeSession.totalQuestions);

        // UI toggles based on mode
        const voiceControls = document.getElementById('voice-controls');
        const audioHint = document.getElementById('audio-hint-text');
        
        if (mode === 'voice') {
            voiceControls.style.display = 'flex';
            audioHint.innerText = "Interviewer speaks automatically. Tap microphone to record.";
        } else {
            voiceControls.style.display = 'none';
            audioHint.innerText = "Read questions and enter response via keyboard.";
        }

        // Set labels
        const trackTitle = track.replace('_', ' ').toUpperCase();
        document.getElementById('label-role-tag').innerText = trackTitle;
        
        this.switchScreen('interview');
        this.loadQuestion(0);
    }

    loadQuestion(index) {
        this.activeSession.currentQuestionIndex = index;
        
        // Reset states
        this.stopRecording();
        document.getElementById('input-response').value = "";
        document.getElementById('label-q-progress').innerText = `Question ${index + 1} of ${this.activeSession.totalQuestions}`;
        
        const question = this.activeSession.questions[index];
        document.getElementById('display-question').innerText = question.question;

        // Reset timer (120 seconds per question)
        this.activeSession.questionTimeLeft = 120;
        this.updateTimerDisplay();
        
        if (this.activeSession.timerInterval) clearInterval(this.activeSession.timerInterval);
        this.activeSession.timerInterval = setInterval(() => {
            this.activeSession.questionTimeLeft--;
            this.updateTimerDisplay();
            if (this.activeSession.questionTimeLeft <= 0) {
                clearInterval(this.activeSession.timerInterval);
                this.submitAnswer(); // auto submit on timeout
            }
        }, 1000);

        // Voice speech output if mode enabled
        if (this.activeSession.mode === 'voice' && this.synth) {
            const utterance = new SpeechSynthesisUtterance(question.question);
            if (this.speechVoice) {
                utterance.voice = this.speechVoice;
            }
            utterance.rate = 1.0;
            utterance.pitch = 1.0;

            utterance.onstart = () => {
                document.getElementById('ai-status').className = "ai-status-label status-speaking";
                document.getElementById('ai-status').querySelector('.status-text').innerText = "Speaking";
            };

            utterance.onend = () => {
                document.getElementById('ai-status').className = "ai-status-label status-idle";
                document.getElementById('ai-status').querySelector('.status-text').innerText = "Idle";
                // Automatically activate microphone once question completes speaking
                this.startRecording();
            };

            utterance.onerror = () => {
                document.getElementById('ai-status').className = "ai-status-label status-idle";
                document.getElementById('ai-status').querySelector('.status-text').innerText = "Idle";
            };

            this.synth.speak(utterance);
        } else {
            document.getElementById('ai-status').className = "ai-status-label status-idle";
            document.getElementById('ai-status').querySelector('.status-text').innerText = "Idle";
        }
    }

    updateTimerDisplay() {
        const mins = Math.floor(this.activeSession.questionTimeLeft / 60);
        const secs = this.activeSession.questionTimeLeft % 60;
        const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        const timerLabel = document.getElementById('label-timer');
        timerLabel.innerText = timeStr;

        // Change timer colors if running out
        if (this.activeSession.questionTimeLeft <= 15) {
            timerLabel.style.color = '#f43f5e';
            timerLabel.style.borderColor = 'rgba(244, 63, 94, 0.4)';
            timerLabel.style.backgroundColor = 'rgba(244, 63, 94, 0.15)';
        } else {
            timerLabel.style.color = 'var(--clr-danger)';
            timerLabel.style.borderColor = 'rgba(239, 68, 68, 0.2)';
            timerLabel.style.backgroundColor = 'var(--clr-danger-bg)';
        }
    }

    submitAnswer() {
        if (this.activeSession.timerInterval) clearInterval(this.activeSession.timerInterval);
        this.stopRecording();
        
        const answerText = document.getElementById('input-response').value.trim();
        this.activeSession.answers.push(answerText || "[No answer provided]");
        this.activeSession.timestamps.push(new Date().toLocaleTimeString());

        const nextIndex = this.activeSession.currentQuestionIndex + 1;
        if (nextIndex < this.activeSession.totalQuestions) {
            // Next Question
            this.loadQuestion(nextIndex);
        } else {
            // End of Interview - Evaluate!
            this.finishInterview();
        }
    }

    skipQuestion() {
        document.getElementById('input-response').value = "[Skipped Question]";
        this.submitAnswer();
    }

    // 5. EVALUATION HEURISTICS ENGINE
    finishInterview() {
        document.getElementById('ai-status').className = "ai-status-label status-analyzing";
        document.getElementById('ai-status').querySelector('.status-text').innerText = "Analyzing Responses";
        
        // Simulate a slight evaluation delay to create a premium assessment feel
        setTimeout(() => {
            const report = this.evaluateResponses();
            this.saveSession(report);
            this.showFeedback(report);
            audioSynth.playSuccessChime();
        }, 1500);
    }

    evaluateResponses() {
        const questions = this.activeSession.questions;
        const answers = this.activeSession.answers;
        const level = this.activeSession.level;
        
        let totalWeightedScore = 0;
        const questionReports = [];

        // Loop questions
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            const ans = answers[i].toLowerCase();
            const rawAns = answers[i];
            
            // Check keywords hit rate
            const hits = q.keywords.filter(keyword => ans.includes(keyword));
            const hitRate = hits.length / q.keywords.length;

            // Score Calculations
            // A. Technical Accuracy (based on keyword hits + level severity)
            let techScore = hitRate * 100;
            if (level === 'senior') {
                // Senior is penalized if they write very short answers or miss key terms
                techScore = Math.max(10, techScore - 10);
            } else if (level === 'junior') {
                // Junior gets a slight boost
                techScore = Math.min(100, techScore + 15);
            }

            // B. Structure & Clarity
            // Checked via word count, paragraphs, and structured connectors
            const words = rawAns.split(/\s+/).filter(w => w.length > 0).length;
            let structureScore = 50; // baseline
            if (words > 120) structureScore += 20;
            if (words > 60) structureScore += 15;
            
            const connectors = ["firstly", "secondly", "additionally", "furthermore", "example", "situation", "result", "structure", "however", "therefore", "specifically"];
            const connectHits = connectors.filter(c => ans.includes(c)).length;
            structureScore += connectHits * 5;
            structureScore = Math.min(100, Math.max(20, structureScore));

            // C. Delivery (penalized for filler words, boosted for clean length)
            let deliveryScore = 90;
            const fillers = ["um", "uh", "like", "basically", "actually", "sort of"];
            let fillerCount = 0;
            fillers.forEach(f => {
                const regex = new RegExp(`\\b${f}\\b`, 'gi');
                const matches = rawAns.match(regex);
                if (matches) fillerCount += matches.length;
            });
            deliveryScore -= Math.min(40, fillerCount * 6);
            if (rawAns === "[No answer provided]" || rawAns === "[Skipped Question]") {
                deliveryScore = 0;
                techScore = 0;
                structureScore = 0;
            }
            deliveryScore = Math.max(10, deliveryScore);

            // D. Weighted aggregate score
            const weights = q.scoreWeights;
            const finalQScore = Math.round(
                (techScore * weights.tech) + 
                (structureScore * weights.struct) + 
                (deliveryScore * weights.comm)
            );

            // Evaluation details
            let evaluationBadge = "good";
            if (finalQScore >= 80) evaluationBadge = "excellent";
            else if (finalQScore < 50) evaluationBadge = "improve";

            // Strengths list
            const strengths = [];
            if (hits.length > 0) {
                strengths.push(`Addressed core concepts: ${hits.slice(0, 3).map(h => `'${h}'`).join(', ')}.`);
            }
            if (words > 80) {
                strengths.push("Provided a detailed explanation with solid structural elaboration.");
            } else if (words > 0) {
                strengths.push("Gave a concise, direct reply to the prompt.");
            }
            if (connectHits > 1) {
                strengths.push("Structured the response clearly using logical connectors.");
            }
            if (strengths.length === 0) strengths.push("Initiated response delivery.");

            // Weaknesses list
            const weaknesses = [];
            const missing = q.keywords.filter(keyword => !ans.includes(keyword));
            if (missing.length > 0) {
                weaknesses.push(`Missed explaining critical parameters: ${missing.slice(0, 3).map(m => `'${m}'`).join(', ')}.`);
            }
            if (words < 50 && rawAns !== "[No answer provided]") {
                weaknesses.push("Response was too brief. Expand with concrete system implementation examples or architectures.");
            }
            if (fillerCount > 2) {
                weaknesses.push(`Frequent filler word usages detected (${fillerCount} matches). Strive for fluent speech execution.`);
            }
            if (rawAns === "[No answer provided]" || rawAns === "[Skipped Question]") {
                weaknesses.push("No technical inputs were submitted for grading.");
            }

            questionReports.push({
                title: q.title,
                question: q.question,
                answer: rawAns,
                score: finalQScore,
                badge: evaluationBadge,
                tech: Math.round(techScore),
                structure: Math.round(structureScore),
                delivery: Math.round(deliveryScore),
                strengths: strengths,
                weaknesses: weaknesses,
                idealAnswer: q.idealAnswer
            });

            totalWeightedScore += finalQScore;
        }

        const avgScore = Math.round(totalWeightedScore / questions.length);
        
        // overall evaluation summary text generator
        let critiqueSummary = "";
        let gradeText = "";
        if (avgScore >= 80) {
            gradeText = "Strong Pass";
            critiqueSummary = `Exceptional performance! You demonstrated deep technical comprehension of ${this.activeSession.track.replace('_', ' ')} paradigms. Your answers were well-structured, covered critical keywords, and avoided excessive filler verbiage. Ready for direct production loops!`;
        } else if (avgScore >= 65) {
            gradeText = "Pass";
            critiqueSummary = `Solid practice run. You understand the foundational concepts but left room for growth. Focus on adding granular implementation details and eliminating vocal filler to enhance articulation.`;
        } else {
            gradeText = "Needs Practice";
            critiqueSummary = `You missed several key concepts and parameters. We recommend reviewing the model answers, practicing structuring replies via the STAR framework, and reinforcing database, front-end caching, and architectural systems.`;
        }

        return {
            date: new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }),
            track: this.activeSession.track,
            level: this.activeSession.level,
            score: avgScore,
            grade: gradeText,
            critique: critiqueSummary,
            questions: questionReports
        };
    }

    saveSession(report) {
        this.sessions.unshift(report); // add to top
        localStorage.setItem('sessions', JSON.stringify(this.sessions));
        
        // Refresh views
        this.updateStats();
        this.renderHistoryTable();
        this.renderTrendChart();
    }

    updateStats() {
        const count = this.sessions.length;
        document.getElementById('stat-total-runs').innerText = count;

        if (count > 0) {
            const sum = this.sessions.reduce((acc, s) => acc + s.score, 0);
            document.getElementById('stat-avg-score').innerText = `${Math.round(sum / count)}%`;
            
            // find most common track
            const tracks = this.sessions.map(s => s.track);
            const mode = tracks.sort((a,b) =>
                tracks.filter(v => v===a).length - tracks.filter(v => v===b).length
            ).pop();
            const trackClean = mode ? mode.replace('_', ' ') : 'None';
            document.getElementById('stat-focus-role').innerText = trackClean.charAt(0).toUpperCase() + trackClean.slice(1);
        } else {
            document.getElementById('stat-avg-score').innerText = "0%";
            document.getElementById('stat-focus-role').innerText = "None";
        }
    }

    // 6. FEEDBACK PANEL UI RENDERING
    showFeedback(report) {
        this.switchScreen('feedback');
        
        // Meta titles
        const trackTitle = report.track.replace('_', ' ').toUpperCase();
        document.getElementById('feedback-track-title').innerText = `${report.level.toUpperCase()} ${trackTitle} SIMULATOR`;
        document.getElementById('feedback-meta-date').innerText = `Completed on ${report.date}`;
        
        // Set radial score ring
        const scoreRingFill = document.getElementById('score-ring-fill');
        const scoreNum = document.getElementById('feedback-overall-score');
        
        // Percentage math
        scoreNum.innerText = report.score;
        const radius = 50;
        const circumference = 2 * Math.PI * radius; // 314.16
        const offset = circumference - (report.score / 100) * circumference;
        
        // Add color grades to ring path
        let strokeColor = '#10b981'; // green
        if (report.score < 50) strokeColor = '#ef4444'; // red
        else if (report.score < 70) strokeColor = '#f59e0b'; // orange
        
        scoreRingFill.style.stroke = strokeColor;
        scoreRingFill.style.strokeDashoffset = offset;

        // Set grade text classes
        const gradeLabel = document.getElementById('feedback-grade-text');
        gradeLabel.innerText = report.grade;
        gradeLabel.className = `grade-text ${report.score >= 65 ? 'grade-pass' : 'grade-retry'}`;

        // Aggregate metric bars
        const techAvg = Math.round(report.questions.reduce((acc, q) => acc + q.tech, 0) / report.questions.length);
        const structAvg = Math.round(report.questions.reduce((acc, q) => acc + q.structure, 0) / report.questions.length);
        const commAvg = Math.round(report.questions.reduce((acc, q) => acc + q.delivery, 0) / report.questions.length);

        document.getElementById('bar-technical').style.width = `${techAvg}%`;
        document.getElementById('val-technical').innerText = `${techAvg}%`;
        document.getElementById('bar-structure').style.width = `${structAvg}%`;
        document.getElementById('val-structure').innerText = `${structAvg}%`;
        document.getElementById('bar-communication').style.width = `${commAvg}%`;
        document.getElementById('val-communication').innerText = `${commAvg}%`;

        // Executive summary critique
        document.getElementById('feedback-critique-summary').innerText = report.critique;

        // Populate accordion
        const accordion = document.getElementById('feedback-questions-accordion');
        accordion.innerHTML = "";

        report.questions.forEach((q, idx) => {
            const item = document.createElement('div');
            item.className = "accordion-item";
            
            item.innerHTML = `
                <div class="accordion-header" onclick="app.toggleAccordion(this)">
                    <div class="accordion-header-left">
                        <span class="accordion-num">${idx + 1}</span>
                        <span class="accordion-title">${q.title}</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <span class="accordion-badge badge-${q.badge}">${q.score}%</span>
                        <svg class="accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
                <div class="accordion-content">
                    <div class="accordion-body">
                        <div class="critique-block ans">
                            <h5>Your Answer:</h5>
                            <p class="critique-text">${q.answer.replace(/\n/g, '<br>')}</p>
                        </div>
                        <div class="critique-block pos">
                            <h5>Strengths & Key Concepts Hit:</h5>
                            <div class="critique-text">
                                <ul style="padding-left: 1.2rem;">
                                    ${q.strengths.map(s => `<li>${s}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                        <div class="critique-block neg">
                            <h5>Areas for Improvement:</h5>
                            <div class="critique-text">
                                <ul style="padding-left: 1.2rem;">
                                    ${q.weaknesses.map(w => `<li>${w}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                        <div class="critique-block ideal">
                            <h5>Sample Ideal Response:</h5>
                            <p class="critique-text">${q.idealAnswer}</p>
                        </div>
                    </div>
                </div>
            `;
            accordion.appendChild(item);
        });
    }

    toggleAccordion(headerElement) {
        const item = headerElement.parentElement;
        const isActive = item.classList.contains('active');
        
        // Collapse all others
        document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));
        
        if (!isActive) {
            item.classList.add('active');
        }
    }

    // 7. SESSION DATABASE & TABLE RENDERING
    renderHistoryTable() {
        const tbody = document.getElementById('history-table-body');
        const emptyState = document.getElementById('history-empty-state');
        tbody.innerHTML = "";

        if (this.sessions.length === 0) {
            emptyState.style.display = 'block';
            return;
        }
        emptyState.style.display = 'none';

        this.sessions.forEach((session, index) => {
            const tr = document.createElement('tr');
            const trackClean = session.track.replace('_', ' ').toUpperCase();
            
            tr.innerHTML = `
                <td class="hist-date">${session.date}</td>
                <td>${trackClean}</td>
                <td><span class="track-tag" style="background: rgba(255,255,255,0.05); color: inherit;">${session.level.toUpperCase()}</span></td>
                <td>${session.questions.length}</td>
                <td class="hist-score ${session.score >= 65 ? 'pass' : ''}">${session.score}%</td>
                <td>
                    <button class="btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; border-radius: 6px;" onclick="app.viewHistoricalSession(${index})">
                        View Report
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    viewHistoricalSession(index) {
        if (this.sessions[index]) {
            this.showFeedback(this.sessions[index]);
        }
    }

    clearHistory() {
        if (confirm("Are you sure you want to delete all historical practice data? This cannot be undone.")) {
            this.sessions = [];
            localStorage.removeItem('sessions');
            this.updateStats();
            this.renderHistoryTable();
            this.renderTrendChart();
        }
    }

    // 8. DYNAMIC SVG TREND CHART DRAWING
    renderTrendChart() {
        const noChart = document.getElementById('no-chart-msg');
        const chartSvg = document.getElementById('trend-chart');
        
        if (this.sessions.length < 2) {
            noChart.style.display = 'block';
            chartSvg.style.display = 'none';
            return;
        }

        noChart.style.display = 'none';
        chartSvg.style.display = 'block';
        chartSvg.innerHTML = ""; // clear

        // Define SVG assets (gradients)
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const primaryColor = '#6366f1';
        const gridColor = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
        const textColor = isLight ? '#64748b' : '#94a3b8';

        // Add defs
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        defs.innerHTML = `
            <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${primaryColor}" stop-opacity="1" />
                <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.8" />
            </linearGradient>
            <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="${primaryColor}" stop-opacity="0.25" />
                <stop offset="100%" stop-color="${primaryColor}" stop-opacity="0" />
            </linearGradient>
        `;
        chartSvg.appendChild(defs);

        // Chart math variables
        const width = 360;
        const height = 180;
        const padding = { top: 20, right: 25, bottom: 25, left: 30 };
        const graphWidth = width - padding.left - padding.right;
        const graphHeight = height - padding.top - padding.bottom;

        // Take last 7 sessions, chronologically oldest to newest
        const data = [...this.sessions].slice(0, 7).reverse();

        // Draw horizontal grid lines (y axis ticks)
        const yTicks = [0, 25, 50, 75, 100];
        yTicks.forEach(tick => {
            const y = padding.top + graphHeight - (tick / 100) * graphHeight;
            
            // Line
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", padding.left);
            line.setAttribute("y1", y);
            line.setAttribute("x2", width - padding.right);
            line.setAttribute("y2", y);
            line.setAttribute("stroke", gridColor);
            line.setAttribute("stroke-width", "1");
            if (tick !== 0) line.setAttribute("stroke-dasharray", "3 3");
            chartSvg.appendChild(line);

            // Label
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", padding.left - 8);
            text.setAttribute("y", y + 3);
            text.setAttribute("text-anchor", "end");
            text.setAttribute("fill", textColor);
            text.setAttribute("font-size", "9");
            text.setAttribute("font-family", "Inter");
            text.setAttribute("font-weight", "600");
            text.textContent = `${tick}%`;
            chartSvg.appendChild(text);
        });

        // Compute points coordinates
        const points = [];
        const xStep = data.length > 1 ? graphWidth / (data.length - 1) : graphWidth;

        data.forEach((session, index) => {
            const x = padding.left + (index * xStep);
            const y = padding.top + graphHeight - (session.score / 100) * graphHeight;
            points.push({ x, y, score: session.score, date: session.date });
        });

        // Draw Area Fill path
        if (points.length > 0) {
            let areaPathD = `M ${points[0].x} ${padding.top + graphHeight} `;
            points.forEach(pt => {
                areaPathD += `L ${pt.x} ${pt.y} `;
            });
            areaPathD += `L ${points[points.length - 1].x} ${padding.top + graphHeight} Z`;

            const areaPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
            areaPath.setAttribute("d", areaPathD);
            areaPath.setAttribute("fill", "url(#area-gradient)");
            chartSvg.appendChild(areaPath);
        }

        // Draw Line path
        if (points.length > 0) {
            let linePathD = `M ${points[0].x} ${points[0].y} `;
            for (let i = 1; i < points.length; i++) {
                linePathD += `L ${points[i].x} ${points[i].y} `;
            }

            const linePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
            linePath.setAttribute("d", linePathD);
            linePath.setAttribute("class", "trend-line");
            chartSvg.appendChild(linePath);
            
            // Total length for path drawing animation
            const pathLength = linePath.getTotalLength() || 600;
            linePath.setAttribute("stroke-dasharray", pathLength);
            linePath.setAttribute("stroke-dashoffset", pathLength);
        }

        // Draw points and labels
        points.forEach((pt, index) => {
            // Circle node
            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            circle.setAttribute("cx", pt.x);
            circle.setAttribute("cy", pt.y);
            circle.setAttribute("r", "5");
            circle.setAttribute("class", "trend-dot");
            circle.setAttribute("title", `${pt.date}: ${pt.score}%`);
            chartSvg.appendChild(circle);

            // Score numerical hover text label
            const valText = document.createElementNS("http://www.w3.org/2000/svg", "text");
            valText.setAttribute("x", pt.x);
            valText.setAttribute("y", pt.y - 10);
            valText.setAttribute("text-anchor", "middle");
            valText.setAttribute("fill", primaryColor);
            valText.setAttribute("font-family", "Inter");
            valText.setAttribute("font-size", "9");
            valText.setAttribute("font-weight", "800");
            valText.textContent = `${pt.score}%`;
            chartSvg.appendChild(valText);

            // Date label on x axis
            const dateText = document.createElementNS("http://www.w3.org/2000/svg", "text");
            dateText.setAttribute("x", pt.x);
            dateText.setAttribute("y", height - padding.bottom + 15);
            dateText.setAttribute("text-anchor", "middle");
            dateText.setAttribute("fill", textColor);
            dateText.setAttribute("font-size", "8");
            dateText.setAttribute("font-weight", "500");
            // format date to e.g. "Jun 26"
            const parts = pt.date.split(' ');
            dateText.textContent = parts.length >= 2 ? `${parts[1]} ${parts[0]}` : pt.date;
            chartSvg.appendChild(dateText);
        });
    }
}

// 9. INSTANTIATION & DOM BINDINGS
const app = new StateManager();

document.addEventListener('DOMContentLoaded', () => {
    app.init();

    // Theme Toggle Click Handler
    document.getElementById('theme-toggle').addEventListener('click', () => {
        app.toggleTheme();
    });

    // Navigation Click Handlers
    document.getElementById('btn-nav-dashboard').addEventListener('click', () => {
        app.switchScreen('dashboard');
    });

    document.getElementById('btn-nav-history').addEventListener('click', () => {
        app.switchScreen('history');
    });

    // Setup Setup Radio Cards Selection visual states
    const radioCards = document.querySelectorAll('.radio-card');
    radioCards.forEach(card => {
        card.addEventListener('click', () => {
            radioCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            const input = card.querySelector('input[type="radio"]');
            if (input) input.checked = true;
        });
    });

    // Start Simulator Form Submission
    document.getElementById('setup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const track = document.getElementById('select-track').value;
        const level = document.getElementById('select-level').value;
        const mode = document.querySelector('input[name="input-mode"]:checked').value;
        const qCount = document.getElementById('select-q-count').value;
        app.startInterview(track, level, mode, qCount);
    });

    // Microphone click toggling
    document.getElementById('btn-toggle-mic').addEventListener('click', () => {
        app.toggleRecording();
    });

    // Console Button Operations
    document.getElementById('btn-submit-answer').addEventListener('click', () => {
        app.submitAnswer();
    });

    document.getElementById('btn-skip-question').addEventListener('click', () => {
        app.skipQuestion();
    });

    document.getElementById('btn-quit-interview').addEventListener('click', () => {
        if (confirm("Are you sure you want to quit the current practice run? No progress will be saved.")) {
            if (app.activeSession.timerInterval) clearInterval(app.activeSession.timerInterval);
            app.stopRecording();
            app.synth.cancel();
            app.switchScreen('dashboard');
        }
    });

    // Report Actions buttons
    document.getElementById('btn-feedback-dashboard').addEventListener('click', () => {
        app.switchScreen('dashboard');
    });

    document.getElementById('btn-feedback-retry').addEventListener('click', () => {
        app.startInterview(
            app.activeSession.track,
            app.activeSession.level,
            app.activeSession.mode,
            app.activeSession.totalQuestions
        );
    });

    // Database Actions buttons
    document.getElementById('btn-clear-history').addEventListener('click', () => {
        app.clearHistory();
    });
});
