// config.js (Students edit only this file)
window.SITE_CONFIG = {
  pageTitle: "Oshawa GO Railway Simulation | Student Showcase",
  homeUrl: "https://roadwayvr.com",

  hero: {
    // Group project: no personal photo or email (leave empty to hide them)
    profileImage: "",

    // course code tag shown above the course project pill
    courseTag: "SMRTTECH 4SC3",

    // tagline text (big pill)
    tagline: "Course Project: Smart Cities and Communities",

    studentName: "Group 1",
    program: "",
    university: "McMaster University, Hamilton, Ontario, Canada",
    email: ""
  },

  disclaimer: {
    short:
      "Academic project for a university course. Educational purposes only. Not an official GO Transit, VIA Rail, or city design, analysis, or endorsement.",
    long:
      "This website presents a student academic project created for coursework. The station concept, 3D assets, train movement, and 360-degree video are illustrative visualizations provided for educational purposes only. They do not represent official work, endorsement, or consultation for GO Transit, VIA Rail, any city, or any agency.",
    videoOverlaySuggestion:
      "Academic Project · Educational Use Only · Not Official Transit Agency Work"
  },

  theme: {
    heroBg: "#111111",
    heroText: "#ffffff",
    pageBg: "#f8fafc",
    accent: "#7c3aed"
  },

  dividers: {
    dividerBg: "#f9f9f9",
    dividerText: "#ffffff"
  },

  footer: {
    footerBg: "#111111",
    footerText: "#ffffff",
    footerBorder: "#222222",

    homeLinkText: "RoadwayVR",

    templateCredit:
      "This academic showcase template was developed by RoadwayVR.",

    templateCreditLinkText:
      "Learn more at RoadwayVR.com",

    templateCreditUrl:
      "https://roadwayvr.com"
  },

  intro: {
    projectTitleLabel: "SMRTTECH 4SC3 | Mini Project B",
    projectTitle: "Oshawa GO Railway Simulation: Asset Preparation, Unity Assembly, and 360-Degree Visualization of Oshawa GO Station",
    heroVideo: "assets/video/video.mp4",
    heroVideoPoster: "assets/img/video-poster.jpg",
    heroVideoAlt: "Autoplay preview video of the Oshawa GO railway simulation (academic project)",
    videoCaption:
      "Meshy AI assets → Blender fixes → Unity assembly → train movement → 360° video",

    // Full 360-degree video (button shown under the preview; leave url empty to hide it)
    video360: {
      url: "https://youtu.be/PABkcwD9xiA",
      label: "Watch the full 360° video on YouTube",
      hint: "Click and drag in the YouTube player to look around the platform."
    }
  },

  caseStudy: {
    title: "Introduction",

    backgroundTitle: "Background",
    backgroundBullets: [
      "Railway projects change how a station, its platforms and its surroundings relate to one another.",
      "Architectural plans convey these relationships poorly to people outside the design team.",
      "Oshawa GO Station is served by GO Transit and VIA Rail passenger trains.",
      "Game engines like Unity combine models, materials, lighting and scripted movement in one real-time scene."
    ],

    problemTitle: "Problem Statement",
    problemBullets: [
      "The supplied terrain and rails had no station, surrounding buildings or other scene objects.",
      "Assets need real-world scale, clean transforms and materials that carry over from Blender to Unity.",
      "The scene must show a locomotive and matching coach moving along the supplied track.",
      "A planning audience needs an immersive output it can explore."
    ],

    objectivesTitle: "Project Objectives",
    objectivesBullets: [
      "Prepare 13 contemporary assets (A01–A13) and correct the Stage B1 scale and transform issues.",
      "Assemble the assets on the supplied terrain and rails in Unity.",
      "Move the A01 locomotive with the matching A02 coach along the track.",
      "Check rendering cost and produce a verified 360-degree video for a planning audience."
    ]
  },

  overview: {
    title: "Methodology",
    steps: [
      {
        title: "Step 1: Asset Generation (Meshy AI)",
        text: "Generate 13 textured station and railway assets (A01–A13) from prompts and reference images.",
        image: "assets/img/step1.jpg"
      },
      {
        title: "Step 2: Asset Preparation (Blender)",
        text: "Fix scale, origins and transforms against a 1.77 m human model and export FBX files.",
        image: "assets/img/step2.jpg"
      },
      {
        title: "Step 3: Scene Assembly & Train Movement (Unity)",
        text: "Place 33 asset instances and move the coupled train along the track with MeshPathMover.",
        image: "assets/img/step3.jpg"
      },
      {
        title: "Step 4: 360° Video & Communication (Unity Recorder + YouTube)",
        text: "Record a 4096 × 2048, 30 FPS 360-degree video and publish it on YouTube.",
        image: "assets/img/step4.jpg"
      }
    ]
  },

  implementation: {
    title: "Methodology Steps (Demo Modules)",
    modules: [
      {
        title: "Module 1: Asset Generation (Meshy AI)",
        bullets: [
          { text: "Generate 13 contemporary assets (A01–A13) in Meshy AI from reference images or AI-written text prompts." },
          { text: "Each asset comes with a four-map PBR texture set: base colour, normal, metallic and roughness." },
          { text: "Keep the A01 locomotive at 180,682 triangles, since Blender Decimate at 0.50 and 0.25 broke its green-and-grey livery." }
        ],
        image: "assets/img/image2.jpg"
      },
      {
        title: "Module 2: Asset Preparation and B1 Corrections (Blender)",
        bullets: [
          { text: "Scale each asset to real-world size against a 1.77 m human model and move its origin to the base." },
          { text: "Fix B1 feedback: A01 and A02 scaled from 1.9 m to 19 m long, A03 from 0.87 m to 8.7 m high, and A07 scaled ×10 and grounded." },
          { text: "Export each asset as an FBX with embedded textures, named by asset ID." }
        ],
        image: "assets/img/image3.jpg"
      },
      {
        title: "Module 3: Scene Assembly and Train Movement (Unity)",
        bullets: [
          { text: "Place 33 instances of the 13 assets on the supplied terrain and rails in the Group01_B2 scene." },
          { text: "Parent the A02 coach to the A01 locomotive so one script moves both as a coupled unit." },
          { text: "Run MeshPathMover over a 220 m, five-waypoint path at 30 units/s (about 108 km/h), looping every 7.33 s." }
        ],
        image: "assets/img/image4.jpg"
      },
      {
        title: "Module 4: 360-Degree Video & Communication",
        bullets: [
          { text: "Record 1,050 frames (35.0 s) at 4096 × 2048 and a constant 30 FPS with Unity Recorder's 360 View." },
          { text: "Inject spherical metadata, upload to YouTube as Unlisted and confirm drag-to-look playback." },
          { text: "Limitations + next steps: size assets from published specs, fix the remaining A06, A08 and A09 defects, and add a second 360° view near the track." }
        ],
        image: "assets/img/image5.jpg"
      }
    ]
  },

  results: {
    title: "Results & Potential Improvements",
    subtitle:
      "Asset quality from the final FBX files and the assembled Group01_B2 environment in Unity. Results are for educational purposes only.",

    charts: {
      left: {
        title: "Representative Assets (A02, A03, A09, A13)",
        src: "assets/img/image6.jpg",
        alt: "Four representative assets rendered from the final FBX files: A02 matching coach, A03 station building, A09 bench and A13 no-trespassing sign"
      },
      right: {
        title: "Assembled Group01_B2 Environment in Unity",
        src: "assets/img/image7.jpg",
        alt: "Assembled Unity scene: (a) overhead overview of the station area and (b) human-scale view from the platform camera"
      }
    },

    discussionTitle: "Discussion",
    discussionBullets: [
      "All 13 assets display their textures, and the A02 coach repeats the A01 livery, so the pair reads as one GO-style train.",
      "Blender corrections fixed the main B1 issues: vehicle and building scale, the A01 and A02 origins, the ungrounded A07 and the empty A10 export.",
      "The 33 instances total 6.85 million triangles; trees and shrubs account for 69%, while the train accounts for only 4%.",
      "A01 and A02 move as one coupled unit over 220 m in 7.33 s passes, but the fixed heading can shift the coach's rear up to about 3 m on the last segment.",
      "The 35 s, 4096 × 2048, 30 FPS 360° video shows the platform, station, buildings and fences from one standpoint, but the distant train livery and the A13 sign are hard to read."
    ]
  },

  team: {
    title: "Team & Acknowledgments",
    subtitle:
      "This section clarifies academic context, roles, tools, and sources. Clear attribution improves credibility and shows ethical data handling.",

    members: [
      { name: "Larry Tcherner", role: "Assets A09–A13 (Bench, Waste Bin, Lamp Post, Fence, Sign) + Scene/Script Tasks and Report Sections" },
      { name: "Mahir Abdul Nasar", role: "Assets A05–A08 + Unity Scene Assembly, MeshPathMover Setup and 360° Recording" },
      { name: "Aaron Upadhyay", role: "Assets A01–A04 (Locomotive, Coach, Station, Platform) + Scene/Script Tasks and Report Sections" }
    ],

    acknowledgments: [
      "Course: SMRTTECH 4SC3 Smart Cities and Communities",
      "Institution: McMaster University",
      "Instructor: Ahmad Mohammadi",
      "Tools: Meshy AI, Blender 5.2, Unity 6000.3.13f1, Unity Recorder 5.1.6, Spatial Media Metadata Injector",
      "Starter files: RailwayVR Unity project, terrain, rail model and MeshPathMover script (course materials)",
      "AI assistance: Meshy AI generated asset geometry and textures; Claude (Anthropic) helped extract settings and measurements from project files"
    ],

    repoLabel: "Project Repository",
    repoUrl: "https://github.com/ltcherner"
  }
};
