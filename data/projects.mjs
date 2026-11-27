// Replace https://github.com/ placeholders with the respective project repository URLs.
// Source notes and outstanding content are documented in CONTENT.md.
export const projects = [
  {
    slug: "studyportal",
    title: "StudyPortal",
    organization: "",
    duration: "November 2024 – April 2026",
    category: "Full-stack / Backend",
    tier: "flagship",
    status: "Platform built · MCP in development",
    summary:
      "A shared home for course resources. Built to make finding, organizing, and contributing study material easier across campus.",
    tags: ["Elixir", "Phoenix", "PostgreSQL", "AWS S3"],
    repository: "https://github.com/sdslabs/studyportal-web",
    links: [
      {
        label: "Flutter frontend source",
        href: "https://github.com/sdslabs/studyportal-web",
      },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Course material is often scattered across files, courses, and informal sharing channels. StudyPortal brings discovery, contribution, and personal organization into one study resources platform.",
        ],
      },
      {
        title: "What I built",
        bullets: [
          "Course-wise resource search, course bookmarks, and pinned files.",
          "Community-driven file uploads and resource requests, with reporting for problematic content.",
          "Offline downloads and an integrated PDF viewer.",
          "A project management feature for organizing resources across multiple courses and files.",
        ],
      },
      {
        title: "Engineering the platform",
        paragraphs: [
          "The platform includes a web application and an upcoming Flutter mobile app. My work follows Clean Architecture and SOLID principles, separating application responsibilities so features can evolve without tying every change to the interface.",
          "The Elixir/Phoenix backend uses Ecto and PostgreSQL for structured application data, and AWS S3 for uploaded files. The accessible backend source separates course, file, request, report, and bookmarking concerns into dedicated modules.",
        ],
      },
      {
        title: "Designing for campus use",
        paragraphs: [
          "Campus-wide use and thousands of concurrent students are design targets, rather than measured adoption or load-test results. Keeping resource metadata in PostgreSQL and file objects in S3 separates database responsibilities from binary storage.",
        ],
      },
    ],
    workflow: {
      title: "Platform overview",
      steps: [
        "Web / upcoming Flutter app",
        "Elixir · Phoenix API",
        "PostgreSQL metadata / AWS S3 files",
      ],
      caption:
        "A high-level view of the platform’s application and storage boundaries.",
    },
    extension: {
      title: "In development: an MCP server",
      text: "I’m extending StudyPortal so AI agents can interact with its resources through the Model Context Protocol. Intended workflows include personalized study plans, resource retrieval, and syllabus summarization. This extension is still being developed; these agent workflows are not completed platform features.",
    },
  },
  {
    slug: "from-neurons-to-transformers",
    title: "From Neurons to Transformers",
    organization: "",
    duration: "December 2025 – January 2026",
    category: "Machine Learning / Deep Learning",
    tier: "featured",
    summary:
      "From recurrent sequence models to self-attention: implementing neural translation and Transformer building blocks from scratch.",
    tags: ["Seq2Seq", "LSTM", "Attention", "Transformers"],
    repository: "https://github.com/Chalhotra/DL-for-CV-UMich",
    sections: [
      {
        title: "Learning through implementation",
        paragraphs: [
          "I built an attention-based Neural Machine Translation model using a Seq2Seq architecture, then implemented Transformer components to understand how modern networks represent and process sequences. The focus was on the architecture and its mechanics.",
        ],
      },
      {
        title: "My contributions",
        bullets: [
          "Designed an LSTM encoder-decoder with attention and teacher forcing.",
          "Implemented efficient data preprocessing for sequence inputs.",
          "Built Transformer blocks from scratch, including multi-head self-attention and positional encodings.",
          "Implemented LayerNorm and residual connections within the blocks.",
        ],
      },
      {
        title: "Two approaches to sequences",
        paragraphs: [
          "The encoder-decoder model processes sequences through recurrent state, with attention providing access to encoder representations. Transformer blocks instead use self-attention and positional information. Implementing both helped me examine the role of each component directly.",
        ],
      },
    ],
    workflow: {
      title: "Seq2Seq translation workflow",
      steps: [
        "Preprocessed input sequence",
        "LSTM encoder + attention",
        "Decoder with teacher forcing",
      ],
      caption:
        "Training workflow for the recurrent translation model. Transformer blocks were implemented separately.",
    },
  },
  {
    slug: "krypto",
    title: "Krypto",
    organization: "",
    duration: "March 2026 – April 2026",
    category: "Security / Python",
    tier: "featured",
    summary:
      "A terminal-based password manager with encrypted local credential storage and no cloud dependency.",
    tags: ["Python", "AES-256", "CLI", "Local storage"],
    repository: "https://github.com/Chalhotra/Krypto",
    sections: [
      {
        title: "The idea",
        paragraphs: [
          "Build a small, local password manager that makes credential management available from the terminal, without requiring an external service.",
        ],
      },
      {
        title: "My contributions",
        bullets: [
          "Implemented AES-256 encryption for locally stored credentials.",
          "Added password hashing with salting for master-password protection.",
          "Designed CLI commands to add, retrieve, update, and delete credentials.",
          "Kept storage entirely local, with zero cloud dependency.",
        ],
      },
      {
        title: "Implementation scope",
        paragraphs: [
          "This project brings together command-line interaction, local persistence, and cryptographic building blocks in a focused utility. Credentials stay on the user’s machine, while the CLI handles the everyday operations of a password vault.",
        ],
      },
    ],
  },
  {
    slug: "time-series-forecasting",
    title: "Time Series Forecasting Analysis",
    organization: "",
    duration: "March 2026 – April 2026",
    category: "Machine Learning / Applied Mathematics",
    tier: "standard",
    summary:
      "An end-to-end forecasting study comparing regression, feed-forward networks, and recurrent models on five years of NVIDIA stock data.",
    tags: ["BiLSTM", "AdamW", "Time series", "Model evaluation"],
    repository: "https://github.com/",
    sections: [
      {
        title: "The experiment",
        paragraphs: [
          "I used stock-price forecasting as a way to study the complete machine learning workflow: collecting time-indexed data, building sequences, comparing architectures, and evaluating predictions.",
        ],
      },
      {
        title: "My contributions",
        bullets: [
          "Built automated data ingestion and cleaning for five years of historical NVIDIA data.",
          "Used chronological train/test splitting and sliding-window sequence construction.",
          "Trained a three-layer bidirectional LSTM with AdamW.",
          "Benchmarked linear regression, feed-forward neural networks, and LSTM architectures.",
          "Evaluated test predictions using MSE, MAE, and R metrics.",
        ],
      },
      {
        title: "Methodology",
        paragraphs: [
          "Chronological splitting preserves the ordering of the forecasting task. Sliding windows turn the historical series into input sequences, while the baseline models provide context for comparing the recurrent architecture. The comparison focuses on evaluation across model families.",
        ],
      },
    ],
    workflow: {
      title: "Experiment pipeline",
      steps: [
        "Ingest & clean historical data",
        "Chronological split & windows",
        "Train baselines & BiLSTM",
        "Evaluate MSE / MAE / R",
      ],
      caption:
        "A comparative modeling workflow, from raw data to test-set evaluation.",
    },
  },
  {
    slug: "ray-tracer",
    title: "Ray Tracer",
    category: "Computer Graphics / Systems",
    tier: "standard",
    status: "Work in progress",
    summary:
      "Building a C++ ray tracer one concept at a time, following Ray Tracing in One Weekend. Currently at image output and vector math.",
    tags: ["C++", "Vector math", "PPM", "CMake"],
    repository: "https://github.com/Chalhotra/ray-tracer",
    image: {
      src: "/projects/ray-tracer-gradient.png",
      alt: "Actual gradient image generated by the ray tracer’s current pixel-output implementation.",
      caption:
        "Actual project output: a 256 × 256 color gradient, before scene rendering.",
      width: 256,
      height: 256,
    },
    sections: [
      {
        title: "Why build a ray tracer?",
        paragraphs: [
          "I’m following Ray Tracing in One Weekend to connect mathematical ideas with lower-level programming. Working through image generation and vector operations makes those abstractions concrete.",
        ],
      },
      {
        title: "Implemented so far",
        bullets: [
          "A scanline-based image writer producing a 256 × 256 color gradient in the PPM format.",
          "A three-dimensional vector type with arithmetic, length, normalization, dot products, and cross products.",
          "Color-to-byte conversion and a CMake build configuration.",
        ],
      },
      {
        title: "Current boundary",
        paragraphs: [
          "The local source also contains an unfinished ray class. The current executable writes the gradient directly; it does not yet trace rays through a scene. Camera setup, object intersections, materials, and lighting are not presented as completed features.",
        ],
      },
    ],
    links: [
      {
        label: "Ray Tracing in One Weekend",
        href: "https://raytracing.github.io/books/RayTracingInOneWeekend.html",
      },
    ],
  },
  {
    slug: "monumento",
    title: "Monumento",
    organization: "AOSSIE",
    category: "Open Source",
    tier: "additional",
    summary:
      "Contributions to a Flutter open-source app: discovery-feed fixes, following behavior, sign-in UI, and developer documentation.",
    tags: ["Flutter", "Dart", "Bug fixes", "Documentation"],
    repository: "https://github.com/AOSSIE-Org/Monumento",
    sections: [
      {
        title: "Contributing upstream",
        paragraphs: [
          "My contributions focus on user-facing bugs and making the project easier to set up. The links below go directly to my merged pull requests.",
        ],
      },
      {
        title: "Merged contributions",
        bullets: [
          "Fixed infinite loading and empty discovery/feed behavior when a user follows nobody; prevented self-following and corrected navigation to one’s own profile (#213).",
          "Documented Google Sign-In setup for the web app (#230).",
          "Fixed the Google sign-in button’s hover appearance on the Flutter web app (#253).",
          "Removed the unused default counter app (#198).",
        ],
      },
    ],
    links: [
      {
        label: "Discovery & following fix · #213",
        href: "https://github.com/AOSSIE-Org/Monumento/pull/213",
      },
      {
        label: "Web setup documentation · #230",
        href: "https://github.com/AOSSIE-Org/Monumento/pull/230",
      },
      {
        label: "Sign-in button fix · #253",
        href: "https://github.com/AOSSIE-Org/Monumento/pull/253",
      },
      {
        label: "Counter app cleanup · #198",
        href: "https://github.com/AOSSIE-Org/Monumento/pull/198",
      },
    ],
  },
  {
    slug: "semantic-book-recommender",
    title: "Semantic Book Recommender",
    category: "Learning Experiment",
    tier: "additional",
    status: "Tutorial-based",
    summary:
      "A small semantic-search experiment built while following a freeCodeCamp tutorial, using book descriptions to retrieve recommendations.",
    tags: ["Python", "Embeddings", "Chroma", "Gradio"],
    repository: "https://github.com/Chalhotra/semantic-book-recommender",
    sections: [
      {
        title: "Learning context",
        paragraphs: [
          "This is a tutorial-based project following freeCodeCamp, rather than an independently designed recommendation system. It gave me hands-on experience with embeddings, vector retrieval, and a lightweight user interface.",
        ],
      },
      {
        title: "What the source implements",
        bullets: [
          "Encodes queries using a Hugging Face sentence embedding model.",
          "Retrieves similar book descriptions from a persistent Chroma vector store.",
          "Joins retrieved ISBN metadata to a pandas book dataset.",
          "Displays the retrieved books with titles, authors, and descriptions in a Gradio gallery.",
        ],
      },
    ],
  },
];

export const selectedProjects = projects.filter((project) =>
  ["flagship", "featured"].includes(project.tier),
);
