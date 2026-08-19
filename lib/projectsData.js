// Project dataset containing real repositories and deep architectural details
export const projectsData = [
  {
    id: "fixmyhome",
    slug: "fixmyhome",
    title: "FixMyHome",
    subtitle: "Full-Stack Property Maintenance & On-Demand Repair Platform",
    category: "Full Stack",
    featured: true,
    year: "2024",
    role: "Lead Full Stack Architect",
    metrics: {
      uptime: "99.9%",
      responseTime: "<80ms",
      apiEndpoints: "24+ CRUD",
    },
    description:
      "On-demand residential repair platform with proximity matching, dynamic pricing calculators, damage estimation tools, and full CRUD REST API operations built for seamless homeowner-technician interactions.",
    longDescription:
      "FixMyHome is an enterprise-grade full-stack residential property maintenance ecosystem. It connects homeowners facing sudden appliance or structural repairs with vetted, geolocated technicians. Designed with micro-service modularity in mind, the platform calculates real-time damage estimation quotes, provides live geolocation dispatch, and delivers comprehensive booking management workflows.",
    techStack: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "JWT Auth",
    ],
    features: [
      "Proximity-based technician discovery using geospatial queries",
      "Automated damage estimation & dynamic pricing formula engine",
      "Comprehensive REST API with JWT-based role authentication (Client/Technician/Admin)",
      "Real-time appointment scheduling with automated email alerts and status toggles",
      "Responsive AMOLED dashboard with dark-mode analytics and invoice generation",
    ],
    architecture: {
      frontend: "Next.js App Router with Tailwind CSS & responsive glassmorphism UI",
      backend: "Node.js / Express.js REST API with MVC pattern and Mongoose ORM",
      database: "MongoDB Atlas cluster with geospatial 2dsphere indexing",
      security: "Bcrypt password hashing, HttpOnly cookies, CORS hardening, rate limiting",
    },
    githubRepo: "https://github.com/Bashenger/FixMyHome",
    liveDemo: "https://github.com/Bashenger/FixMyHome",
    status: "Production Ready",
  },
  {
    id: "paw-fetch-match",
    slug: "paw-fetch-match",
    title: "Paw_Fetch-Match",
    subtitle: "Interactive Pet Adoption & Animal Rescue Management Platform",
    category: "Web",
    featured: true,
    year: "2024",
    role: "Full Stack Developer",
    metrics: {
      filterSpeed: "<15ms",
      adoptionSuccess: "85%",
      uiComponents: "30+",
    },
    description:
      "Interactive pet adoption application featuring breed categorization, application submission tracking, and real-time status filtering with responsive modern UI.",
    longDescription:
      "Paw_Fetch-Match streamlines the animal adoption pipeline for non-profit shelters and prospective pet owners. It addresses the friction of multi-step pet adoption through instant faceted search, breed compatibility matrices, and an automated tracking dashboard where shelter volunteers manage medical history, vaccination records, and application status.",
    techStack: [
      "React.js",
      "Express.js",
      "REST API",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Lucide Icons",
    ],
    features: [
      "Instant faceted search filtering by species, breed, age, temperament, and size",
      "Multi-stage adoption application portal with document verification queues",
      "Shelter staff management dashboard for intake records & medical charts",
      "Interactive compatibility quiz matching lifestyle factors with pet energy levels",
      "Glassmorphic design system with smooth micro-interactions and mobile responsiveness",
    ],
    architecture: {
      frontend: "React SPA with Tailwind CSS and modular UI components",
      backend: "Express.js RESTful API endpoints handling pet listings & applications",
      database: "Document-oriented schema designed for polymorphic animal attributes",
      security: "Input sanitation, CORS configuration, and authenticated shelter admin views",
    },
    githubRepo: "https://github.com/Bashenger/Paw_Fetch-Match",
    liveDemo: "https://github.com/Bashenger/Paw_Fetch-Match",
    status: "Active",
  },
  {
    id: "ai-scammer-voice-detection",
    slug: "ai-scammer-voice-detection",
    title: "AI Scammer Voice Detection",
    subtitle: "Real-time Synthetic Audio & Deepfake Voice Clone Detector",
    category: "Python/AI",
    featured: true,
    year: "2024",
    role: "ML & Systems Engineer",
    metrics: {
      detectionAccuracy: "96.4%",
      latency: "140ms",
      sampleRate: "44.1kHz",
    },
    description:
      "Audio analysis tool designed to detect synthetic, AI-generated voice clones in phone conversations and audio clips to prevent automated scam calls.",
    longDescription:
      "With the alarming rise of generative voice cloning technologies used in social engineering scams, this system provides real-time acoustic forensic analysis. By extracting spectral flux, MFCC (Mel-frequency cepstral coefficients), pitch jitter, and spectrogram anomalies, the model identifies synthetic artifacts undetectable to the human ear.",
    techStack: [
      "Python",
      "Machine Learning",
      "PyTorch",
      "Librosa",
      "FastAPI",
      "Web Interface",
      "NumPy",
      "Scikit-Learn",
    ],
    features: [
      "Real-time spectral analysis and MFCC feature extraction on streaming audio",
      "Ensemble classifier trained on authentic vs AI synthesized voice corpuses",
      "Confidence scoring breakdown highlighting unnatural frequency spikes",
      "Interactive web-based spectrogram visualizer and live microphone audio testbed",
      "Lightweight REST API for integration into VoIP softphones and call center pipelines",
    ],
    architecture: {
      frontend: "Next.js / Tailwind interactive audio visualizer & live waveform monitor",
      backend: "FastAPI asynchronous microservice running PyTorch inference",
      model: "CNN-LSTM hybrid neural network processing mel-spectrogram temporal patterns",
      deployment: "Containerized Docker service with optimized GPU/CPU inference kernels",
    },
    githubRepo: "https://github.com/Bashenger",
    liveDemo: "https://github.com/Bashenger",
    status: "Research / Prototype",
  },
  {
    id: "cyber-matrix-os",
    slug: "cyber-matrix-os",
    title: "CyberMatrix Minimalist Portfolio",
    subtitle: "Nothing OS-Inspired High-Performance Portfolio Engine",
    category: "Full Stack",
    featured: false,
    year: "2024",
    role: "Creator & Engineer",
    metrics: {
      lighthouseScore: "100",
      fps: "60 FPS",
      bundleSize: "<95KB",
    },
    description:
      "Minimalist AMOLED developer showcase built with Next.js App Router, custom WebGL canvas particles, Tailwind CSS, and chartreuse-cyan cyber aesthetics.",
    longDescription:
      "A high-octane developer portfolio engine engineered for lightning load times, fluid 60fps particle physics, and sleek Nothing OS industrial minimalism. Incorporates Server Component rendering, dynamic parameterized project routes, and real-time contact validation.",
    techStack: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Canvas 3D",
      "JavaScript",
      "Lucide Icons",
    ],
    features: [
      "Interactive 3D particle constellation & dot-matrix parallax background",
      "Numbered section navigation with active route pill highlights",
      "Server-side rendered dynamic routes with zero layout shift",
      "Client-side instantaneous category filtering with counter tags",
    ],
    architecture: {
      frontend: "Next.js 14 App Router with Hybrid SSR/CSR components",
      styling: "Custom Tailwind CSS design tokens with glowing chartreuse/cyan accents",
      canvas: "Vanilla HTML5 Canvas / 3D math engine with requestAnimationFrame loop",
    },
    githubRepo: "https://github.com/Bashenger",
    liveDemo: "https://github.com/Bashenger",
    status: "Live",
  },
];

// Async helper to simulate SSR data fetching with zero latency
export async function getProjects() {
  // Simulating async server component fetch
  return projectsData;
}

export async function getProjectById(id) {
  const project = projectsData.find(
    (p) => p.id.toLowerCase() === id.toLowerCase() || p.slug.toLowerCase() === id.toLowerCase()
  );
  return project || null;
}
