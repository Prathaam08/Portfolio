/* Project data — sourced from the existing portfolio copy and each
   repository's public README (github.com/Prathaam08). No placeholder
   projects, repositories, or live links are invented here. */
window.PROJECTS = [
  {
    id: "wordvoyage",
    title: "WordVoyage",
    tagline: "English dictionary with English-to-Marathi translation",
    description:
      "A dictionary application featuring Word of the Day, account-based favorites, search history, and English-to-Marathi translation.",
    features: ["Word of the Day", "Favorites & search history per account", "English-to-Marathi translation", "Smart search suggestions"],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    cats: ["web", "fullstack"],
    featured: true,
    image: "assets/images/project-images/dictionary.avif",
    imageAlt: "WordVoyage dictionary application",
    icon: "fa-book-open",
    github: "https://github.com/Prathaam08/Dictionary-Application",
    live: "https://wordvoyage.onrender.com/",
    case: {
      problem: "Learners looking up English words also need Marathi meanings, examples, and a way to revisit words they have saved — a plain dictionary lookup does not cover that learning loop.",
      solution: "A full-stack dictionary where users sign in, look up definitions with phonetics, examples, synonyms and antonyms, get automatic English-to-Marathi meanings, and keep favorites and search history stored per account in MongoDB.",
      architecture: ["Browser UI (HTML/CSS/vanilla JavaScript) calls an Express API", "Express + Mongoose persist users, favorites, and search history in MongoDB", "Dictionary and translation data come from dictionaryapi.dev, Datamuse, and the MyMemory Translation API, with a shared word/translation cache to avoid repeat lookups", "Sessions are stored server-side with express-session and connect-mongo"],
      challenges: "Favorites and history left behind by an earlier browser-only version had to survive the move to account-based storage without losing users' saved words.",
      implemented: "Legacy browser-stored favorites and history are automatically migrated into the next account that signs in; translations are cached so repeated words do not re-hit the external APIs.",
      future: ["Shareable word lists", "Spaced-repetition revision prompts for saved words", "Audio pronunciation playback for more entries"]
    }
  },
  {
    id: "sarcasm-detection",
    title: "Sarcasm Detection",
    tagline: "Context-aware sarcasm detection with a fine-tuned DistilBERT model",
    description:
      "A context-aware sarcasm detection system using DistilBERT, incorporating situation and conversation context, with real-time prediction, a feedback loop, and model fine-tuning capabilities.",
    features: ["Real-time sarcasm prediction", "Situation & conversation context inputs", "User feedback loop", "Prediction history"],
    stack: ["Python", "Flask", "Transformers", "DistilBERT", "HTML", "CSS", "JavaScript"],
    cats: ["ai", "web"],
    featured: true,
    image: "assets/images/project-images/sarcasm.jpg",
    imageAlt: "Sarcasm Detection project",
    icon: "fa-comments",
    github: "https://github.com/Prathaam08/upgraded_sarcasm",
    live: null,
    case: {
      problem: "Sarcasm often only makes sense in context — the same sentence can be sincere or sarcastic depending on the situation and who it is said to, so text-only classifiers miss the signal.",
      solution: "A Flask web app that fine-tunes DistilBERT for sarcasm detection and feeds the model both the sentence and contextual choices (situation, person spoken to), then shows a prediction with a feedback loop and history.",
      architecture: ["Preprocessing and training scripts prepare and fine-tune the DistilBERT model", "Flask serves the prediction interface and model inference", "Context selections from the UI are passed alongside the text into the model", "Feedback and prediction history are collected in the app for review"],
      challenges: "Training runs locally and can take up to ~1.2 hours depending on hardware, so the pipeline is split into separate preprocessing and training steps that can be run independently.",
      implemented: "Context is treated as a first-class input rather than an afterthought, and user feedback is captured against each prediction so mistakes can be inspected.",
      future: ["Export collected feedback as a fine-tuning dataset", "Confidence scores alongside the label", "Side-by-side comparison of predictions with and without context"]
    }
  },
  {
    id: "corrugate-iq",
    title: "Corrugate IQ",
    tagline: "Industrial analytics dashboard for corrugated-box manufacturing",
    description:
      "An industrial analytics dashboard tracking OEE across machines, production trends, downtime, paper waste, quality, and order-delay risk, with a rule-based insight engine and CSV export.",
    features: ["OEE tracking across 6 machines", "30-day production trend & downtime Pareto analysis", "Paper waste, quality & rejection monitoring", "Rule-based insights, what-if simulator, CSV export"],
    stack: ["Python", "Flask", "Jinja2", "HTML", "CSS", "JavaScript"],
    cats: ["web", "data", "fullstack"],
    featured: false,
    image: null,
    icon: "fa-industry",
    github: "https://github.com/Prathaam08/corrugate-iq",
    live: "https://corrugate-iq.onrender.com/",
    case: {
      problem: "Plant teams need one view of equipment effectiveness, waste, quality, and at-risk orders instead of scattered spreadsheets, so problems surface late.",
      solution: "A Flask dashboard over JSON datasets (30 days, 6 machines) that computes KPIs and turns them into 8 rule-based actionable insights, plus a what-if simulator for improvement scenarios.",
      architecture: ["Flask blueprints split routes; Jinja2 templates render pages", "Service layer: KPI calculator, insights engine, and simulator kept separate from routes", "Static CSS/JS assets; datasets live as JSON under data/", "Unit tests cover the service layer"],
      challenges: "Turning raw production numbers into something actionable meant separating calculation (KPIs) from interpretation (rules triggered by thresholds).",
      implemented: "The insight engine evaluates 8 rules over the computed KPIs; delay-risk flags on customer orders come from the same KPI pass, and every dataset can be exported to CSV.",
      future: ["Live data ingestion instead of static JSON", "Per-machine drill-down time ranges", "Scheduled insight digests"]
    }
  },
  {
    id: "blockchain-donations",
    title: "Blockchain Donation Platform",
    tagline: "Decentralized NGO donation tracking with verified withdrawals",
    description:
      "A blockchain-based donation system enabling users to donate ETH to verified NGOs, with an organizational portal to track campaigns and process 1-click withdrawals via MetaMask.",
    features: ["Verified NGO wallets & portals", "Campaign ID engraved on-chain", "1-click withdrawals with reentrancy protection", "Global analytics explorer"],
    stack: ["Solidity", "Hardhat", "FastAPI", "PostgreSQL", "Redis", "React"],
    cats: ["fullstack", "web"],
    featured: false,
    image: null,
    icon: "fa-link",
    github: "https://github.com/Prathaam08/Blockchain-Project",
    live: null,
    case: {
      problem: "Donors cannot easily verify where funds went, and NGOs managing donations across campaigns have no transparent, auditable record of raised and withdrawn amounts.",
      solution: "A three-tier Web3 platform: Solidity contracts hold the money and registry, a FastAPI/PostgreSQL backend indexes chain events off-chain, and a React frontend talks to MetaMask for deposits and withdrawals.",
      architecture: ["Blockchain layer: NGORegistry, DonationTracker, and MilestoneVault contracts (Hardhat, OpenZeppelin)", "Backend: FastAPI + SQLAlchemy sync engine indexes events into PostgreSQL; Celery + Redis process receipts asynchronously", "Frontend: React/Vite with ethers.js and React Query caching"],
      challenges: "Reading contract state directly from the chain is slow, and withdrawals are a reentrancy risk if checks are not ordered correctly.",
      implemented: "An off-chain indexer mirrors on-chain events into PostgreSQL for fast queries, and contracts follow Checks-Effects-Interactions with OpenZeppelin ReentrancyGuard on withdrawals.",
      future: ["Milestone-based escrow releases", "Donor receipts linked to transaction hashes", "Multi-token support beyond ETH"]
    }
  },
  {
    id: "manet-simulation",
    title: "MANET Protocol Simulation",
    tagline: "Web-based simulator and auto-tester for ad-hoc routing protocols",
    description:
      "A MANET Protocol Auto-Tester to visualize and compare routing protocols (AODV, DSDV, DSR, OLSR) across configurable scenarios, ranking them by a composite performance score.",
    features: ["Custom Python/SimPy simulation engine", "AODV, DSDV, DSR & OLSR protocols", "Automated multi-scenario protocol ranking", "PDR, delay, throughput, overhead & energy metrics"],
    stack: ["Python", "SimPy", "Flask", "HTML", "CSS", "JavaScript"],
    cats: ["data", "web"],
    featured: false,
    image: null,
    icon: "fa-network-wired",
    github: "https://github.com/Prathaam08/Advanced-Manet-Simulation",
    live: "https://manet-simulation.onrender.com/",
    case: {
      problem: "Comparing MANET routing protocols by hand across random scenarios is slow and hard to reproduce, which makes protocol selection guesswork for students and researchers.",
      solution: "A custom discrete-event engine in Python/SimPy (not ns-3) with node, mobility, and protocol models, wrapped in a web UI that configures scenarios, visualizes runs, and auto-ranks protocols by a composite score.",
      architecture: ["simulation_engine/: simulator (SimPy topology), protocols, node/packet models, auto_protocol_tester, config", "Flask app serves the configuration and results dashboard", "Mobility models: Random Waypoint and Random Walk"],
      challenges: "Four protocols with different routing strategies had to share one node/packet model so results stay comparable across runs.",
      implemented: "The auto-tester runs multiple random scenarios, computes packet delivery ratio, end-to-end delay, throughput, routing overhead, and energy consumption, then ranks protocols on a composite score.",
      future: ["Saved scenario presets for repeatable comparisons", "Exportable result reports", "3D/topology playback of a run"]
    }
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis Dashboard",
    tagline: "Keyword sentiment across Twitter and Reddit, visualized",
    description:
      "An interactive dashboard for analyzing sentiments from Twitter and Reddit using TextBlob, visualizing results with bar charts, word clouds, and timelines.",
    features: ["Twitter (Tweepy) & Reddit (PRAW) collection", "Text cleaning + TextBlob classification", "Sentiment distribution charts", "Word cloud & length-vs-sentiment plots"],
    stack: ["Python", "NLP", "TextBlob", "Tweepy", "PRAW", "Matplotlib", "Seaborn"],
    cats: ["ai", "data"],
    featured: false,
    image: "assets/images/project-images/sentiment.avif",
    imageAlt: "Sentiment Analysis Dashboard project",
    icon: "fa-chart-line",
    github: "https://github.com/Prathaam08/sentiment_analysis",
    live: null,
    case: {
      problem: "Raw social posts about a keyword are too noisy to read one by one; the overall public sentiment and the words driving it need to be summarized visually.",
      solution: "A Python pipeline that collects posts for a user-supplied keyword from Twitter and Reddit, cleans the text, classifies sentiment with TextBlob, and renders distribution charts and a word cloud.",
      architecture: ["Collection: Tweepy (Twitter API v2) and PRAW (Reddit), keys loaded from .env via python-dotenv", "Cleaning removes URLs, mentions, and special characters before analysis", "Visualization: Matplotlib/Seaborn charts plus a word cloud, behind an interactive menu"],
      challenges: "Text from two platforms differs in format and noise, so cleaning and classification had to run on a common normalized form.",
      implemented: "Sentiment-vs-length scatter and box plots sit alongside distribution charts, so the dashboard shows both how people feel and how much they wrote.",
      future: ["Scheduled re-runs to track sentiment over time", "Per-platform comparison view", "Export of the classified dataset"]
    }
  },
  {
    id: "ai-resume-ranker",
    title: "AI-Powered Resume Ranker",
    tagline: "NLP-based ranking of resumes against a job description",
    description:
      "An application that analyzes and ranks job applicants' resumes against a job description using NLP — TF-IDF vectorization and cosine similarity — with skill-gap analysis and exportable reports.",
    features: ["PDF, DOCX & TXT resume parsing", "TF-IDF + cosine similarity scoring", "Skill-gap analysis per applicant", "Ranking dashboard with PDF/CSV export"],
    stack: ["Python", "NLP", "TF-IDF", "Scikit-learn"],
    cats: ["ai", "data"],
    featured: false,
    image: null,
    icon: "fa-file-lines",
    github: "https://github.com/Prathaam08/AI-Powered-Resume-Ranker",
    live: null,
    case: {
      problem: "Manually screening every resume against a job description is slow, and inconsistent first passes can miss strong candidates or introduce bias.",
      solution: "Resumes are parsed across formats, normalized with NLP preprocessing, vectorized with TF-IDF, and scored against the job description by cosine similarity — with experience validation and per-candidate skill gaps.",
      architecture: ["Parsing layer extracts text from PDF, DOCX, and TXT uploads", "NLP preprocessing feeds TF-IDF vectorization in scikit-learn", "Scoring combines text similarity with experience checks", "Dashboard lists ranked candidates with skill visualizations and exportable reports"],
      challenges: "Objective scoring only helps if the text being compared is cleaned consistently across very different resume formats.",
      implemented: "Skill-gap analysis shows exactly which required skills each candidate is missing, so the ranking stays explainable instead of a black-box number.",
      future: ["Candidate comparison view", "Recruiter-tunable scoring weights", "Bias audits over historical rankings"]
    }
  },
  {
    id: "titanic-prediction",
    title: "Titanic Survival Prediction",
    tagline: "End-to-end ML pipeline: preprocessing to a Flask prediction app",
    description:
      "A machine learning web app predicting Titanic passenger survival with a Random Forest classifier, covering the complete data-science workflow from cleaning to deployment.",
    features: ["Missing-value handling (median/mode)", "Label & one-hot encoding, feature scaling", "Random Forest classifier", "Flask prediction interface"],
    stack: ["Python", "Scikit-learn", "Flask", "Pandas"],
    cats: ["ai", "data"],
    featured: false,
    image: null,
    icon: "fa-ship",
    github: "https://github.com/Prathaam08/Titanic_survival_Prediction",
    live: null,
    case: {
      problem: "Survival depended on a mix of passenger class, sex, age, and fare — a useful exercise in turning a messy historical dataset into a working prediction system.",
      solution: "A full pipeline: clean the Kaggle Titanic dataset, encode and scale features, train a Random Forest classifier, and serve predictions through a Flask web app.",
      architecture: ["Dropping irrelevant columns (PassengerId, Name, Ticket, Cabin)", "Age/Fare filled with median, Embarked with mode; Sex label-encoded, Pclass one-hot encoded", "StandardScaler applied to numeric features before training", "Flask front-end collects passenger details and returns the prediction"],
      challenges: "Missing values and mixed categorical/numeric columns needed different treatments before any model could learn from the data.",
      implemented: "Random Forest was chosen for its robustness on tabular data; preprocessing decisions (medians, encoding, scaling) are kept explicit and reproducible.",
      future: ["Model comparison (logistic regression, gradient boosting)", "Feature-importance visualization in the UI", "Refit pipeline so preprocessing ships with the model"]
    }
  },
  {
    id: "career-counsellor",
    title: "AI Virtual Career Counsellor",
    tagline: "Multilingual Streamlit chatbot for career-path guidance",
    description:
      "An intelligent, multilingual career guidance chatbot built with Streamlit, NLP, and machine learning that recommends career paths from interests, personality, and job-market trends.",
    features: ["Interest-based career suggestions", "Multilingual input support", "Real-time job & salary data (Adzuna API)", "Curated learning resources per path"],
    stack: ["Python", "Streamlit", "NLP", "Machine Learning"],
    cats: ["ai", "web"],
    featured: false,
    image: null,
    icon: "fa-compass",
    github: "https://github.com/Prathaam08/AI-Virtual-Career-Counsellor",
    live: "https://ai-virtual-career-counsellor-08.streamlit.app/",
    case: {
      problem: "Students unsure which career path fits their interests often get generic advice disconnected from real openings and salaries.",
      solution: "A Streamlit chatbot that takes free-text interests (e.g. “I love coding and solving logical problems”), uses NLP/ML to suggest career paths, and backs suggestions with live job and salary data and learning resources.",
      architecture: ["Streamlit UI with custom CSS", "NLP matching of free-text input to career profiles", "Google Translate (via API) for multilingual input", "Adzuna API supplies real-time job and salary data"],
      challenges: "Free-text interests are ambiguous, so suggestions need to combine the matched profile with external market data to stay useful.",
      implemented: "Each recommendation is paired with curated learning resources and market data instead of a bare label, in a clean interactive interface.",
      future: ["Saved career-path plans", "Personality-quiz onboarding", "Regional job-market filtering"]
    }
  }
];
