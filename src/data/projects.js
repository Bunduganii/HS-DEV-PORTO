/**
 * PROJECTS DATA
 * All project content lives here. The cards on the homepage and the
 * detail pages (/projects/:slug) are both generated from this array.
 *
 * status: 'in-progress' | 'completed' | 'concept' | 'academic'
 * repo / demo: set to a URL when available, or null to show "not yet public".
 * cover: optional REAL screenshot { src, alt } shown on the card instead of the mock.
 * preview: which illustrative UI mock to draw when there is no cover (ProjectPreview.jsx).
 *          These are design illustrations, NOT real screenshots.
 *          To show real screenshots, put images in /public/projects/<slug>/
 *          and list them in `screenshots`.
 */
export const STATUS_LABELS = {
  'in-progress': 'In Progress',
  completed: 'Completed',
  concept: 'Concept',
  academic: 'Academic Project',
};

export const projects = [
  {
    slug: 'sqcc-quality-control',
    number: '01',
    category: 'Enterprise / Regulatory',
    title: 'SQCC Quality Control Management System',
    shortTitle: 'SQCC',
    status: 'in-progress',
    preview: 'sqcc',
    description:
      'An integrated quality control management system concept designed to digitize shipment registration, document verification, product inspection, laboratory testing, approval workflows, and public verification.',
    tech: ['React.js', 'Python', 'Flask', 'PostgreSQL'],
    repo: 'https://github.com/Bunduganii/SQCC',
    demo: null,
    cover: { src: '/projects/sqcc/login.webp', alt: 'SQCC Quality Control secure login portal with Official, Importer and Citizen account types' },
    screenshots: [
      { src: '/projects/sqcc/login.webp', alt: 'SQCC secure login portal with role selection (Official, Importer, Citizen)' },
    ],
    overview:
      'An integrated digital system designed to support the full lifecycle of regulated products entering Somaliland, connecting importers, inspectors, and regulatory officers through structured, traceable workflows. Built as a software engineering project for the Somaliland Quality Control Commission.',
    problem:
      'Regulatory processes for imported products often depend on paper records and manual hand-offs between departments, which makes it hard to track a shipment from registration to approval and difficult for the public to verify that a product was inspected.',
    objectives: [
      'Importer and shipment registration with structured digital record-keeping',
      'Document submission and verification workflows',
      'Product inspection and laboratory testing tracking',
      'Multi-level approval workflows across regulatory stages',
      'Product traceability and QR-based public product verification',
    ],
    contribution:
      'Designing and developing the system end-to-end: React.js frontend, Python/Flask REST API, PostgreSQL data model, and authentication with role-based access.',
    implementation: [
      'React.js single-page application for importers, inspectors and officers',
      'Python / Flask REST API handling application logic and workflow state',
      'PostgreSQL relational schema for importers, shipments, documents, inspections and approvals',
      'Authentication and role-based access control per regulatory role',
      'QR-based public verification of approved products',
    ],
    challenges: [
      {
        challenge: 'Modelling a multi-stage approval process where each stage depends on the previous one.',
        solution: 'Explicit workflow states stored in the database, so every record has a single, auditable current stage.',
      },
      {
        challenge: 'Different users must only see and act on what their role allows.',
        solution: 'Role-based access control enforced on the API, not only in the interface.',
      },
    ],
  },
  {
    slug: 'anpr-system',
    number: '02',
    category: 'AI / Computer Vision',
    title: 'ANPR Automated Recognition System',
    shortTitle: 'ANPR',
    status: 'academic',
    preview: 'anpr',
    description:
      'An automatic number plate recognition project exploring computer vision and automated vehicle identification.',
    tech: ['Python', 'YOLOv8', 'OCR'],
    repo: null,
    demo: null,
    cover: { src: '/projects/anpr/login.webp', alt: 'ANPR vehicle intelligence system secure login screen over a city traffic scene' },
    screenshots: [
      { src: '/projects/anpr/login.webp', alt: 'ANPR system secure login screen: Next-Generation Vehicle Intelligence' },
    ],
    overview:
      'A computer vision project focused on automatically detecting and recognizing vehicle license plates from images, applying image processing techniques to a practical automation problem relevant to traffic monitoring and security use cases.',
    problem:
      'Reading and recording vehicle plates manually is slow and error-prone. Automating it requires first locating the plate in an image, then turning the plate region into text.',
    objectives: [
      'Detect license plates in vehicle images',
      'Extract the plate region for further processing',
      'Recognise the plate characters as text using OCR',
    ],
    contribution:
      'Built the detection and recognition pipeline in Python: plate detection with YOLOv8, image pre-processing, and OCR text extraction.',
    implementation: [
      'YOLOv8 object detection model to locate plates',
      'Image pre-processing of the cropped plate region before recognition',
      'OCR step to convert the plate image into text',
    ],
    challenges: [
      {
        challenge: 'Plate images vary in lighting, angle and distance.',
        solution: 'Pre-processing the detected region before OCR to give the recogniser a cleaner input.',
      },
    ],
  },
  {
    slug: 'sfiis',
    number: '03',
    category: 'Security / Facial Identification',
    title: 'SFIIS — Somaliland Facial Investigation & Identification System',
    shortTitle: 'SFIIS',
    status: 'in-progress',
    preview: 'brvms',
    description:
      'A facial identification and investigation system that helps authorized investigators find potential matches: upload a photo to search a registered face gallery, or extract faces from CCTV footage and compare them against it.',
    tech: ['React.js', 'CSS', 'Python', 'Flask', 'PostgreSQL', 'OpenCV', 'InsightFace'],
    repo: null,
    demo: null,
    cover: { src: '/projects/sfiis/login.webp', alt: 'SFIIS secure sign-in screen with a facial landmark mesh illustration' },
    screenshots: [
      { src: '/projects/sfiis/login.webp', alt: 'SFIIS secure investigation platform sign-in screen' },
    ],
    overview:
      'SFIIS (Somaliland Facial Investigation & Identification System) helps authorized investigators identify potential matches from two sources: Image-to-Image (upload a photograph and search a registered face gallery) and CCTV-to-Gallery (extract faces from CCTV footage and compare them against the gallery). The MVP runs locally on CPU only, with access restricted to authorized personnel.',
    problem:
      'Investigation teams need a controlled, auditable place to manage evidence and carry out digital identification work, where access is limited to authorized staff and data stays inside a secure local environment.',
    objectives: [
      'Image-to-Image search: upload a photo and search the registered face gallery',
      'CCTV-to-Gallery search: extract faces from CCTV footage and compare them to the gallery',
      'Case and record management for investigators',
      'Secure access for authorized personnel only',
      'Local, CPU-only MVP — no cloud or GPU required',
    ],
    contribution:
      'Designing and developing the system end-to-end: React.js interface, Python/Flask API, PostgreSQL data model, and the OpenCV + InsightFace recognition pipeline.',
    implementation: [
      'React.js + CSS investigator dashboard',
      'Python + Flask API for business logic and search requests',
      'PostgreSQL storing users, cases and records',
      'OpenCV to detect and extract faces from photos and CCTV frames',
      'InsightFace to generate face embeddings and compare them against the gallery',
    ],
    challenges: [
      {
        challenge: 'Sensitive investigation data must not leave a controlled environment.',
        solution: 'Designed to run in a secure local system environment with access limited to authorized personnel.',
      },
    ],
  },
  {
    slug: 'qorshaha-jidhka',
    number: '04',
    category: 'Fitness / Live Website',
    title: 'Qorshaha-Jidhka Fitness Website',
    shortTitle: 'Qorshaha-Jidhka',
    status: 'completed',
    preview: 'fitness',
    description:
      'A live, Somali-language fitness coaching website offering structured training, nutrition plans, transformation stories and coaching sign-up — built for usability and responsive design.',
    tech: ['React.js', 'JavaScript', 'CSS'],
    repo: null,
    demo: 'https://qorshaha-jidhak.vercel.app/',
    cover: { src: '/projects/qorshaha-jidhka/home.webp', alt: 'Qorshaha-Jidhka homepage hero with before-and-after transformation photos' },
    screenshots: [
      { src: '/projects/qorshaha-jidhka/home.webp', alt: 'Qorshaha-Jidhka homepage hero section' },
      { src: '/projects/qorshaha-jidhka/services.webp', alt: 'Qorshaha-Jidhka services: training, nutrition and 24/7 support, plus transformation stories' },
    ],
    overview:
      'Qorshaha-Jidhka ("Body Plan") is a Somali-language fitness coaching website. It presents structured training, nutrition planning and support services, showcases client transformations, and lets visitors sign up for coaching. Includes Home, Coaching, Blog, Socials and About pages.',
    problem:
      'Fitness content is mostly consumed on phones, so the experience has to be clear and easy to use on every screen size.',
    objectives: [
      'Clean, modern interface design',
      'Well-structured, reusable layout',
      'Usable across mobile, tablet and desktop',
    ],
    contribution: 'Designed and built the frontend: layout, components and responsive styling.',
    implementation: [
      'React.js component-based structure',
      'JavaScript for interactivity',
      'Responsive CSS layouts for all screen sizes',
    ],
    challenges: [
      {
        challenge: 'Keeping layouts readable on small screens.',
        solution: 'Mobile-first CSS with layouts that re-flow rather than shrink.',
      },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
