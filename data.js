/**
 * Akshay's Portfolio — Content Configuration
 * --------------------------------------------------------------------
 * All text, links, motion videos, Illustrator artworks, services,
 * workflow steps, experience, FAQ, testimonials, and resume details
 * live here so updating the site takes just a minute.
 *
 * 1. MOTION VIDEOS:
 *    Drop your .mp4 / .webm files into `assets/videos/` and set:
 *        videoSrc: "assets/videos/your-reel.mp4"
 *    (Optionally add `poster: "assets/videos/your-poster.jpg"`).
 *    While `videoSrc` is null, the portfolio plays the smooth built-in
 *    interactive motion canvas reel matching the item's `reelId`.
 *
 * 2. ILLUSTRATOR WORK:
 *    Export PNG / JPG / SVG artworks into `assets/illustrations/` and
 *    update each item's `image` path, `title`, `description`, and `palette`.
 *
 * 3. SOCIAL LINKS & CONTACT:
 *    Set `url` on each social profile to your live profile URL when ready.
 *    If `url` is null, clicking opens a clean handle preview card with copy.
 */

window.PORTFOLIO_DATA = {
  owner: {
    name: "Akshay",
    fullName: "Akshay",
    role: "Motion Graphic Designer & Vector Illustrator",
    tagline: "Kinetic stories, brand films & editorial vector craft.",
    location: "Bengaluru, India · Working Worldwide",
    availability: "Available for freelance & full-time roles",
    responseTime: "Replies within 24 hours",
    email: "hello@akshayportfolio.com",
    year: 2026
  },

  stats: [
    { value: "4+", label: "Years of Experience" },
    { value: "48+", label: "Motion & Vector Projects" },
    { value: "6", label: "Animated Films in Archive" },
    { value: "9", label: "Illustrator Works" }
  ],

  heroShowreel: {
    id: "showreel-2026",
    reelId: "showreel",
    videoSrc: null, // Replace with "assets/videos/showreel-2026.mp4"
    title: "Motion & Rhythm — 2026 Showreel",
    category: "Showreel",
    filterGroup: "showreel",
    year: "2026",
    client: "Selected Anthology",
    role: "Direction, Animation & Sound Timing",
    durationSec: 78,
    durationLabel: "01:18",
    deliverables: ["2D Animation", "Kinetic Type", "3D Loops", "Art Direction"],
    brief:
      "A curated anthology bringing together pacing, easing curves, typographic restraint, and editorial transitions crafted across commercial and personal explorations.",
    description:
      "A curated showcase highlighting pacing, custom easing curves, typographic restraint, and warm editorial transitions. Swap in Akshay’s final MP4 showreel anytime inside data.js.",
    specs: ["After Effects", "Cinema 4D", "1920 × 1080", "60 fps"]
  },

  motionVideos: [
    {
      id: "motion-01",
      reelId: "kinetic-type",
      videoSrc: null, // e.g. "assets/videos/quiet-rhythm.mp4"
      title: "Quiet Rhythm — Kinetic Type Study",
      category: "Typographic Motion",
      filterGroup: "typography",
      year: "2026",
      client: "Self-Initiated Study",
      role: "Type Direction & Motion",
      durationSec: 38,
      durationLabel: "00:38",
      deliverables: ["Title Card", "Social Loop", "Variable Font Rig"],
      brief:
        "Exploring how optical size shifts, deliberate pauses, and slow breathing cadence can give editorial serif typography emotional warmth without visual clutter.",
      description:
        "An exploration of serif rhythm, optical scale shifts, and gentle masked typography timed to a slow breathing cadence.",
      tags: ["Kinetic Type", "After Effects"],
      specs: ["16:9", "00:38", "After Effects", "60 fps"]
    },
    {
      id: "motion-02",
      reelId: "solis-fluid",
      videoSrc: null, // e.g. "assets/videos/solis-botanical.mp4"
      title: "Solis Botanical — Brand Film",
      category: "2D / Fluid Motion",
      filterGroup: "brand",
      year: "2026",
      client: "Solis Studio (Concept)",
      role: "Art Direction, Illustration & 2D Animation",
      durationSec: 64,
      durationLabel: "01:04",
      deliverables: ["Brand Launch Film", "Web Hero Loop", "Styleframes"],
      brief:
        "Translated flat botanical Illustrator layers into calm, flowing silk ribbons and diffused light waves for an organic wellness brand identity launch.",
      description:
        "Layered organic silk ribbons and diffused sage-and-clay light waves designed for calm wellness and lifestyle storytelling.",
      tags: ["Art Direction", "2D Animation"],
      specs: ["16:9", "01:04", "AE + Illustrator", "Vector Rig"]
    },
    {
      id: "motion-03",
      reelId: "orbital-loop",
      videoSrc: null, // e.g. "assets/videos/orbital-flow.mp4"
      title: "Orbital Flow — Abstract Loop Series",
      category: "3D & Procedural Loop",
      filterGroup: "3d",
      year: "2025",
      client: "Krama Digital (Concept)",
      role: "Look Dev, Lighting & Seamless Looping",
      durationSec: 26,
      durationLabel: "00:26",
      deliverables: ["Seamless 4K Loop", "Web Background Cut", "Key Visuals"],
      brief:
        "Designed a serene harmonic orbital system balancing matte stone textures, hairline ellipse guides, and soft depth sorting for exhibition screens.",
      description:
        "A seamless harmonic loop studying matte stone spheres, fine architectural rings, and soft depth parallax.",
      tags: ["3D Loop", "Cinema 4D"],
      specs: ["16:9", "00:26", "Seamless Loop", "Cinema 4D"]
    },
    {
      id: "motion-04",
      reelId: "monolith-titles",
      videoSrc: null, // e.g. "assets/videos/monolith-titles.mp4"
      title: "Monolith — Architecture Title Sequence",
      category: "Title Design",
      filterGroup: "typography",
      year: "2025",
      client: "Form & Light Symposium",
      role: "Title Sequence Direction & Compositing",
      durationSec: 52,
      durationLabel: "00:52",
      deliverables: ["Opening Titles", "Lower Thirds", "Stage Bumpers"],
      brief:
        "Built a quiet architectural opening sequence where sunlight beams sweep across rising monolith pillars framed with minimal aperture guides and frame counters.",
      description:
        "Architectural light sweeps moving across quiet monolith pillars, framed with hairline grid guides and understated aperture wipes.",
      tags: ["Title Sequence", "Compositing"],
      specs: ["16:9", "00:52", "Direction", "24 fps"]
    },
    {
      id: "motion-05",
      reelId: "morph-emblem",
      videoSrc: null, // e.g. "assets/videos/morph-emblem.mp4"
      title: "Verve Identity — Logo & Shape Morph",
      category: "Logo Motion",
      filterGroup: "brand",
      year: "2026",
      client: "Verve Ceramics (Concept)",
      role: "Vector Prep, Morph Rig & Lottie Export",
      durationSec: 22,
      durationLabel: "00:22",
      deliverables: ["Animated Logo Sting", "Lottie JSON", "Social Outro"],
      brief:
        "Crafted a snappy yet restrained geometric morph chain that transitions smoothly from vessel silhouette to compass arc to minimal wordmark emblem.",
      description:
        "Precision Bezier shape-morphing study transitioning between clean geometric brand icons, crafted for intros, app loaders, and Lottie delivery.",
      tags: ["Logo Reveal", "Shape Morph"],
      specs: ["16:9", "00:22", "AE + Lottie", "Vector Paths"]
    },
    {
      id: "motion-06",
      reelId: "product-reel",
      videoSrc: null, // e.g. "assets/videos/tempo-product.mp4"
      title: "Tempo Audio — Product Storyboard Reel",
      category: "Product & UI Motion",
      filterGroup: "3d",
      year: "2026",
      client: "Tempo Labs (Concept)",
      role: "Motion System, UI Choreography & Editing",
      durationSec: 44,
      durationLabel: "00:44",
      deliverables: ["Product Teaser", "UI Micro-Interactions", "Aspect Cutdowns"],
      brief:
        "Choreographed clean modular cards, floating acoustic waveforms, and tactile easing curves to explain a calm productivity product in under 45 seconds.",
      description:
        "Tactile UI card transitions paired with calm soundwave meters and crisp editorial pacing built for modern product launches.",
      tags: ["Product Motion", "UI Animation"],
      specs: ["16:9", "00:44", "After Effects", "60 fps"]
    }
  ],

  illustrations: [
    {
      id: "art-01",
      title: "Morning Courtyard",
      category: "Editorial Illustration",
      filterGroup: "architectural",
      year: "2026",
      ratio: "portrait",
      client: "Personal Series",
      tools: "Adobe Illustrator · Grain Brush",
      image: "assets/illustrations/morning-courtyard.jpg",
      description:
        "A sunlit architectural study balancing soft limestone arches, elongated shadows, and a solitary olive tree in crisp vector geometry.",
      tags: ["Adobe Illustrator", "Architecture"],
      palette: ["#F6F4EF", "#6E7F72", "#B57A63", "#E3D9C9", "#343531"],
      specs: ["Vector · AI", "3:4 Print", "Editorial Study"]
    },
    {
      id: "art-02",
      title: "Botanical Equilibrium",
      category: "Vector Poster",
      filterGroup: "botanical",
      year: "2026",
      ratio: "portrait",
      client: "Gallery Edition 02",
      tools: "Adobe Illustrator · Pen Tool",
      image: "assets/illustrations/botanical-equilibrium.jpg",
      description:
        "Minimalist dried eucalyptus stems poised against soft geometric halos, exploring stillness, negative space, and tactile grain.",
      tags: ["Adobe Illustrator", "Botanical"],
      palette: ["#F6F4EF", "#9BA99C", "#6E7F72", "#E8E2D5", "#B57A63"],
      specs: ["Vector · AI", "3:4 Print", "Poster Series"]
    },
    {
      id: "art-03",
      title: "Monstera & Light",
      category: "Print Artwork",
      filterGroup: "botanical",
      year: "2025",
      ratio: "portrait",
      client: "Interior Print Study",
      tools: "Adobe Illustrator · Blending Modes",
      image: "assets/illustrations/monstera-light.jpg",
      description:
        "Layered botanical shadows falling gently across warm plaster beside an arched window glowing with late afternoon sunlight.",
      tags: ["Adobe Illustrator", "Print"],
      palette: ["#F7F4ED", "#6E7F72", "#8B9B8A", "#E5DCCB", "#3A3B36"],
      specs: ["Vector · AI", "3:4 Print", "Gallery Series"]
    },
    {
      id: "art-04",
      title: "Coastal Horizon",
      category: "Landscape Study",
      filterGroup: "editorial",
      year: "2026",
      ratio: "landscape",
      client: "Editorial Spread",
      tools: "Adobe Illustrator · Mesh & Texture",
      image: "assets/illustrations/coastal-horizon.jpg",
      description:
        "Layered sea bands, low muted mist, and a distant lighthouse composed with flat curved vectors and soft risograph texture.",
      tags: ["Adobe Illustrator", "Landscape"],
      palette: ["#F4F0E7", "#6B8185", "#93A59E", "#D4A688", "#B57A63"],
      specs: ["Vector · AI", "4:3 Landscape", "Print Edition"]
    },
    {
      id: "art-05",
      title: "Ceramic Still Life",
      category: "Still Life Vector",
      filterGroup: "brand",
      year: "2025",
      ratio: "square",
      client: "Solis Concept Art",
      tools: "Adobe Illustrator · Pathfinder",
      image: "assets/illustrations/ceramic-still-life.jpg",
      description:
        "Three matte stoneware vessels resting on travertine plinths, shaped with soft vector shading and afternoon shadow contrast.",
      tags: ["Adobe Illustrator", "Still Life"],
      palette: ["#EFECE5", "#B87E66", "#6E7F72", "#C8C3B8", "#2D2E2A"],
      specs: ["Vector · AI", "1:1 Square", "Brand Art"]
    },
    {
      id: "art-06",
      title: "Quiet Transit",
      category: "Architectural Scene",
      filterGroup: "architectural",
      year: "2025",
      ratio: "landscape",
      client: "Magazine Feature",
      tools: "Adobe Illustrator · Perspective Grid",
      image: "assets/illustrations/quiet-transit.jpg",
      description:
        "A serene geometric balcony overlooking soft hills, capturing a solitary moment of calm movement within repeating architectural rhythm.",
      tags: ["Adobe Illustrator", "Narrative"],
      palette: ["#F5F2EB", "#5A6D6E", "#7C8F80", "#B57A63", "#DDD4C4"],
      specs: ["Vector · AI", "4:3 Landscape", "Editorial"]
    },
    {
      id: "art-07",
      title: "Warm Dunes & Meridian",
      category: "Vector Poster",
      filterGroup: "editorial",
      year: "2026",
      ratio: "portrait",
      client: "Poster Anthology 03",
      tools: "Adobe Illustrator · Layered Curves",
      image: "assets/illustrations/warm-dunes.jpg",
      description:
        "Sweeping geometric desert dunes stacked beneath a soft rising terracotta sun, studying tonal restraint and clean horizon rhythm.",
      tags: ["Adobe Illustrator", "Poster"],
      palette: ["#F6F4EF", "#B0745D", "#E5DCCB", "#637568", "#2A2C28"],
      specs: ["Vector · AI", "3:4 Print", "Limited Poster"]
    },
    {
      id: "art-08",
      title: "Emblem & Spot Icon Sheet",
      category: "Brand Illustration",
      filterGroup: "brand",
      year: "2026",
      ratio: "landscape",
      client: "Identity System Exploration",
      tools: "Adobe Illustrator · Grid & Stroke",
      image: "assets/illustrations/brand-icons-sheet.jpg",
      description:
        "A cohesive 3×2 system of geometric brand emblems and botanical spot illustrations constructed on a uniform optical grid for print and motion rigging.",
      tags: ["Adobe Illustrator", "Brand System"],
      palette: ["#F6F4EF", "#637568", "#9BA99C", "#B0745D", "#2F322D"],
      specs: ["Vector · AI / SVG", "4:3 Sheet", "Motion-Ready Assets"]
    },
    {
      id: "art-09",
      title: "Botanical Apothecary Study",
      category: "Packaging Vector",
      filterGroup: "brand",
      year: "2026",
      ratio: "square",
      client: "Packaging Concept",
      tools: "Adobe Illustrator · Isometric Form",
      image: "assets/illustrations/botanical-packaging.jpg",
      description:
        "Clean flat-vector packaging concept pairing a matte sage vessel and cream paper box accented with delicate leaf curves and a terracotta seal.",
      tags: ["Adobe Illustrator", "Packaging"],
      palette: ["#F6F4EF", "#6E7F72", "#8B9B8A", "#B57A63", "#2D2E2A"],
      specs: ["Vector · AI", "1:1 Square", "Packaging Study"]
    }
  ],

  services: [
    {
      id: "svc-motion",
      number: "01",
      title: "2D Motion Design & Explainers",
      topic: "motion",
      summary:
        "Clear, story-driven animated films that turn product concepts, brand narratives, and complex ideas into smooth visual rhythm.",
      deliverables: ["Brand Launch Films", "Explainer Videos", "Character & Asset Rigs"]
    },
    {
      id: "svc-titles",
      number: "02",
      title: "Kinetic Type & Title Sequences",
      topic: "motion",
      summary:
        "Expressive typographic choreography for event openers, showreels, YouTube documentaries, social campaigns, and film credits.",
      deliverables: ["Opening Title Sequences", "Social Reels & Cutdowns", "Lower Third Systems"]
    },
    {
      id: "svc-logo",
      number: "03",
      title: "Logo Motion & Web Micro-Loops",
      topic: "both",
      summary:
        "Memorable animated logos, UI transitions, and lightweight Lottie JSON files exported cleanly for websites and mobile apps.",
      deliverables: ["Logo Stings & Reveals", "Lottie / Rive Loops", "Seamless Hero Backgrounds"]
    },
    {
      id: "svc-vector",
      number: "04",
      title: "Adobe Illustrator & Brand Art",
      topic: "illustration",
      summary:
        "Custom editorial illustrations, minimalist poster series, packaging art, and layered motion-ready vector icon systems.",
      deliverables: ["Editorial Spot Art", "Print & Poster Series", "Layered Motion Assets (.AI / .SVG)"]
    }
  ],

  process: [
    {
      id: "step-01",
      step: "01",
      title: "Discovery & Brief",
      duration: "Days 1–2",
      summary:
        "We align on your goal, target audience, tone, aspect ratios, runtime, and references so every frame serves a clear purpose.",
      outputs: ["Creative Brief", "Moodboard & Color Direction", "Project Timeline"]
    },
    {
      id: "step-02",
      step: "02",
      title: "Storyboard & Styleframes",
      duration: "Days 3–5",
      summary:
        "I illustrate key compositions in Adobe Illustrator so you can approve the exact visual language, pacing beats, and typography before animation begins.",
      outputs: ["Illustrated Styleframes", "Beat-by-Beat Storyboard", "Asset Separation (.AI)"]
    },
    {
      id: "step-03",
      step: "03",
      title: "Animation & Rhythm",
      duration: "Days 6–10",
      summary:
        "Approved vector scenes move into After Effects and Cinema 4D with bespoke easing curves, subtle grain texture, and tight pacing sync.",
      outputs: ["Rough Timing Cut", "Full Motion Pass", "Sound Sync & Polish"]
    },
    {
      id: "step-04",
      step: "04",
      title: "Review & Final Delivery",
      duration: "Days 11–12",
      summary:
        "After structured revision rounds, you receive crisp master exports across all required ratios alongside clean, organized source files.",
      outputs: ["MP4 / ProRes Masters", "1:1 & 9:16 Social Cutdowns", "Optional AE / AI Source Pack"]
    }
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Independent Motion Graphic Designer & Illustrator",
      company: "Freelance · Remote & Bengaluru",
      summary:
        "Partnering with startups, boutique studios, and creators on brand films, kinetic typography, logo reveals, and editorial vector collections."
    },
    {
      period: "2023 — 2024",
      role: "Motion Designer",
      company: "Studio Krama (Editable Placeholder)",
      summary:
        "Crafted 2D explainer reels, product launch cutdowns, and reusable motion toolkits in After Effects and Illustrator."
    },
    {
      period: "2022 — 2023",
      role: "Graphic & Vector Illustration Intern",
      company: "Design Collective (Editable Placeholder)",
      summary:
        "Built editorial spot illustrations, print posters, icon sheets, and social campaign layouts prepared cleanly for animation handoff."
    }
  ],

  tools: [
    { name: "After Effects", level: "Primary · 95%", detail: "2D motion, rigging, expressions, compositing" },
    { name: "Adobe Illustrator", level: "Primary · 94%", detail: "Vector art, posters, styleframes, brand systems" },
    { name: "Cinema 4D", level: "Intermediate · 76%", detail: "Abstract 3D loops, lighting, product forms" },
    { name: "Premiere Pro", level: "Proficient · 85%", detail: "Editing, pacing, sound sync, final mastering" },
    { name: "Photoshop", level: "Proficient · 84%", detail: "Textures, grain passes, color grading" },
    { name: "Figma & Lottie", level: "Proficient · 80%", detail: "UI motion specs & lightweight web loops" }
  ],

  clients: [
    "Solis Studio",
    "Krama Digital",
    "Verve Ceramics",
    "Tempo Labs",
    "Form & Light",
    "Northstar Media"
  ],

  testimonials: [
    {
      quote:
        "Akshay brings a rare calm precision to motion. Our launch film felt effortlessly paced, and the Illustrator styleframes matched our brand on the first round.",
      author: "Meera Nair",
      role: "Brand Director · Solis Studio (Placeholder)"
    },
    {
      quote:
        "Super organized layers, clean timing, and zero guesswork. From storyboard through final MP4 and Lottie exports, the workflow was seamless.",
      author: "Rohan Deshmukh",
      role: "Product Lead · Tempo Labs (Placeholder)"
    },
    {
      quote:
        "His vector illustrations already look composed for print, and watching them come alive with subtle easing elevated our entire campaign.",
      author: "Ananya Kapoor",
      role: "Creative Producer · Form & Light (Placeholder)"
    }
  ],

  faqs: [
    {
      q: "What is your typical turnaround time for a motion project?",
      a: "Short logo reveals and web loops usually take 4–6 days. Full 30–60 second brand films or explainer videos typically run 2–3 weeks depending on illustration complexity and feedback pace."
    },
    {
      q: "Do you handle both illustration and animation?",
      a: "Yes. Creating the artwork directly in Adobe Illustrator lets me layer every shape cleanly for After Effects, ensuring seamless rigging, zero quality loss, and cohesive visual direction."
    },
    {
      q: "How many revision rounds are included?",
      a: "Every project includes two structured revision rounds at the styleframe stage and two rounds during animation—so changes happen early when they are fast and stress-free."
    },
    {
      q: "What file formats do you deliver?",
      a: "Final videos are delivered in crisp H.264 MP4 (16:9, 1:1, or 9:16), optional ProRes/alpha exports for overlays, SVG/PDF/AI files for Illustrator work, and Lottie JSON for lightweight web loops."
    },
    {
      q: "How do I replace the placeholder videos and artwork on this site?",
      a: "Drop your real .mp4/.webm files into assets/videos/ and artwork files into assets/illustrations/, then update the paths and biography details inside data.js."
    }
  ],

  socials: [
    { id: "instagram", label: "Instagram", handle: "@akshay.motion", url: null, note: "Daily kinetic loops, WIP breakdowns & vector sketches." },
    { id: "behance", label: "Behance", handle: "behance.net/akshaymotion", url: null, note: "Full case studies with styleframes, storyboards & color palettes." },
    { id: "dribbble", label: "Dribbble", handle: "dribbble.com/akshaymotion", url: null, note: "Short UI motion studies, logo morphs & icon sheets." },
    { id: "vimeo", label: "Vimeo", handle: "vimeo.com/akshaymotion", url: null, note: "High-bitrate showreels, brand films & title sequences." },
    { id: "linkedin", label: "LinkedIn", handle: "linkedin.com/in/akshay-motion", url: null, note: "Experience timeline, collaborations & direct hiring inquiries." }
  ],

  resume: {
    summary:
      "Motion Graphic Designer and Adobe Illustrator artist focused on calm, editorial visual storytelling—combining structured vector craft with tactile 2D/3D motion pacing.",
    education: "Bachelor's in Design / Visual Communication (Editable Placeholder)",
    languages: "English · Hindi",
    highlights: [
      "4+ years crafting motion graphics, kinetic typography, and vector illustrations.",
      "End-to-end workflow from script, storyboard & styleframes to animation, sound sync & Lottie export.",
      "Built 48+ commercial and self-initiated brand loops, title sequences, and print poster collections."
    ]
  }
};
