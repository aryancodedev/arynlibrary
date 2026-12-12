export const BOOKS_DATA = [
  {
    id: 'about-volume',
    destination: 'about',
    title: 'Chronicle of the Architect',
    subtitle: 'Aryan Thakur — Autobiography',
    color: '#5C1D24',
    position: [-9.96, 1.62, -2.0],
    rotation: [0, Math.PI / 2, 0],
    dimensions: [0.08, 0.56, 0.34],
    spreads: [
      {
        left: {
          type: 'author',
          chapter: 'Page 01 — The Author',
          authorName: 'Aryan Thakur',
          heading: 'A mind that builds.',
          supporting: 'An engineer in progress. A builder by curiosity.',
          signature: 'Aryan Thakur',
        },
        right: {
          type: 'portrait',
          chapter: 'Page 02 — The Portrait',
          imageSrc: '/profile_photo.jpeg',
          captionName: 'Aryan Thakur',
          captionRole: 'Computer Science Undergraduate',
        },
      },
      {
        left: {
          type: 'intro',
          chapter: 'Page 03 — A Brief Introduction',
          heading: 'In My Own Words',
          highlight: 'scalable software solutions',
          body: 'I am a Computer Science undergraduate at Manipal University Jaipur and an aspiring software developer. I enjoy breaking down complex problems into clean, practical code—with a focus on full-stack development, responsive interfaces, and scalable software solutions. Driven by curiosity, I am always learning emerging technologies and turning ideas into working applications.',
        },
        right: {
          type: 'academic',
          chapter: 'Page 04 — The Foundation',
          institution: 'Army Public School',
          degree: 'Secondary & Senior Secondary Education',
          stream: 'Science Stream — Physics, Chemistry & Mathematics (PCM)',
          period: 'June 2022 – May 2024',
        },
      },
      {
        left: {
          type: 'university',
          chapter: 'Page 05 — The University Chapter',
          institution: 'Manipal University Jaipur',
          degree: 'Bachelor of Technology — Computer Science & Engineering',
          period: 'July 2025 – Present',
          location: 'Jaipur, Rajasthan',
          body: 'Transitioning into formal Computer Science & Engineering—building a rigorous foundation in software architecture, algorithms, and full-stack systems.',
        },
        right: {
          type: 'principles',
          chapter: 'Page 06 — Engineering Principles',
          heading: 'How I Build Software',
          principles: [
            {
              title: 'Clarity Over Complexity',
              detail: 'Modular codebases and clean abstractions that remain easy to reason about and maintain.',
            },
            {
              title: 'Security & Reliability First',
              detail: 'Thoughtful authentication, input validation, and predictable error handling from the ground up.',
            },
            {
              title: 'Responsive & Smooth Execution',
              detail: 'Interfaces engineered to stay fluid and accessible across desktop and mobile devices.',
            },
          ],
        },
      },
      {
        left: {
          type: 'systems',
          chapter: 'Page 07 — From Ideas to Systems',
          heading: 'How Pieces Connect',
          body: 'Complete applications emerge when interfaces, APIs, security, and data layers work as one cohesive system.',
          systemNodes: [
            'Responsive Web Applications',
            'Full-Stack Solutions',
            'Real-Time Communication',
            'Authentication & Security',
            'Database-Backed Apps',
            'Interactive Visualisations',
          ],
        },
        right: {
          type: 'milestones',
          chapter: 'Page 08 — Milestones & Recognition',
          heading: 'Chronological Timeline',
          awards: [
            { title: 'HackForge', status: 'Finalist', date: 'August 2025' },
            { title: 'Hacks 10.0', status: 'Finalist', date: 'September 2025' },
            { title: 'Synergy', status: 'Pre-Finalist', date: 'July 2026' },
          ],
        },
      },
      {
        left: {
          type: 'pursuit',
          chapter: 'Page 09 — The Pursuit',
          heading: 'Forward Direction',
          highlight: 'practical implementation',
          body: 'My focus remains anchored in continuous learning and disciplined problem solving—exploring emerging technologies, sharpening architectural judgement, and building scalable software through practical implementation.',
          pillars: [
            'Continuous Learning',
            'Problem Solving',
            'Scalable Software',
            'Practical Craft',
          ],
        },
        right: {
          type: 'closing',
          chapter: 'Page 10 — The Next Chapter',
          heading: 'The story is still being written.',
          body: 'Learning, experimenting, and building remain ongoing. Thank you for turning these pages—the rest of the Royal Archive awaits your exploration.',
        },
      },
    ],
  },
  {
    id: 'project-1',
    destination: 'projects',
    title: 'Whiteboard',
    subtitle: 'Projects Book · Folio I',
    color: '#1E3A2F',
    spineLabel: 'WHITEBOARD',
    position: [9.96, 2.52, -2.3],
    rotation: [0, -Math.PI / 2, 0],
    dimensions: [0.08, 0.58, 0.34],
    spreads: [
      {
        left: {
          type: 'whiteboardIntro',
          chapter: 'Project 01 · Whiteboard / Introduction',
          heading: 'Real-Time Anonymous Chat Platform',
          title: 'WHITEBOARD',
          body: 'Invite-based temporary conversations without registration or persistent message storage.',
          problem: 'Private, low-friction conversation should not require an account or leave a permanent trail.',
        },
        right: {
          type: 'whiteboardNetwork',
          chapter: 'Project 01 · Transmission Study',
          heading: 'Rooms are temporary circuits.',
          body: 'The supplied project record describes invite-based rooms, real-time messaging, lifecycle management, and connection-state handling.',
        },
      },
      {
        left: {
          type: 'whiteboardEngineering',
          chapter: 'Project 01 · Engineering Notes',
          heading: 'Relay, validate, protect.',
          body: 'The communication path joins a responsive React 19 and Vite client to a Node.js / Express.js service and Socket.IO transport.',
          tech: ['React 19', 'Vite', 'Node.js', 'Express.js', 'Socket.IO'],
          features: ['Real-time messaging', 'Room lifecycle management', 'Responsive interface', 'Connection-state handling'],
        },
        right: {
          type: 'whiteboardSecurity',
          chapter: 'Project 01 · Security Register',
          heading: 'The message is protected in transit.',
          body: 'Client-side AES-GCM encryption is paired with Cloudflare Turnstile, input validation, and rate limiting.',
        },
      },
      {
        left: {
          type: 'whiteboardDetails',
          chapter: 'Project 01 · Details',
          heading: 'A small system with strict edges.',
          features: ['Invite-based temporary conversations', 'No registration', 'No persistent message storage', 'AES-GCM client encryption', 'Turnstile + input validation', 'Rate limiting'],
          contribution: 'The supplied project record does not specify an individual contribution breakdown.',
        },
        right: {
          type: 'whiteboardStack',
          chapter: 'Project 01 · Technology Ledger',
          heading: 'The implementation ledger.',
          body: 'The verified technology record for the communication system.',
          tech: ['React 19', 'Vite', 'Node.js', 'Express.js', 'Socket.IO'],
        },
      },
    ],
  },
  {
    id: 'project-2',
    destination: 'projects',
    title: 'Operation Blackout',
    subtitle: 'Projects Book · Folio II',
    color: '#3A2024',
    spineLabel: 'BLACKOUT',
    position: [9.96, 2.52, -1.7],
    rotation: [0, -Math.PI / 2, 0],
    dimensions: [0.075, 0.54, 0.34],
    spreads: [
      {
        left: {
          type: 'blackoutIntro',
          chapter: 'Project 02 · Operation Blackout',
          heading: 'Cybersecurity Escape Room Platform',
          title: 'OPERATION BLACKOUT',
          body: 'A staged challenge environment where teams progress through cybersecurity scenarios by validating flags.',
          problem: 'Security learning needs structure: a shared event state, meaningful progression, and controlled competition.',
        },
        right: {
          type: 'blackoutProgression',
          chapter: 'Project 02 · Challenge Map',
          heading: 'Clearance is earned in stages.',
          body: 'Teams move through multi-stage challenges by submitting flags that validate the next step.',
        },
      },
      {
        left: {
          type: 'blackoutAuth',
          chapter: 'Project 02 · Access Architecture',
          heading: 'Identity gates the room.',
          body: 'Argon2 authentication, role-based permissions, and CSRF protection form the protected access layer.',
          tech: ['Argon2 authentication', 'Role-based permissions', 'CSRF protection'],
        },
        right: {
          type: 'blackoutDossier',
          chapter: 'Project 02 · Administrative Record',
          heading: 'The event has an operator.',
          body: 'Administrative event controls and leaderboard management keep the challenge legible and governable.',
          notes: ['Event controls', 'Leaderboard management', 'Flag-based validation', 'Team progression'],
        },
      },
      {
        left: {
          type: 'blackoutDetails',
          chapter: 'Project 02 · Details',
          heading: 'Challenge, control, consequence.',
          features: ['Multi-stage cybersecurity challenges', 'Team progression', 'Flag-based validation', 'Administrative event controls', 'Leaderboard management'],
          contribution: 'The supplied project record does not specify an individual contribution breakdown.',
        },
        right: {
          type: 'blackoutClosing',
          chapter: 'Project 02 · Closing Note',
          heading: 'CLASSIFICATION: ARCHIVED',
          body: 'A security exercise documented as an operational sequence: authenticate, challenge, validate, advance.',
        },
      },
    ],
  },
  {
    id: 'project-3',
    destination: 'projects',
    title: 'Lunar Correspondence',
    subtitle: 'Projects Book · Folio III',
    color: '#2E344A',
    spineLabel: 'LUNAR',
    position: [9.96, 1.62, -2.3],
    rotation: [0, -Math.PI / 2, 0],
    dimensions: [0.08, 0.56, 0.34],
    spreads: [
      {
        left: {
          type: 'lunarIntro',
          chapter: 'Project 03 · Lunar Multi-Sensor Correspondence Engine',
          heading: 'Cross-Modality Spatial Alignment & Deep Feature Correspondence',
          title: 'LUNAR MULTI-SENSOR',
          body: 'A correspondence engine for comparing lunar observations across sensors and coordinates.',
          problem: 'Related observations arrive as different modalities; meaningful comparison needs a shared spatial reference.',
        },
        right: {
          type: 'lunarObservations',
          chapter: 'Project 03 · Observation Plate',
          heading: 'Three instruments, one coordinate.',
          body: 'Chandrayaan-2 OHRC, TMC-2, and IIRS imagery become comparable through coordinate-based retrieval.',
        },
      },
      {
        left: {
          type: 'lunarAlignment',
          chapter: 'Project 03 · Alignment Notes',
          heading: 'Align before you compare.',
          body: 'The workflow supports multi-observation comparison and spatial topology radar visualisation.',
        },
        right: {
          type: 'lunarTelemetry',
          chapter: 'Project 03 · Measurement Log',
          heading: 'Distance makes correspondence testable.',
          body: 'Pairwise distance verification and deep learning telemetry expose the evidence behind a correspondence.',
          tech: ['Coordinate-based retrieval', 'Multi-observation comparison', 'Pairwise distance verification', 'Deep learning telemetry'],
        },
      },
      {
        left: {
          type: 'lunarDetails',
          chapter: 'Project 03 · Details',
          heading: 'A research instrument for related views.',
          features: ['Chandrayaan-2 OHRC imagery', 'TMC-2 imagery', 'IIRS imagery', 'Spatial topology radar', 'Deep feature correspondence'],
          contribution: 'The supplied project record does not specify an individual contribution breakdown.',
        },
        right: {
          type: 'lunarClosing',
          chapter: 'Project 03 · Closing Note',
          heading: 'OBSERVATION LOG: COMPLETE',
          body: 'Retrieve, align, compare, verify — the correspondence engine keeps each step visible.',
        },
      },
    ],
  },
  {
    id: 'project-4',
    destination: 'projects',
    title: 'Cyclone-OS',
    subtitle: 'Projects Book · Folio IV',
    color: '#26384A',
    spineLabel: 'CYCLONE-OS',
    position: [9.96, 1.62, -1.7],
    rotation: [0, -Math.PI / 2, 0],
    dimensions: [0.08, 0.58, 0.34],
    spreads: [
      {
        left: {
          type: 'cycloneIntro',
          chapter: 'Project 04 · Cyclone-OS',
          heading: 'Multimodal Cyclone Intelligence & RRAS Dispatch System',
          title: 'CYCLONE-OS',
          body: 'An intelligence and dispatch system joining hazard assessment with resource allocation and emergency response.',
          problem: 'Cyclone response depends on reading changing conditions and coordinating action from the same operational picture.',
        },
        right: {
          type: 'cycloneTrack',
          chapter: 'Project 04 · Storm Track',
          heading: 'Read the system as it moves.',
          body: 'Cyclone tracking and alert monitoring connect changing meteorological conditions to a live operational picture.',
        },
      },
      {
        left: {
          type: 'cycloneDispatch',
          chapter: 'Project 04 · Response Atlas',
          heading: 'Information becomes allocation.',
          body: 'Hazard assessment feeds resource allocation and emergency response through interactive geospatial visualisations.',
        },
        right: {
          type: 'cycloneStack',
          chapter: 'Project 04 · System Ledger',
          heading: 'A map-led operational stack.',
          body: 'The stated implementation combines React, FastAPI, Python, MapLibre GL JS, and Zustand.',
          tech: ['React', 'FastAPI', 'Python', 'MapLibre GL JS', 'Zustand'],
        },
      },
      {
        left: {
          type: 'cycloneDetails',
          chapter: 'Project 04 · Details',
          heading: 'Assess, allocate, respond.',
          features: ['Meteorological data', 'Hazard assessment', 'Resource allocation', 'Emergency response', 'Cyclone tracking', 'Alert monitoring'],
          contribution: 'The supplied project record does not specify an individual contribution breakdown.',
        },
        right: {
          type: 'cycloneClosing',
          chapter: 'Project 04 · Closing Note',
          heading: 'ATLAS STATUS: OPERATIONAL',
          body: 'A field-facing view of a moving hazard, its consequences, and the resources positioned to respond.',
        },
      },
    ],
  },
  {
    id: 'skills-volume',
    destination: 'skills',
    title: 'Compendium of Craft',
    subtitle: 'Technologies & Expertise',
    color: '#7A4627',
    position: [0, 1.62, -13.16],
    rotation: [0, 0, 0],
    dimensions: [0.09, 0.58, 0.36],
    spreads: [
      {
        left: {
          type: 'skillsEditorial',
          visual: 'interface',
          chapter: 'Chapter I',
          heading: 'Core Interface',
          highlight: 'accessible foundations',
          body: 'Foundational web technologies for building semantic, responsive, and accessible foundations.',
        },
        right: {
          type: 'skillsInventory',
          chapter: 'Skills I of V',
          heading: 'Core Interface',
          skillGroups: [
            {
              category: 'Core Interface',
              items: ['JavaScript (ES6+)', 'React', 'Tailwind CSS', 'HTML5'],
            },
          ],
        },
      },
      {
        left: {
          type: 'skillsEditorial',
          visual: 'backend',
          chapter: 'Chapter II',
          heading: 'Backend & Data',
          highlight: 'persistent services',
          body: 'Server architecture, relational data modeling, and persistent services.',
        },
        right: {
          type: 'skillsInventory',
          chapter: 'Skills II of V',
          heading: 'Backend & Data',
          skillGroups: [
            {
              category: 'Backend & Data',
              items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase'],
            },
          ],
        },
      },
      {
        left: {
          type: 'skillsEditorial',
          visual: 'programming',
          chapter: 'Chapter III',
          heading: 'The Languages of Logic',
          body: 'A small set of languages for learning how memory, structure, data, and mobile interfaces become working programs.',
        },
        right: {
          type: 'skillsInventory',
          chapter: 'Skills III of V',
          heading: 'Programming Languages',
          skillGroups: [
            {
              category: 'Programming Languages',
              items: ['C', 'Java', 'Python', 'Flutter'],
            },
          ],
        },
      },
      {
        left: {
          type: 'skillsEditorial',
          visual: 'motion',
          chapter: 'Chapter IV',
          heading: '3D & Motion',
          highlight: 'spatial choreography',
          body: 'Real-time 3D rendering and deterministic spatial choreography.',
        },
        right: {
          type: 'skillsInventory',
          chapter: 'Skills IV of V',
          heading: '3D & Motion',
          skillGroups: [
            {
              category: '3D & Motion',
              items: ['Three.js', 'React Three Fiber', 'GSAP', 'Motion'],
            },
          ],
        },
      },
      {
        left: {
          type: 'skillsEditorial',
          visual: 'tooling',
          chapter: 'Chapter V',
          heading: 'Tooling & Quality',
          highlight: 'production reliability',
          body: 'Build pipelines, profiling, and cross-device production reliability.',
        },
        right: {
          type: 'skillsInventory',
          chapter: 'Skills V of V',
          heading: 'Tooling & Quality',
          skillGroups: [
            {
              category: 'Tooling & Quality',
              items: ['Vite', 'Git', 'Socket.IO', 'Vercel'],
            },
          ],
        },
      },
    ],
  },
  {
    id: 'contact-volume',
    destination: 'contact',
    title: 'The Correspondence Journal',
    subtitle: 'An Invitation to Write',
    color: '#5A2025',
    position: [8.0, 0.85, 8.05],
    rotation: [-Math.PI / 2, 0, 0],
    dimensions: [0.05, 0.42, 0.3],
    spreads: [
      {
        left: {
          type: 'contactInvitation',
          chapter: 'Page 01 / An Invitation',
          heading: 'Every great idea begins with a conversation.',
          body: 'The finest work often starts with a thoughtful note. If you have a question, an idea, or a problem worth exploring, this little journal is open.',
        },
        right: {
          type: 'contactWrite',
          chapter: 'Page 02 / Write to Me',
          heading: 'A letter, please.',
          email: 'aryanthakur2307@gmail.com',
        },
      },
      {
        left: {
          type: 'contactNetwork',
          chapter: 'Page 03 / Across the Network',
          heading: 'Correspondence elsewhere.',
          links: [
            { label: 'GitHub', href: 'https://github.com/aryancodedev' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aryanthakur2307/' },
          ],
        },
        right: {
          type: 'contactCollaborate',
          chapter: 'Page 04 / Let\'s Collaborate',
          heading: 'Bring a good question.',
          body: 'Conversations about full-stack development, responsive interfaces, real-time systems, security-minded engineering, and turning ambitious ideas into working software are always welcome.',
          interests: ['Full-stack products', 'Responsive interfaces', 'Real-time systems', 'Security-minded engineering'],
        },
      },
      {
        left: {
          type: 'contactClosing',
          chapter: 'Page 05 / Until We Meet Again',
          heading: 'Until the next conversation.',
          body: 'Keep exploring the Archive. There are more ideas waiting between its shelves.',
        },
        right: {
          type: 'contactColophon',
          chapter: 'A quiet postscript',
          heading: 'With good intentions.',
          body: 'Thank you for taking the time to read this far.',
        },
      },
    ],
  },
];

export const LOUNGE_TRACKS = [
  { id: 'nocturne-1', title: 'Erik Satie — Gymnopédie No. 1', duration: '3:42', src: '/audio/Erik Satie - Gymnopédie No.1.mp3' },
  { id: 'rain-study', title: 'Ludovico Einaudi — Nuvole Bianche', duration: '4:18', src: '/audio/Ludovico Einaudi - Nuvole Bianche.mp3' },
  { id: 'hearth-ambient', title: "Yann Tiersen — Comptine d'un autre été", duration: '5:05', src: "/audio/Yann Tiersen - Comptine d'un autre été (Amélie).mp3" },
];
