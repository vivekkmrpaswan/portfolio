import type { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Ecommerce AI Platform",

    slug: "ecommerce-ai-platform",

    summary:
      "A modern AI-powered ecommerce platform featuring a conversational shopping assistant, secure payments, inventory management, and a complete admin dashboard for managing products and orders.",

    category: "AI Full Stack",

    heroImage: "/images/ecommerce-ai.png",

    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Sanity CMS",
      "Stripe",
      "Clerk",
      "Vercel AI SDK",
      "Claude Haiku",
      "Zustand",
    ],

    liveDemoUrl: "https://ecommerce-ai-self.vercel.app",

    githubUrl: "https://github.com/vivekkmrpaswan/ecommerce-ai",

    featured: true,

    overview:
      "Ecommerce AI Platform is a full-stack online furniture store that combines a modern shopping experience with an AI-powered conversational assistant. Customers can browse products, receive intelligent product recommendations, securely complete purchases, and track orders, while administrators manage inventory, customers, and orders through a dedicated dashboard.",

    problem:
      "Traditional ecommerce websites rely on static search and filtering, making it difficult for customers to discover products naturally. Store owners also need efficient tools for inventory management, order processing, and actionable business insights.",

    solution:
      "Built an AI-driven ecommerce platform that allows customers to search using natural language, receive personalized product recommendations, complete secure purchases with Stripe, and track orders. An integrated admin dashboard streamlines inventory management, order fulfillment, and AI-powered business insights.",

    architecture:
      "Built with Next.js 16 App Router using Server Components and Server Actions. Sanity CMS manages products and content, Clerk handles authentication, Stripe processes payments and webhooks, Claude Haiku powers the conversational shopping assistant through the Vercel AI SDK, while Zustand manages client-side state for the shopping cart and AI chat.",

    keyFeatures: [
      "AI-powered conversational shopping assistant",
      "Natural language product search and recommendations",
      "Secure Stripe checkout and payment processing",
      "Customer authentication with Clerk",
      "Order history and real-time order tracking",
      "Complete inventory management dashboard",
      "Product CRUD with image uploads",
      "AI-powered admin insights dashboard",
      "Stock management with low-stock alerts",
      "Responsive customer storefront with dark mode",
    ],

    challenges: [
      "Integrating AI tool-calling with product search and order lookup",
      "Synchronizing inventory after successful Stripe payments",
      "Building a scalable admin dashboard alongside the customer storefront",
      "Managing authentication and role-based access control",
      "Keeping product data synchronized between Sanity CMS and the application",
    ],

    lessons: [
      "Learned how to build production-ready ecommerce applications",
      "Gained experience integrating large language models using the Vercel AI SDK",
      "Improved understanding of Stripe payment workflows and webhook handling",
      "Strengthened skills in headless CMS architecture using Sanity",
      "Implemented secure authentication and protected application routes with Clerk",
      "Designed scalable full-stack applications using Next.js App Router",
    ],

    screenshots: [],
  },
  {
    title: "Luma Studio",

    slug: "luma-studio",

    summary:
      "An AI-powered photo restyling application that transforms uploaded images into stunning artistic creations using multiple AI image-editing models and curated style presets.",

    category: "AI Full Stack",

    heroImage: "/images/demo.png",

    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Clerk",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "ImageKit",
      "Pollinations AI",
      "Sentry",
    ],

    liveDemoUrl: "https://luma-studio-iota.vercel.app/",

    githubUrl: "https://github.com/vivekkmrpaswan/luma-studio",

    featured: true,

    overview:
      "Luma Studio is an AI-powered image transformation platform that allows users to upload photos, choose from professionally curated artistic styles, and generate high-quality AI-stylized images within seconds. The application includes authentication, subscription plans, usage quotas, image history, and a polished production-ready user experience.",

    problem:
      "Most AI image-generation tools are either difficult for beginners, require complex prompting, or lack affordable image-to-image editing workflows with user management and generation tracking.",

    solution:
      "Built a complete AI image-restyling platform that combines Pollinations AI image-editing models with curated prompts, secure authentication, subscription-based usage limits, cloud image storage, and persistent generation history in a seamless user experience.",

    architecture:
      "Built with Next.js 16 App Router and TypeScript. Clerk manages authentication and subscription plans, Drizzle ORM communicates with a Neon PostgreSQL database, ImageKit stores uploaded and generated images, Pollinations AI performs image transformations, and Sentry monitors production errors.",

    keyFeatures: [
      "AI-powered image-to-image generation",
      "Six curated artistic style presets",
      "Multiple AI editing models (Kontext & Nanobanana)",
      "Secure authentication with Clerk",
      "Subscription plans with monthly generation quotas",
      "Generation history dashboard",
      "Cloud image storage using ImageKit",
      "Responsive modern UI with Tailwind CSS and shadcn/ui",
      "Production error monitoring with Sentry",
    ],

    challenges: [
      "Integrating Pollinations AI image-editing API",
      "Managing monthly generation quotas across subscription plans",
      "Handling image uploads and optimized cloud storage",
      "Designing a responsive studio interface with real-time generation states",
      "Implementing reliable error handling and monitoring for AI requests",
    ],

    lessons: [
      "Learned production-scale Next.js application architecture",
      "Gained experience integrating third-party AI APIs",
      "Improved understanding of authentication and subscription workflows",
      "Worked with serverless PostgreSQL using Drizzle ORM",
      "Built scalable cloud-based media upload and management pipelines",
      "Implemented monitoring and debugging using Sentry",
    ],

    screenshots: [],
  },
  {
    title: "Pathfinding Visualizer",

    slug: "pathfinding-visualizer",

    summary:
      "An interactive algorithm visualization platform that demonstrates how classic pathfinding algorithms discover the shortest path through real-time animations, responsive grids, and interactive maze generation.",

    category: "Frontend",

    heroImage: "/images/pathfinding-visualizer.png",

    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Context API",
      "Sonner",
    ],

    liveDemoUrl: "https://pathfinding-visualizer-blue.vercel.app/",

    githubUrl: "https://github.com/vivekkmrpaswan/pathfinding-visualizer",

    featured: true,

    overview:
      "Pathfinding Visualizer is an interactive educational application that helps users understand how popular graph traversal and shortest-path algorithms work. Users can draw walls, generate mazes, adjust animation speed, and watch each algorithm explore the grid step-by-step. The application is fully responsive and supports both mouse and touch interactions across desktop, tablet, and mobile devices.",

    problem:
      "Understanding graph algorithms through textbooks or static code examples can be difficult because users cannot easily visualize how nodes are explored or how the shortest path is determined.",

    solution:
      "Built an interactive visualization tool that animates each step of popular pathfinding algorithms on a responsive grid. Users can create custom obstacles, generate procedural mazes, and compare algorithm behavior in real time through smooth animations and intuitive controls.",

    architecture:
      "Developed with React, TypeScript, and Vite using Context API for state management. The grid dynamically resizes using ResizeObserver, while Pointer Events provide a unified drawing experience across mouse and touch devices. Algorithms and maze generators are modularized for maintainability and scalability.",

    keyFeatures: [
      "Visualize Dijkstra's Algorithm, A* Search, BFS, and DFS",
      "Generate Binary Tree and Recursive Division mazes",
      "Interactive wall drawing with mouse and touch support",
      "Adjustable animation speeds (Slow, Medium, Fast)",
      "Fully responsive grid for desktop, tablet, and mobile",
      "Dynamic grid resizing using ResizeObserver",
      "Smooth real-time algorithm animations",
      "Modular architecture for algorithms and maze generation",
    ],

    challenges: [
      "Keeping algorithm animations smooth without blocking the UI",
      "Building a responsive grid that adapts to any screen size",
      "Supporting both mouse and touch interactions through a unified Pointer Events implementation",
      "Synchronizing grid state while maintaining animation performance",
      "Designing reusable algorithm and maze generation modules",
    ],

    lessons: [
      "Strengthened understanding of graph traversal and shortest-path algorithms",
      "Learned advanced React state management using Context API",
      "Improved knowledge of responsive UI design and ResizeObserver",
      "Gained experience implementing Pointer Events for cross-device interactions",
      "Built modular visualization logic that is easy to extend with additional algorithms",
      "Improved performance optimization techniques for animation-heavy interfaces",
    ],

    screenshots: [],
  },
  {
    title: "Code Visualizer",

    slug: "code-visualizer",

    summary:
      "An interactive algorithm visualization tool that helps users understand sorting and algorithm execution through animations.",

    category: "Frontend",

    heroImage: "/images/code-visualizer.png",

    techStack: ["HTML", "CSS", "JavaScript"],

    liveDemoUrl: "https://incomparable-jalebi-1ecef7.netlify.app/",

    githubUrl: "https://github.com/sayanroy-bash/Code-Visualizer",

    featured: true,

    overview:
      "A browser-based platform that visually demonstrates how algorithms execute step-by-step.",

    problem:
      "Many learners struggle to understand algorithms through static code examples alone.",

    solution:
      "Created interactive visualizations that animate algorithm behavior and execution flow.",

    architecture:
      "Built entirely with HTML, CSS, and JavaScript using DOM manipulation and animation logic.",

    keyFeatures: [
      "Algorithm animations",
      "Interactive controls",
      "Step-by-step execution",
      "Educational visualization",
    ],

    challenges: [
      "Designing smooth animations",
      "Keeping visual state synchronized with algorithm state",
    ],

    lessons: [
      "Improved JavaScript fundamentals",
      "Learned animation-driven UI design",
      "Developed stronger algorithm understanding",
    ],

    screenshots: [],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
