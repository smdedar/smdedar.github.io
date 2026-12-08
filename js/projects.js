const projects = [
    {
        "title": "Argus: AI Security & Governance Control Plane",
        "description": "Proof of concept built at Lostar that monitors corporate AI usage, flags risks with explainable rules and maps findings to OWASP LLM Top 10, NIST AI RMF and ISO/IEC 42001. FastAPI, PostgreSQL, Redis and Docker backend with a Next.js dashboard and 400+ tests in CI. Click for the demo video.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "https://drive.google.com/file/d/1z6vevxJvN8iQCuMIhMY2CtQDus8PYahh/view?usp=sharing",
        "github": "#"
    },
    {
        "title": "AquaLock SIS: 1st Place, CyberMACS \"Defend What Matters\" Hackathon",
        "description": "Team PUREIT's winning entry, also Best in Track A (Resilience Under Attack). A simulated water-treatment dosing plant with an independent safety instrumented system that blocks a replay of the 2021 Oldsmar lye-dosing attack. Python and FastAPI, with attack scripts to test it.",
        "date": "2026 · Team project",
        "authors": "Team PUREIT",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Layered Defenses for LLM Applications (Research Testbed)",
        "description": "Reproducible testbed for my IACyC 2026 paper. It puts a deliberately vulnerable LLM support agent behind WAFs and LLM guardrails and measures which layers stop semantic attacks such as prompt injection. Python, FastAPI, Docker and pytest.",
        "date": "2026 · Research",
        "authors": "S M Dedar Alam, Quazi Fariha Tasnim, Mahdi Mohammad Shibli",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Fastango: Modular FastAPI Backend Template",
        "description": "Django-inspired FastAPI template where each feature is a self-contained module that mounts itself. Async SQLAlchemy 2.0, Alembic, Pydantic v2, JWT auth with default-deny private routes, Redis rate limiting, request IDs and health probes. Docker, GitHub Actions, ruff, mypy and pytest.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/TheTechFolk/fastango"
    },
    {
        "title": "Guardian: Scam Protection Voice Assistant (Hackathon)",
        "description": "Voice assistant that helps an older person check whether a link, message or caller is genuine, and can ask the family on Telegram. FastAPI MCP server, sandboxed headless Chromium behind an SSRF guard, and rule-based scam red flags. Built by a team in two days.",
        "date": "2026 · Team project",
        "authors": "Team project",
        "url": "#",
        "github": "https://github.com/Amaanrais/guardian-alexa"
    },
    {
        "title": "Recall: Long-Chat Memory Retrieval (RxAI Hackathon)",
        "description": "Hackathon entry that finds the answer in months of chat history, cites the source conversations and abstains when the evidence is not there. Python standard library with a Streamlit demo.",
        "date": "2026 · Team project",
        "authors": "Team Null Pointer",
        "url": "#",
        "github": "#"
    },
    {
        "title": "MedParser",
        "description": "Stateless FastAPI service that turns a lab report (PDF or image) into typed JSON: report metadata plus every test result with its unit, reference range and an abnormal flag. Uses Google Gemini with a strict Pydantic schema. Deployed on Vercel.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/devded/medparser"
    },
    {
        "title": "MedTracker",
        "description": "Lab-report and biomarker dashboard built on MedParser. Upload a report and follow each biomarker over time against its reference range. Next.js, TypeScript, Firestore and Recharts.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/devded/meditracker-dashboard"
    },
    {
        "title": "Monolog",
        "description": "Offline-first desktop note app that syncs to Notion. Notes are saved locally first and pushed to a Notion database as real pages, and edits made in Notion come back on the next sync. Tauri 2 with a Rust backend, React and TypeScript, with releases for Linux, macOS and Windows.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/devded/NotionNote"
    },
    {
        "title": "Notionance",
        "description": "Expense tracker that uses your own Notion workspace as its database. The integration token stays in an httpOnly cookie and every call goes through server-side routes. Next.js and TypeScript.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/devded/notionance"
    },
    {
        "title": "LimitLens",
        "description": "Shows Claude Code and Antigravity CLI usage limits and reset times in the Ubuntu/GNOME top bar. Python collector with no dependencies plus a GNOME Shell extension.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/devded/LimitLens"
    },
    {
        "title": "Dev Notebook",
        "description": "About 250 pages of backend interview cheatsheets and framework tutorials, organised by language and framework. VitePress on GitHub Pages.",
        "date": "2026",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/devded/dev-notebook"
    },
    {
        "title": "CVE Monitor & Alert Bot",
        "description": "FastAPI bot that polls the NVD for new CVEs, matches them against a team's dependency versions and sends tiered Slack alerts with CVSS scores and links to public proof-of-concept repos.",
        "date": "2026 · Security tool",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "HTTP Tracker Plus",
        "description": "Chromium extension on the Chrome Web Store for capturing and analysing HTTP/HTTPS traffic, with request inspection, header modification and advanced filtering.",
        "date": "Security tool",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "eCommerce Price Compare",
        "description": "A real-world application that compares prices for a specific product across various eCommerce platforms in Bangladesh, helping users find the best deals.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/smdedar/flask-basic-ecommerce-price-compare"
    },
    {
        "title": "DAWA: Disaster Alert Web Application",
        "description": "A web application that fetches real-time tweets based on custom tags to identify disaster-related events and extract location information. This tool aids quick response teams during emergencies.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "https://devded.github.io/Location-Checker/",
        "github": "https://github.com/devded/Location-Checker/"
    },
    {
        "title": "Routine Maker",
        "description": "An application designed to create beautiful and customizable class routines for students and faculty members.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "https://smdedar.github.io/RoutineMaker/",
        "github": "https://github.com/smdedar/RoutineMaker"
    },
    {
        "title": "DNote",
        "description": "A text storage site where users can securely store and share plain text.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/smdedar/DNote"
    },
    {
        "title": "BDONATE",
        "description": "A platform designed to connect blood donors with recipients, helping save lives by streamlining the blood donation process.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Sent2Mail",
        "description": "A simple file-sharing service that allows users to send files directly via email without requiring a login.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "LBShortner",
        "description": "A URL shortener that leverages the Bitly API to transform long URLs into short, shareable links.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Web Messenger (Firebase & JavaScript)",
        "description": "A web-based messenger that uses Firebase for real-time communication between users.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Web Messenger (PHP & MySQL)",
        "description": "A chat application built using PHP and MySQL, enabling users to communicate through a web interface.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Onedrive Files Direct Link Creator",
        "description": "Generates direct download links for files hosted on OneDrive, making file sharing easier and more convenient.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Google Drive Files Link Creator",
        "description": "A tool to create direct download links for files stored on Google Drive.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Password System Management",
        "description": "A secure password management system that helps users store, organize, and retrieve their passwords efficiently.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Link Shortener (Using Cutly API)",
        "description": "A fast and efficient URL shortener that converts long URLs into short links using the Cutly API.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Chat Room Extension",
        "description": "A browser extension that adds a chat room feature to any Chromium-based browser, allowing users to communicate seamlessly.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Chi Square Addon",
        "description": "A Firefox browser addon designed for performing Chi-Square statistical analysis.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Single Server Queue (Simulation Course Project)",
        "description": "A simulation project that models and analyzes single-server queue systems.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "LAN Messenger",
        "description": "A LAN-based messaging application that allows users to communicate within a local network.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "FAM (Free Advertising Mail)",
        "description": "An email marketing system that allows users to send free advertising emails to a targeted audience.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "JS API for Sending SMS",
        "description": "A JavaScript-based API designed to send SMS through specific bulk SMS providers.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Club Management",
        "description": "A comprehensive system for managing university or community clubs, including member management, event organization, and communication.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "#"
    },
    {
        "title": "Network FTP Scanner",
        "description": "A tool to scan and discover FTP servers on a network, providing a list of accessible servers.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "https://ftpscan.github.io/",
        "github": "https://github.com/smdedar/bdftpscan"
    },
    {
        "title": "Automate Invoice",
        "description": "Generates invoices automatically, helping users manage their billing and transactions efficiently.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "https://smdedar.github.io/Automated-Invoice/",
        "github": "https://github.com/smdedar/Automated-Invoice"
    },
    {
        "title": "AdBlock Detector",
        "description": "Detects users with ad-blocking extensions enabled and displays a warning message to disable it for better website functionality.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "https://smdedar.github.io/AdBlock-Detector/",
        "github": "https://github.com/smdedar/AdBlock-Detector"
    },
    {
        "title": "Blog Site & API",
        "description": "A blogging platform developed using Django, complete with an API for external integrations.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/smdedar/blogsite-django"
    },
    {
        "title": "URL Shortener & QR Code Generator",
        "description": "A web application that shortens URLs and generates QR codes using Django.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "#",
        "github": "https://github.com/smdedar/link_shortner_django"
    },
    {
        "title": "Search Movie (React)",
        "description": "A movie search application developed using React and the TMDB API to provide detailed movie information.",
        "date": "2023",
        "authors": "S M Dedar Alam",
        "url": "https://nostalgic-jones-f00089.netlify.app/",
        "github": "https://github.com/smdedar/Search-Movie"
    }
];