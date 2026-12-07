/* ============================================================================
   PORTFOLIO CONTENT DATA (js/content.js)
   ----------------------------------------------------------------------------
   Edit this single file to update text, 3D artworks, game projects, FAQ items,
   and contact links across the entire website.

   Where to place your own files:
   - Hero / Profile images : assets/images/
   - Static 3D artwork     : assets/art/
   - Interactive 3D models : assets/models/ (.glb)
   - Game cover images     : assets/games/
   ============================================================================ */

window.PORTFOLIO = {
  owner: {
    name: "Amirul Mukminin Muhammad Nur Hartono",
    shortName: "Amirul",
    initials: "AM",
    location: "Surabaya, Indonesia",
    background: "Game Technology Student",
    primaryRole: "3D Artist",
    roleTitle: "3D Artist & UI/UX Designer",
    footerTagline: "3D Artist | Game Technology Student",
    primarySoftware: "Blender"
  },

  hero: {
    eyebrow: "GAME TECHNOLOGY STUDENT",
    heading: "Hi, I'm Amirul.",
    title: "3D Artist & UI/UX Designer",
    description:
      "I'm a Game Technology student interested in creating 3D assets for games. I also have experience in UI/UX Design and collaborative game development.",
    primaryCta: {
      label: "Explore My 3D Art",
      href: "#artwork"
    },
    secondaryCta: {
      label: "View Game Projects",
      href: "#projects"
    }
  },

  focusStrip: {
    label: "Creative Focus & Primary Tool",
    items: [
      { id: "art", label: "3D Art", sublabel: "Primary Focus" },
      { id: "uiux", label: "UI/UX Design", sublabel: "Additional Experience" },
      { id: "gamedev", label: "Game Development", sublabel: "Collaborative Work" },
      { id: "blender", label: "Blender", sublabel: "3D Software" }
    ]
  },

  /* --------------------------------------------------------------------------
     FEATURED 3D ARTWORK (4 Slots in Alternating Bento Grid)
     - Slot 1 (Wide Highlight)  : Interactive 3D Model (.glb) — Dungeon
     - Slot 2 (Standard)        : Interactive 3D Model (.glb) — Chef Owl
     - Slot 3 (Standard)        : Interactive 3D Model (.glb) — Sword
     - Slot 4 (Wide Highlight)  : Static 3D Render (image)    — Alter Room

     Supported types:
       - "model" : interactive .glb model (use `model` field, optional `poster`, `cameraOrbit`)
       - "image" : static render image (use `image` field)
     -------------------------------------------------------------------------- */
  artworks: [
    {
      slug: "dungeon",
      type: "model",
      featured: true,
      title: "Dungeon Environment",
      category: "Interactive 3D · Environment",
      description:
        "Interactive 3D dungeon environment model made in Blender. Drag to rotate and scroll or pinch to inspect the layout.",
      model: "assets/models/dungeon.glb",
      poster: "",
      cameraOrbit: "35deg 65deg auto",
      alt: "Interactive 3D dungeon environment model",
      tools: ["Blender"],
      year: "",
      project: "3D Environment Study",
      isPlaceholder: false
    },
    {
      slug: "chef-owl",
      type: "model",
      featured: false,
      title: "Chef Owl",
      category: "Interactive 3D · Character",
      description:
        "Interactive 3D Chef Owl character model created in Blender. Rotate and zoom manually to view all angles.",
      model: "assets/models/chef-owl.glb?v=2",
      poster: "",
      cameraOrbit: "20deg 75deg 132%",
      alt: "Interactive 3D Chef Owl character model",
      tools: ["Blender"],
      year: "",
      project: "3D Character Asset",
      isPlaceholder: false
    },
    {
      slug: "legend-sword",
      type: "model",
      featured: false,
      title: "Legend Sword",
      category: "Interactive 3D · Prop",
      description:
        "Interactive 3D Legend Sword prop modeled in Blender. Drag to orbit around the blade and handle details.",
      model: "assets/models/legend-sword.glb",
      poster: "",
      cameraOrbit: "30deg 74deg 138%",
      alt: "Interactive 3D Legend Sword weapon prop model",
      tools: ["Blender"],
      year: "",
      project: "3D Prop Asset",
      isPlaceholder: false
    },
    {
      slug: "alter-room",
      type: "image",
      featured: true,
      title: "Alter Room",
      category: "Static Render · Environment",
      description:
        "Atmospheric 3D environment render featuring overhead ringed light, torch-lit walkways, and a glowing central altar.",
      image: "assets/art/alter-room.png",
      alt: "Atmospheric 3D render of an altar room with volumetric overhead ringed lighting, torches along dark walkways, and a glowing green center",
      tools: ["Blender"],
      year: "",
      project: "3D Lighting & Environment Render",
      isPlaceholder: false
    },
    {
      slug: "magic-sword",
      type: "model",
      featured: false,
      title: "Magic Sword",
      category: "Interactive 3D · Prop",
      description:
        "Interactive 3D stylized magic sword prop modeled in Blender. Drag to rotate and zoom in to inspect the details.",
      model: "assets/models/magic-sword.glb?v=6",
      poster: "",
      cameraOrbit: "30deg 74deg 135%",
      alt: "Interactive 3D Magic Sword prop model",
      tools: ["Blender"],
      year: "",
      project: "3D Prop Asset",
      isPlaceholder: false
    },
    {
      slug: "cute-ice-cream",
      type: "model",
      featured: false,
      title: "Cute Ice Cream",
      category: "Interactive 3D · Stylized Prop",
      description:
        "Interactive 3D stylized cute ice cream model created in Blender. Rotate and zoom manually to view every angle.",
      model: "assets/models/cute-ice-cream.glb?v=2",
      poster: "",
      cameraOrbit: "25deg 75deg 150%",
      alt: "Interactive 3D Cute Ice Cream stylized model",
      tools: ["Blender"],
      year: "",
      project: "3D Stylized Asset",
      isPlaceholder: false
    },
    {
      slug: "broken-house-rocco",
      type: "model",
      featured: false,
      title: "Broken House (Rocco)",
      category: "Interactive 3D · Environment",
      description:
        "3D broken house environment asset created in Blender for the Rocco and The Haunted Forest game project.",
      model: "assets/models/broken-house-rocco.glb?v=2",
      poster: "",
      cameraOrbit: "35deg 70deg 128%",
      alt: "Interactive 3D Broken House environment asset from Rocco and The Haunted Forest",
      tools: ["Blender"],
      year: "",
      project: "Rocco and The Haunted Forest",
      isPlaceholder: false
    },
    {
      slug: "trashcan-trashbin",
      type: "model",
      featured: false,
      title: "Trashcan & Trashbin",
      category: "Interactive 3D · Environment Prop",
      description:
        "Interactive 3D trashcan and trashbin prop set modeled in Blender for game environments.",
      model: "assets/models/trashcan-trashbin.glb?v=3",
      poster: "",
      cameraOrbit: "30deg 72deg 130%",
      alt: "Interactive 3D Trashcan and Trashbin prop models",
      tools: ["Blender"],
      year: "",
      project: "3D Environment Props",
      isPlaceholder: false
    },
    {
      slug: "pines-tree",
      type: "model",
      featured: false,
      title: "Pines Tree",
      category: "Interactive 3D · Environment",
      description:
        "Interactive 3D pine tree environment asset modeled in Blender for stylized outdoor game scenes.",
      model: "assets/models/pines-tree.glb",
      poster: "",
      cameraOrbit: "25deg 74deg 148%",
      alt: "Interactive 3D Pines Tree environment asset model",
      tools: ["Blender"],
      year: "",
      project: "3D Environment Asset",
      isPlaceholder: false
    }
  ],

  contributions: [
    {
      id: "3d-artist",
      title: "3D Artist",
      description:
        "Focused on creating 3D assets, including environment-related assets for games.",
      accent: "blue",
      tag: "Primary Focus"
    },
    {
      id: "ui-ux-designer",
      title: "UI/UX Designer",
      description:
        "Experienced in designing interfaces and user experiences for game projects.",
      accent: "green",
      tag: "Additional Skill"
    },
    {
      id: "game-designer",
      title: "Game Designer",
      description:
        "Have participated in designing gameplay concepts and game experiences.",
      accent: "yellow",
      tag: "Course Experience"
    },
    {
      id: "project-manager",
      title: "Project Manager",
      description:
        "Have experience coordinating and managing a collaborative game project until completion.",
      accent: "deep",
      tag: "Team Coordination"
    }
  ],

  /* --------------------------------------------------------------------------
     GAME PROJECTS
     Each project opens an in-page detail modal.
     An external itch.io button is displayed ONLY when `itchUrl` is filled in.
     -------------------------------------------------------------------------- */
  games: [
    {
      slug: "educational-waste-game",
      title: "Dump Near Me",
      course: "Workshop Produksi Game 2",
      roles: ["Game Designer", "UI/UX Artist"],
      shortDescription:
        "An educational game project about waste developed for Workshop Produksi Game 2.",
      overview:
        "An educational game about waste created as a collaborative project for the Workshop Produksi Game 2 course.",
      responsibilities: [
        "Participated in designing core gameplay concepts and player flow as a Game Designer.",
        "Designed interface layouts and visual elements as a UI/UX Artist."
      ],
      cover: "assets/games/dump-near-me-cover.png",
      coverAlt: "Cover artwork for Dump Near Me",
      isPlaceholderCover: false,
      itchUrl: "https://klmkt.itch.io/dump-near-me",
      embedUrl: ""
    },
    {
      slug: "single-player-top-down-shooter",
      title: "Projectile",
      course: "Workshop Produksi Game 2",
      roles: ["Game Designer", "UI/UX Artist"],
      shortDescription:
        "A single-player top-down shooter game developed during Workshop Produksi Game 2.",
      overview:
        "A single-player top-down shooter game created for the Workshop Produksi Game 2 course.",
      responsibilities: [
        "Helped shape gameplay concepts and player experience as a Game Designer.",
        "Created game interface designs and UI/UX visual assets as a UI/UX Artist."
      ],
      cover: "assets/games/projectile-cover.png",
      coverAlt: "Cover artwork for Projectile",
      coverFit: "contain",
      coverBg: "#050505",
      isPlaceholderCover: false,
      itchUrl: "https://klmkt.itch.io/projectile",
      embedUrl: ""
    },
    {
      slug: "2-5d-tower-defense",
      title: "Rocco and The Haunted Forest",
      course: "Workshop Produksi Game 3–4",
      roles: ["3D Artist", "Project Manager"],
      shortDescription:
        "A 2.5D tower defense game where I started as a 3D Artist making environment assets, then managed the project until completion.",
      overview:
        "A 2.5D tower defense game developed across Workshop Produksi Game 3–4. I initially joined as a 3D Artist creating several environment assets before stepping into the Project Manager role around the middle of production. Project Management became my largest contribution on this project.",
      responsibilities: [
        "Created several 3D environment assets during the earlier stage of production.",
        "Took over as Project Manager around the middle of development.",
        "Coordinated tasks, communication, and schedules until the game was completed (largest contribution)."
      ],
      cover: "assets/games/rocco-cover.jpg",
      coverAlt: "Cover artwork for Rocco and The Haunted Forest",
      isPlaceholderCover: false,
      itchUrl: "https://jeanmeme.itch.io/rocco-and-the-haunted-forest",
      embedUrl: ""
    },
    {
      slug: "gameseed-2026-project",
      title: "FIH - Fish In Hook",
      course: "Gameseed 2026",
      roles: ["UI/UX Designer"],
      shortDescription:
        "A collaborative Gameseed 2026 game project where I contributed as a UI/UX Designer.",
      overview:
        "A collaborative game project created for Gameseed 2026. I participated as a UI/UX Designer, designing interface layouts and supporting the player experience.",
      responsibilities: [
        "Designed the user interface and user experience for the Gameseed 2026 game project."
      ],
      cover: "assets/games/fih-cover.png",
      coverAlt: "Cover artwork for FIH - Fish In Hook",
      coverFit: "contain",
      coverBg: "#161616",
      isPlaceholderCover: false,
      itchUrl: "https://chrysveil.itch.io/fih",
      embedUrl: ""
    }
  ],

  faq: [
    {
      question: "What is my main area of interest?",
      answer:
        "My main area of interest is 3D Art for games, particularly creating 3D props and environment-related assets. Alongside 3D Art, I also have experience in UI/UX Design and collaborative game development."
    },
    {
      question: "What software do I use?",
      answer:
        "My confirmed primary 3D software is Blender, which I use to model and prepare 3D assets for games."
    },
    {
      question: "What roles have I experienced in game development?",
      answer:
        "Through university workshops and collaborative projects, I have worked as a 3D Artist, UI/UX Designer, Game Designer, and Project Manager."
    },
    {
      question: "What kind of projects are displayed in this portfolio?",
      answer:
        "This portfolio presents a selection of 3D artwork (both static images and interactive GLB models) along with four collaborative game projects from Workshop Produksi Game 2, Workshop Produksi Game 3–4, and Gameseed 2026."
    }
  ],

  cta: {
    heading: "Let's Connect!",
    description:
      "I'm always interested in learning, collaborating, and exploring new opportunities in the game industry.",
    buttonLabel: "Contact Me",
    buttonHref: "#contact-cards"
  },

  profile: {
    intro: [
      "I'm Amirul Mukminin Muhammad Nur Hartono, a Game Technology student based in Surabaya, Indonesia.",
      "My primary career goal is to develop myself as a 3D Artist in the game industry. I am still learning and steadily building my craft in creating 3D assets, including environment-related assets for games using Blender.",
      "Through university game production workshops and collaborative projects, I have also gained hands-on experience as a UI/UX Designer, Game Designer, and Project Manager."
    ],
    facts: [
      { label: "Location", value: "Surabaya, Indonesia" },
      { label: "Background", value: "Game Technology Student" },
      { label: "Primary Goal", value: "3D Artist (Game Industry)" },
      { label: "Confirmed Software", value: "Blender" },
      { label: "Additional Experience", value: "UI/UX Design, Game Design, Project Management" }
    ]
  },

  /* --------------------------------------------------------------------------
     CONTACT LINKS
     Leave `value` and `href` empty ("") to show a clean placeholder state.
     Never add fabricated links.
     -------------------------------------------------------------------------- */
  contact: {
    email: {
      label: "Email",
      value: "amirulsch1179@gmail.com",
      href: "mailto:amirulsch1179@gmail.com",
      placeholder: "Email placeholder — add your email in js/content.js"
    },
    whatsapp: {
      label: "WhatsApp",
      value: "+62 856 5522 0122",
      href: "https://wa.me/6285655220122",
      placeholder: "WhatsApp placeholder — add your WhatsApp number in js/content.js"
    },
    itch: {
      label: "itch.io",
      value: "Amrhea.itch.io",
      href: "https://amrhea.itch.io/",
      placeholder: "itch.io placeholder — add your itch.io URL in js/content.js"
    }
  }
};
