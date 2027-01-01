import {
  HELVETY_REPO_URL,
  IMAGE_FILE_SIZE_LIMIT_COPY,
  PDF_WORKSPACE_LIMITS_COPY,
  POWER_PLATFORM_CONFIGURATOR,
} from "./config";

export type ProductCategory =
  "web-app" | "desktop" | "microsoft-365" | "extension";

export type PlatformId =
  "windows" | "macos" | "linux" | "browser" | "chrome" | "edge" | "sharepoint";

export interface ProductPlatform {
  id: PlatformId;
  label: string;
}

export type ProductId =
  | "helvety-pdf"
  | "helvety-image-editor"
  | "helvety-screen-tools"
  | "maguna"
  | "helvety-spo-explorer"
  | "helvety-power-platform-configurator";

export interface ProductSection {
  heading: string;
  kind: "paragraph" | "bullets";
  body?: string;
  items?: string[];
}

export interface ProductInstallStep {
  title: string;
  description: string;
}

/** One tool of a product, shown with a real screenshot or a short clip. */
export interface ProductTourItem {
  id: string;
  label: string;
  /** Limits worth knowing before downloading, such as platform support. */
  note?: string;
  heading: string;
  body: string;
  /** Also the poster while a clip has not started. */
  image: { src: string; width: number; height: number };
  alt: string;
  video?: string;
  /** Public domain painting shown faintly behind the screenshot. */
  art?: { src: string; credit: string };
}

export interface ProductDownload {
  platform: PlatformId;
  label: string;
  /** File name in the GitHub release; `{version}` becomes its version. */
  file: string;
}

export interface Product {
  id: ProductId;
  slug: ProductId;
  name: string;
  /** Page title for search results; starts with the product name. */
  seoTitle: string;
  tagline: string;
  shortDescription: string;
  category: ProductCategory;
  categoryLabel: string;
  runsOn: string;
  platforms: string[];
  platformTargets: readonly ProductPlatform[];
  releaseDate: string;
  /** Day of the last significant change to the product page, for the sitemap. */
  updated: string;
  license: string;
  primaryAction: {
    label: string;
    href: string;
    external?: boolean;
  };
  /** Installers offered as direct downloads of the newest release. */
  downloads?: readonly ProductDownload[];
  /** What to know before choosing one of the `downloads`. */
  downloadNote?: string;
  releasePackage?: { id: string; file: string };
  githubUrl: string;
  intro: string;
  sections: ProductSection[];
  features: string[];
  requirements?: string[];
  installationSteps?: ProductInstallStep[];
  targetAudience: string[];
  /** The main product: leads the homepage and the catalog. */
  featured?: boolean;
  /** The first item is the lead picture. */
  tour: readonly [ProductTourItem, ...ProductTourItem[]];
  /** A 1200 x 630 image for link previews. */
  shareImage?: { src: string; alt: string };
}

export const PRODUCT_CATEGORIES: ReadonlyArray<{
  value: "all" | ProductCategory;
  label: string;
}> = [
  { value: "all", label: "All Solutions" },
  { value: "web-app", label: "Web Apps" },
  { value: "desktop", label: "Desktop" },
  { value: "microsoft-365", label: "Microsoft 365" },
  { value: "extension", label: "Extensions" },
];

export const PRODUCTS: readonly Product[] = [
  {
    id: "helvety-screen-tools",
    slug: "helvety-screen-tools",
    name: "Screen Tools",
    seoTitle: "Screen Tools: Screenshot App with Editor & Live Draw",
    tagline: "Screenshots, screen videos, Live Draw, Live Cursor & PNG editor",
    shortDescription:
      "Cross-platform desktop app for screenshots, a transparent Live Draw layer on your desktop, and a gallery with a built-in PNG editor. On Windows, it also records screen videos and has an easy-to-follow Live Cursor.",
    category: "desktop",
    categoryLabel: "Desktop App",
    runsOn: "Windows, macOS & Linux",
    platforms: ["Windows 10/11", "macOS 12+ (Apple Silicon)", "Linux (X11)"],
    platformTargets: [
      { id: "windows", label: "Windows 10/11" },
      { id: "macos", label: "macOS 12+ (Apple Silicon)" },
      { id: "linux", label: "Linux (X11)" },
    ],
    releaseDate: "2026-04-21",
    updated: "2026-12-28",
    license: "AGPL-3.0-or-later",
    primaryAction: {
      label: "Download on GitHub",
      href: "https://github.com/Helvety-by-Rubin/Screen-Tools/releases",
      external: true,
    },
    downloads: [
      {
        platform: "windows",
        label: "Windows",
        file: "Helvety.Screen.Tools_{version}_x64-setup.exe",
      },
      {
        platform: "macos",
        label: "macOS",
        file: "Helvety.Screen.Tools_{version}_aarch64.dmg",
      },
      {
        platform: "linux",
        label: "Linux",
        file: "Helvety.Screen.Tools_{version}_amd64.AppImage",
      },
    ],
    downloadNote: "The macOS version needs Apple Silicon.",
    githubUrl: "https://github.com/Helvety-by-Rubin/Screen-Tools",
    intro:
      "Capture your screen, mark up the result, draw on the live desktop, and, on Windows, record a short video or make your cursor easy to follow. Free, without an account, and your captures stay on your device.",
    sections: [
      {
        heading: "Distribution",
        kind: "paragraph",
        body: "Free with published source on GitHub under AGPL-3.0-or-later. Releases live on GitHub. Download the build for your platform and install without creating an account.",
      },
      {
        heading: "Workflow highlights",
        kind: "bullets",
        items: [
          "Frozen overlay selection with free regions, plus window snap on Windows.",
          "Scroll to zoom in while selecting, plus a magnifier at the cursor showing exact pixels and the selection size in screen pixels.",
          "Screen Video on Windows: records a window or region after a short countdown, with computer audio and, if you turn it on, your microphone. The recorded area stays in place when a window moves.",
          "Videos are small MP4 files that are copied for you, ready to paste into Teams, Slack, Signal, or Discord.",
          "Live Draw shapes, freehand, and sparkle on a transparent fullscreen overlay.",
          "Live Cursor on Windows: a larger cursor with a glow, separate effects for each mouse button and for scrolling, and an optional comet tail.",
          "Home gallery of screenshots and videos grouped by date, with rename, and Recycle Bin delete on Windows.",
          "A welcome tour on the first start shows each tool and its shortcut.",
          "Built-in PNG editor: Select, Text, Border, Blur, Highlight, Arrow, Magnifier, Crop, Resize, and Color.",
          "Layer list, undo and redo, and flattened PNG export as a new file or over the original.",
          "Capture and Live Draw start from the app or tray menu on every platform. On Windows, each mode, including Screen Video and Live Cursor, has its own global shortcut.",
          "Tray behavior, optional current-user autostart, and portable mode.",
          "In-app updates: checks GitHub for new versions automatically, installs only when you choose to, and can be turned off.",
        ],
      },
      {
        heading: "Documentation",
        kind: "paragraph",
        body: "Packaging modes, keyboard maps, Linux Wayland notes, and release notes stay in the project README so the latest details are always next to the source.",
      },
    ],
    features: [
      "Screenshot capture from the app or tray menu, plus global shortcuts on Windows",
      "Frozen-screen selection overlay, with window snapping on Windows",
      "Selection zoom and magnifier with size readout in screen pixels",
      "Screen Video of a window or region as a small MP4, with computer audio and optional microphone, on Windows",
      "Live Draw fullscreen annotation overlay",
      "Live Cursor with adjustable size, colors, and click and scroll effects on Windows",
      "Home gallery of screenshots and videos grouped by date",
      "Built-in PNG editor with crop, blur, highlight, text, borders, arrows, magnifier & resize",
      "Layer list with undo and redo",
      "Portable mode and optional current-user autostart",
      "Windows, macOS, and Linux builds",
    ],
    requirements: [
      "Windows 10 or Windows 11",
      "macOS 12 or later (Apple Silicon)",
      "Linux with AppImage support (X11 recommended)",
    ],
    installationSteps: [
      {
        title: "Download",
        description:
          "Use the button for your system at the top of this page. You get the Windows setup, the macOS DMG, or the Linux AppImage of the latest version. A portable ZIP for Windows is with the release notes on GitHub.",
      },
      {
        title: "Install",
        description:
          "On Windows, run the setup (no admin rights required) or extract the portable ZIP. On macOS, copy the app to Applications. It is not notarized yet, so macOS may ask you to confirm opening it. Allow Screen Recording if macOS asks for it. On Linux, make the AppImage executable and run it.",
      },
      {
        title: "Start capturing",
        description:
          "Start a screenshot or Live Draw from the app's sidebar or the tray menu. On Windows, you can also start Screen Video and Live Cursor there, use global shortcuts, and customize them in Settings. Global shortcuts are not available on macOS and Linux yet.",
      },
    ],
    targetAudience: [
      "Developers & engineers",
      "Support & documentation teams",
      "Presenters & educators",
    ],
    featured: true,
    shareImage: {
      src: "/screen-tools/share.png",
      alt: "The Screen Tools editor with an arrow, a border, a magnifier, and blurred email addresses on a sales dashboard capture.",
    },
    tour: [
      {
        id: "live-cursor",
        label: "Live Cursor",
        note: "Windows only for now",
        heading: "Make your cursor easy to follow",
        body: "A larger cursor with a glow shows every click and scroll while you use your other apps. Choose its size and colors, or keep your normal cursor and add only the effects.",
        image: {
          src: "/screen-tools/live-cursor.webp",
          width: 2560,
          height: 1440,
        },
        alt: "A large, colorful cursor with a glow moves over a dashboard and shows waves for clicks and arrows for scrolling.",
        video: "/screen-tools/live-cursor.mp4",
        art: {
          src: "/screen-tools/art/live-cursor.webp",
          credit:
            "Caspar Wolf, Finsteraar Glacier with the Finsteraarhorn, 1774",
        },
      },
      {
        id: "editor",
        label: "Editor",
        heading: "Mark up your screenshots",
        body: "Add text, arrows, borders, and highlights, blur what should stay private, or enlarge a detail with the magnifier. Each annotation is a layer you can move, hide, or undo.",
        image: { src: "/screen-tools/editor.webp", width: 2098, height: 1240 },
        alt: "The Screen Tools editor with a sales dashboard capture: an arrow and a border mark the best week, a magnifier enlarges the revenue, and email addresses are blurred.",
        art: {
          src: "/screen-tools/art/editor.webp",
          credit: "Caspar Wolf, Lauteraar",
        },
      },
      {
        id: "screenshot",
        label: "Screenshot",
        heading: "Capture exactly what you need",
        body: "The screen freezes while you select. Drag a region, or snap to a window on Windows. A magnifier shows the exact pixels and the size, and scrolling zooms in on small details.",
        image: { src: "/screen-tools/capture.webp", width: 2560, height: 1440 },
        alt: "Selecting a chart on a frozen, dimmed screen. A magnifier next to the cursor shows the pixels and the selection size.",
        art: {
          src: "/screen-tools/art/screenshot.webp",
          credit: "Caspar Wolf, Rhone Glacier near Gletsch, 1778",
        },
      },
      {
        id: "live-draw",
        label: "Live Draw",
        heading: "Draw on your live screen",
        body: "Point things out while you present or share your screen. Draw freehand, or hold a key for rectangles, arrows, lines, and ellipses. Press Esc and the drawing rewinds.",
        image: {
          src: "/screen-tools/live-draw.webp",
          width: 2560,
          height: 1440,
        },
        alt: "Drawing a trend line, a rectangle, an arrow, and an ellipse over a live dashboard, then rewinding the drawing with Esc.",
        video: "/screen-tools/live-draw.mp4",
        art: {
          src: "/screen-tools/art/live-draw.webp",
          credit: "Caspar Wolf, Lake Uri seen from Seelisberg, 1777",
        },
      },
      {
        id: "gallery",
        label: "Gallery",
        heading: "Find your captures again",
        body: "Captures are grouped by day, week, and month in a folder on your device. Filter, rename, preview, or open one in the editor.",
        image: { src: "/screen-tools/gallery.webp", width: 1760, height: 1150 },
        alt: "The Screen Tools gallery with captures grouped under Today, Yesterday, and This week.",
        art: {
          src: "/screen-tools/art/gallery.webp",
          credit: "Caspar Wolf, Grindelwald",
        },
      },
    ],
  },
  {
    id: "maguna",
    slug: "maguna",
    name: "Maguna",
    seoTitle: "Maguna: Run Open-Weight AI Models Locally",
    tagline:
      "Local desktop harness for open-weight chat, code, image & speech models",
    shortDescription:
      "Cross-platform desktop app for running open-weight chat, code, image, and speech models locally on your device with hardware-aware recommendations and scoped projects.",
    category: "desktop",
    categoryLabel: "Desktop App",
    runsOn: "Windows, macOS & Linux",
    platforms: ["Windows 10/11", "macOS 12+ (Apple Silicon)", "Linux"],
    platformTargets: [
      { id: "windows", label: "Windows 10/11" },
      { id: "macos", label: "macOS 12+ (Apple Silicon)" },
      { id: "linux", label: "Linux" },
    ],
    releaseDate: "2026-12-08",
    updated: "2026-12-28",
    license: "AGPL-3.0-or-later",
    primaryAction: {
      label: "Download on GitHub",
      href: "https://github.com/Helvety-by-Rubin/Maguna/releases",
      external: true,
    },
    downloads: [
      {
        platform: "windows",
        label: "Windows",
        file: "Maguna_{version}_x64-setup.exe",
      },
      {
        platform: "macos",
        label: "macOS",
        file: "Maguna_{version}_aarch64.dmg",
      },
      {
        platform: "linux",
        label: "Linux",
        file: "Maguna_{version}_amd64.AppImage",
      },
    ],
    downloadNote: "The macOS version needs Apple Silicon.",
    githubUrl: "https://github.com/Helvety-by-Rubin/Maguna",
    intro:
      "Chat, code, create images, and work with speech using open-weight models that run on your own device. Free, without an account, and your prompts and files are not sent to Helvety.",
    sections: [
      {
        heading: "Privacy by architecture",
        kind: "paragraph",
        body: "Inference runs 100% on your device via managed llama.cpp and stable-diffusion.cpp sidecars. No Helvety account exists and no prompts or files are sent to Helvety servers. Maguna connects to Hugging Face when you download models, and to GitHub to download its local engines and check for engine and app updates. Automatic app update checks can be turned off. Commands you approve in Code mode can use the network themselves.",
      },
      {
        heading: "Workflow highlights",
        kind: "bullets",
        items: [
          "Managed llama.cpp and stable-diffusion.cpp sidecars with no Python or Docker setup.",
          "Hardware-aware model library detecting NVIDIA GPU VRAM, Apple Silicon unified memory, and system RAM.",
          "Curated open-weight catalog (Muse Glimmer 1.5, Qwen 4, Qwen 3.5, Gemma 4, Z-Image-Turbo, Kokoro, Qwen3-TTS, Cohere Transcribe 2.0) with resumable multi-shard downloads, custom Hugging Face URLs, and local .gguf import.",
          "Chat, Translate, Q&A, and Code presets with per-conversation reasoning effort (Low, High, and Direct where the model supports it) and collapsible thought traces.",
          "Image input: attach or paste up to 4 images per message when the loaded model can read them.",
          "Local image generation, and text-to-speech with preset voices and optional voice cloning from a reference clip.",
          "Speech-to-text for recordings in 14 languages with automatic language detection.",
          "Scoped local projects: file tools stay inside the folders you attach, and every write, edit, and command needs your approval. Approved commands are not sandboxed and run with your user permissions.",
        ],
      },
      {
        heading: "Distribution",
        kind: "paragraph",
        body: "Free with published source on GitHub under AGPL-3.0-or-later. Download the installer or portable build for your platform directly from GitHub Releases without creating an account.",
      },
    ],
    features: [
      "100% on-device inference via managed llama.cpp and stable-diffusion.cpp sidecars",
      "Automatic NVIDIA GPU VRAM, Apple Silicon unified memory, and RAM detection",
      "Curated GGUF catalog with resumable multi-shard Hugging Face downloads",
      "Custom Hugging Face model URLs and local .gguf file import",
      "Chat, Translate, Q&A, and Code presets",
      "Image input for models that can read images",
      "Local image generation, text-to-speech, and speech-to-text",
      "Per-conversation reasoning effort control with collapsible thought traces",
      "Scoped local project folders with approval for every write, edit, and command",
      "Windows, macOS, and Linux builds",
    ],
    requirements: [
      "Windows 10 or Windows 11 (x64)",
      "macOS 12 or later (Apple Silicon)",
      "Linux with AppImage support",
      "8 GB+ RAM or VRAM depending on the chosen GGUF model",
    ],
    installationSteps: [
      {
        title: "Download",
        description:
          "Use the button for your system at the top of this page. You get the Windows setup, the macOS DMG, or the Linux AppImage of the latest version. A portable ZIP for Windows is with the release notes on GitHub.",
      },
      {
        title: "Install",
        description:
          "On Windows, run the setup (no admin rights required) or extract the portable ZIP. On macOS, copy Maguna to Applications. On Linux, make the AppImage executable and run it.",
      },
      {
        title: "Download or import a model",
        description:
          "Open Models in the sidebar, install the local engine, and download a model recommended for your device. You can also import a .gguf file you already have.",
      },
    ],
    targetAudience: [
      "Privacy-conscious users running local LLMs",
      "Developers & engineers",
      "Teams working with sensitive offline documents",
    ],
    shareImage: {
      src: "/maguna/share.png",
      alt: "Maguna answers a question about winter care for house plants with a table, using a model that runs on the device.",
    },
    tour: [
      {
        id: "chat",
        label: "Chat",
        heading: "Chat with a model on your device",
        body: "Ask questions, translate, or draft text with open-weight models that run on your own hardware. Choose how much the model thinks before it answers, and add images if the model can read them.",
        image: { src: "/maguna/chat.webp", width: 2560, height: 1440 },
        alt: "A question about winter care for four plants, and the reply appearing as a table with light and water for each plant.",
        video: "/maguna/chat.mp4",
        art: {
          src: "/maguna/art/chat.webp",
          credit: "François Diday, Lake Lucerne near Brunnen, 1855",
        },
      },
      {
        id: "code",
        label: "Code",
        heading: "Let it work on your code, step by step",
        body: "Attach the folders of a project and describe a change. File tools stay inside those folders, and every edit and command waits for your approval. Approved commands run with your user permissions.",
        image: { src: "/maguna/code.webp", width: 2560, height: 1440 },
        alt: "Maguna reads a file in a small project, shows the proposed edit before and after, and waits for Approve or Reject.",
        video: "/maguna/code.mp4",
        art: {
          src: "/maguna/art/code.webp",
          credit: "François Diday, Wetterhorn",
        },
      },
      {
        id: "images",
        label: "Images",
        heading: "Create images from a description",
        body: "Describe a picture, choose its format, and generate it on your device. Earlier images stay in the history next to it.",
        image: { src: "/maguna/images.webp", width: 2560, height: 1440 },
        alt: "A generated picture of a sunlit plant shop with ferns and olive trees, next to a history of earlier images.",
        art: {
          src: "/maguna/art/images.webp",
          credit: "François Diday, Alpine Landscape with Lake, 1852",
        },
      },
      {
        id: "speech",
        label: "Speech",
        heading: "Turn text into speech, and speech into text",
        body: "Generate speech in ten languages, with preset voices or a voice from a short reference clip. Transcribe recordings in 14 languages, with automatic language detection.",
        image: { src: "/maguna/speech.webp", width: 2560, height: 1440 },
        alt: "The Speech page with a French sentence ready to generate, and finished recordings in English and German below it.",
        art: {
          src: "/maguna/art/speech.webp",
          credit: "François Diday, Lake Brienz with Figures in a Ferry Boat",
        },
      },
      {
        id: "models",
        label: "Models",
        heading: "Find a model that fits your device",
        body: "Maguna checks your graphics card and memory, then marks the models that fit and the ones it recommends. Download them from Hugging Face, or import your own .gguf files.",
        image: { src: "/maguna/models.webp", width: 2560, height: 1440 },
        alt: "The Models page with the detected graphics card and memory, the local engines, and models marked as fitting in video memory or recommended.",
        art: {
          src: "/maguna/art/models.webp",
          credit: "François Diday, Rosenlaui, 1841",
        },
      },
    ],
  },
  {
    id: "helvety-image-editor",
    slug: "helvety-image-editor",
    name: "Image Editor",
    seoTitle: "Image Editor: Features & Privacy",
    tagline: "Local-only browser image annotation & resize",
    shortDescription: `Annotate PNG, JPEG, and WebP in the browser with text, arrows, borders, highlights, blur, crop, and resize. Edits stay on your device (${IMAGE_FILE_SIZE_LIMIT_COPY}).`,
    category: "web-app",
    categoryLabel: "Web App",
    runsOn: "Browser",
    platforms: ["Modern Web Browsers"],
    platformTargets: [{ id: "browser", label: "Modern Web Browsers" }],
    releaseDate: "2026-07-04",
    updated: "2026-12-29",
    license: "AGPL-3.0-or-later",
    primaryAction: {
      label: "Open Image Editor",
      href: "/image-editor",
      external: false,
    },
    githubUrl: HELVETY_REPO_URL,
    intro:
      "Mark up a PNG, JPEG, or WebP screenshot directly in your browser: text, tapered arrows, borders, spotlight highlights, blur regions, crop, and Resize to shrink file size. Layers and zoom keep detailed work effortless, and your images never leave your device.",
    sections: [
      {
        heading: "Privacy by architecture",
        kind: "paragraph",
        body: "No account is required and nothing is uploaded to a server. Every annotation, blur, crop, and export runs locally in your browser tab.",
      },
      {
        heading: "What you can adjust",
        kind: "bullets",
        items: [
          "Select, move, and scale annotations on a layered canvas.",
          "Add text, tapered arrows, bordered boxes, spotlight highlights, and blur regions with straight or rounded corners.",
          "Crop the canvas, export PNG or JPEG, or use Resize to download a smaller JPEG under a target file size.",
          "Reorder or delete layers from the desktop panel or mobile sheet.",
          "Zoom in and out, fit to view, and fine-tune colors, stroke width, blur radius, dim, and corner radius.",
        ],
      },
    ],
    features: [
      "Text, arrow, border, highlight, blur, crop, and resize tools",
      "Layers panel with reorder, select, and delete",
      "Per-layer property controls (color, stroke, blur, dim, corner radius, font size)",
      "Zoom and fit-to-view for large screenshots",
      "PNG and JPEG export",
      "Up to 25 MB per image, 100% local processing",
      "No login or account required",
    ],
    targetAudience: [
      "Teams sharing annotated screenshots",
      "Privacy-conscious users",
      "Technical writers & support engineers",
    ],
    shareImage: {
      src: "/web-tools/image-share.png",
      alt: "The Image Editor with an order page: a border and an arrow mark the delivery date, and the customer details are blurred.",
    },
    tour: [
      {
        id: "annotate",
        label: "Annotate",
        heading: "Mark up an image in your browser",
        body: "Open a screenshot, blur what should stay private, and add borders, arrows, and text. Each annotation is a layer you can move, hide, or undo.",
        image: {
          src: "/web-tools/image-annotate.webp",
          width: 2240,
          height: 1260,
        },
        alt: "Blurring the customer details on an order page, then marking the delivery status with a border, an arrow, and the text Arrives on Friday.",
        video: "/web-tools/image-annotate.mp4",
        art: {
          src: "/web-tools/art/image-annotate.webp",
          credit: "Robert Zünd, The Harvest, 1860",
        },
      },
      {
        id: "highlight",
        label: "Highlight",
        heading: "Point to what matters",
        body: "Drag over an area to keep it bright while the rest of the image is dimmed. Adjust how dark the surroundings are and round the corners.",
        image: {
          src: "/web-tools/image-highlight.webp",
          width: 2240,
          height: 1260,
        },
        alt: "An order page dimmed except for the summary with the total.",
        art: {
          src: "/web-tools/art/image-highlight.webp",
          credit: "Robert Zünd, Evening at Lake Lucerne, 1851",
        },
      },
      {
        id: "crop",
        label: "Crop",
        heading: "Keep only the part you need",
        body: "Drag a frame over the image. The panel shows its exact size in pixels before you apply the crop.",
        image: { src: "/web-tools/image-crop.webp", width: 2240, height: 1260 },
        alt: "A crop frame around the delivery status of an order page, with the selection size in the panel.",
        art: {
          src: "/web-tools/art/image-crop.webp",
          credit: "Robert Zünd, Near the Sempach Battle Chapel, 1867",
        },
      },
      {
        id: "resize",
        label: "Resize",
        heading: "Download a smaller file",
        body: "Choose a maximum file size and see the estimated result and its dimensions. The download is a JPEG.",
        image: {
          src: "/web-tools/image-resize.webp",
          width: 2240,
          height: 1260,
        },
        alt: "The Resize panel with a maximum file size of 187 KB, the current and estimated size, and a download button.",
        art: {
          src: "/web-tools/art/image-resize.webp",
          credit: "Robert Zünd, Oak Forest, 1882",
        },
      },
    ],
  },
  {
    id: "helvety-pdf",
    slug: "helvety-pdf",
    name: "PDF Tools",
    seoTitle: "PDF Tools: Features & Privacy",
    tagline: "Local-only browser PDF merge, reorder, rotate & extract",
    shortDescription: `Reorder, merge, rotate, extract, or add images to a PDF. Files stay in your browser (${PDF_WORKSPACE_LIMITS_COPY}).`,
    category: "web-app",
    categoryLabel: "Web App",
    runsOn: "Browser",
    platforms: ["Modern Web Browsers"],
    platformTargets: [{ id: "browser", label: "Modern Web Browsers" }],
    releaseDate: "2025-09-14",
    updated: "2026-12-29",
    license: "AGPL-3.0-or-later",
    primaryAction: {
      label: "Open PDF Tools",
      href: "/pdf",
      external: false,
    },
    githubUrl: HELVETY_REPO_URL,
    intro:
      "Combine pages from several PDFs, reorder thumbnails by dragging, rotate pages in 90° increments, extract individual pages, or drop images directly into the same document. Files stay strictly in your browser tab.",
    sections: [
      {
        heading: "Privacy by architecture",
        kind: "paragraph",
        body: "No account is required. All PDF parsing, thumbnail rendering, merging, rotation, and extraction run locally inside your browser, just like an offline desktop editor.",
      },
      {
        heading: "What you can do",
        kind: "bullets",
        items: [
          "Combine PDFs and images (JPEG, PNG, GIF, WebP, and BMP) into one clean PDF.",
          "Drag thumbnails to reorder, rotate in quarter turns, or extract a single page.",
          "Handles up to 100 MB per file, 20 open files, and 200 pages per file.",
        ],
      },
    ],
    features: [
      "100% client-side processing with zero server uploads",
      "Merge multiple PDFs and images into one document",
      "Drag & drop page reordering with live thumbnails",
      "Rotate pages in 90° increments",
      "Extract individual pages as separate PDFs",
      "Supports JPEG, PNG, GIF, WebP, and BMP images",
      "Up to 100 MB per file, 20 open files, 200 pages per file",
      "No login or account required",
    ],
    targetAudience: [
      "Anyone working with PDFs",
      "Privacy-conscious individuals & teams",
    ],
    shareImage: {
      src: "/web-tools/pdf-share.png",
      alt: "PDF Tools with pages from two PDFs and an image, sorted into one document.",
    },
    tour: [
      {
        id: "arrange",
        label: "Arrange",
        heading: "Put your pages in order",
        body: "Drag pages to where they belong, turn the ones that lie on their side, and remove what you do not need. Then download the result as one PDF.",
        image: {
          src: "/web-tools/pdf-arrange.webp",
          width: 2240,
          height: 1260,
        },
        alt: "Dragging a poster to second place, turning a sideways price list upright, removing a page, and downloading the PDF.",
        video: "/web-tools/pdf-arrange.mp4",
        art: {
          src: "/web-tools/art/pdf-arrange.webp",
          credit: "Alexandre Calame, Lake Geneva near Montreux, 1863",
        },
      },
      {
        id: "combine",
        label: "Combine",
        heading: "Combine PDFs and images",
        body: "Add several PDFs and images at once. Each file has its own color, so you can always see where a page comes from.",
        image: {
          src: "/web-tools/pdf-combine.webp",
          width: 2240,
          height: 1260,
        },
        alt: "Six pages from two PDFs and a PNG image in one grid, with a color for each file.",
        art: {
          src: "/web-tools/art/pdf-combine.webp",
          credit: "Alexandre Calame, Lake Geneva, 1849",
        },
      },
      {
        id: "pages",
        label: "Single pages",
        heading: "Save one page on its own",
        body: "Each page has its own buttons. Rotate it in quarter turns, or extract it as a separate PDF.",
        image: { src: "/web-tools/pdf-pages.webp", width: 2240, height: 1260 },
        alt: "A price list turned by 90 degrees, with the button Extract as single PDF selected.",
        art: {
          src: "/web-tools/art/pdf-pages.webp",
          credit: "Alexandre Calame, Lake Lucerne, 1851",
        },
      },
    ],
  },
  {
    id: "helvety-power-platform-configurator",
    slug: "helvety-power-platform-configurator",
    name: "Power Platform Configurator",
    seoTitle: "Power Platform Configurator for Chrome & Edge",
    tagline: "Chrome & Edge extension for Power Automate and Power Apps",
    shortDescription: `${POWER_PLATFORM_CONFIGURATOR.publicSummary} Install from the Chrome Web Store.`,
    category: "extension",
    categoryLabel: "Browser Extension",
    runsOn: "Edge & Chrome",
    platforms: ["Google Chrome 111+", "Microsoft Edge"],
    platformTargets: [
      { id: "chrome", label: "Google Chrome 111+" },
      { id: "edge", label: "Microsoft Edge" },
    ],
    releaseDate: "2026-04-03",
    updated: "2026-12-28",
    license: "AGPL-3.0-or-later",
    primaryAction: {
      label: "Add to Chrome",
      href: POWER_PLATFORM_CONFIGURATOR.chromeWebStoreUrl,
      external: true,
    },
    githubUrl:
      "https://github.com/Helvety-by-Rubin/Chromium-Browser-Extension-Power-Platform-Tools",
    intro:
      "Choose how supported Power Automate flow and run URLs open, control the optional survey parameter, and apply visibility or enabled-state preferences to supported model-driven Power Apps record forms.",
    sections: [
      {
        heading: "How it works",
        kind: "paragraph",
        body: "In the Power Automate tab, choose Classic Designer, New Designer, or Paused and control the optional v3survey parameter. In the Power Apps tab, reveal hidden tabs, sections, and controls or enable disabled controls on supported model-driven record forms.",
      },
      {
        heading: "Scope & privacy",
        kind: "bullets",
        items: [
          "Adjusts flow and run URLs on supported Power Automate hosts while active.",
          "Paused mode disables URL rewrites while keeping the extension installed.",
          "Power Apps helpers run only on supported model-driven record forms using the client-side Xrm API.",
          "Preferences are saved in browser extension storage and may sync through your browser account; no data is sent to Helvety servers.",
        ],
      },
    ],
    features: [
      "Classic Designer, New Designer, or Paused mode for Power Automate",
      "Control optional v3survey prompt parameter",
      "Reveal hidden tabs, sections, and controls on model-driven Power Apps forms",
      "Enable disabled controls exposed by the Power Apps Xrm Client API",
      "Preferences stored in your browser, never on Helvety servers",
      "Works in Google Chrome 111+ and Chromium-based Microsoft Edge",
      "Free with published source on GitHub",
    ],
    requirements: [
      "Google Chrome 111+ or Chromium-based Microsoft Edge",
      "Access to a supported Power Automate flow/run page or model-driven Power Apps record form",
    ],
    installationSteps: [
      {
        title: "Install from the Chrome Web Store",
        description:
          "Click Add to Chrome on this page to open the official Chrome Web Store listing, then install and optionally pin it to your toolbar.",
      },
      {
        title: "Install in Microsoft Edge",
        description:
          'Open edge://extensions, enable "Allow extensions from other stores" (if permitted by policy), and install from the same Chrome Web Store listing.',
      },
      {
        title: "Configure preferences",
        description:
          "Use the Power Automate tab to select Classic Designer, New Designer, or Paused, and the Power Apps tab on model-driven record forms.",
      },
    ],
    targetAudience: [
      "Power Automate authors",
      "Power Apps model-driven app makers",
      "Microsoft 365 & Power Platform admins",
    ],
    shareImage: {
      src: "/power-platform-configurator/share.png",
      alt: "Power Platform Configurator over a flow in Power Automate, with New Designer selected.",
    },
    tour: [
      {
        id: "designer",
        label: "Flow designer",
        heading: "Open flows in the designer you want",
        body: "Pick Classic Designer or New Designer once. Flow and run links then open that way, and the flow in front of you reloads right away.",
        image: {
          src: "/power-platform-configurator/designer.webp",
          width: 2240,
          height: 1260,
        },
        alt: "Choosing New Designer in the extension while a flow is open in the classic designer. The flow reloads in the new designer, and v3 in the address changes from false to true.",
        video: "/power-platform-configurator/designer.mp4",
        art: {
          src: "/power-platform-configurator/art/designer.webp",
          credit: "Giovanni Segantini, Ploughing, 1890",
        },
      },
      {
        id: "survey",
        label: "Survey prompt",
        heading: "Keep the survey out of your way",
        body: "Microsoft can show a short survey in the classic designer. The extension turns it off in the link, unless you choose to show it.",
        image: {
          src: "/power-platform-configurator/survey.webp",
          width: 2240,
          height: 1260,
        },
        alt: "The survey prompt setting with Hide selected, over a flow in the classic designer.",
        art: {
          src: "/power-platform-configurator/art/survey.webp",
          credit:
            "Giovanni Segantini, Evening (Grazing, Alla stanga), 1886–1888",
        },
      },
      {
        id: "paused",
        label: "Paused",
        heading: "Pause it at any time",
        body: "Choose Paused and links open the way Power Automate sets them. The extension stays installed for when you need it again.",
        image: {
          src: "/power-platform-configurator/paused.webp",
          width: 2240,
          height: 1260,
        },
        alt: "The extension set to Paused, over the list of flows in Power Automate.",
        art: {
          src: "/power-platform-configurator/art/paused.webp",
          credit: "Giovanni Segantini, The Pumpkin Harvest, 1897",
        },
      },
      {
        id: "power-apps",
        label: "Power Apps",
        heading: "See the hidden parts of a form",
        body: "In model-driven apps, show hidden tabs, sections and controls, or enable disabled ones. This changes only what you see in the browser; the security rules on the server still apply.",
        image: {
          src: "/power-platform-configurator/power-apps.webp",
          width: 2240,
          height: 1260,
        },
        alt: "The Power Apps tab of the extension with Reveal hidden elements selected.",
        art: {
          src: "/power-platform-configurator/art/power-apps.webp",
          credit: "Giovanni Segantini, The Sheepshearing, 1883–1884",
        },
      },
    ],
  },
  {
    id: "helvety-spo-explorer",
    slug: "helvety-spo-explorer",
    name: "SPO Explorer",
    seoTitle: "SPO Explorer: SharePoint Online Site Switcher",
    tagline: "SharePoint Online site switcher for Microsoft 365",
    shortDescription:
      "Jump between SharePoint sites from the header. Favorites and settings stay on your device.",
    category: "microsoft-365",
    categoryLabel: "Microsoft 365",
    runsOn: "SharePoint Online",
    platforms: ["SharePoint Online", "Microsoft 365"],
    platformTargets: [
      { id: "sharepoint", label: "SharePoint Online (Microsoft 365)" },
    ],
    releaseDate: "2025-10-05",
    updated: "2026-12-28",
    license: "AGPL-3.0-or-later",
    primaryAction: {
      label: "Download .sppkg",
      href: "/solutions/api/packages/spo-explorer/download",
      external: true,
    },
    releasePackage: {
      id: "spo-explorer",
      file: "helvety-spo-explorer-{version}.sppkg",
    },
    githubUrl: "https://github.com/Helvety-by-Rubin/SharePoint-Online-Explorer",
    intro:
      "SPO Explorer adds a fast site switcher to modern SharePoint Online pages so users can jump to any site they already have access to without hunting through admin hubs. IT deploys it once in the tenant App Catalog.",
    sections: [
      {
        heading: "Deployment & permissions",
        kind: "paragraph",
        body: "Free, with published source on GitHub under AGPL-3.0-or-later. Tenant-deployed via the SharePoint App Catalog. End users only see sites they already have Microsoft 365 permissions for, and no separate Helvety account exists.",
      },
      {
        heading: "Day-to-day workflow",
        kind: "bullets",
        items: [
          "Browse up to 500 accessible SharePoint sites directly from the header control.",
          "Search by title, description, or URL with highlighted matches.",
          "Pin favorites for one-click access from the dropdown menu.",
          "Adapts automatically to SharePoint light and dark themes.",
        ],
      },
    ],
    features: [
      "Loads the SharePoint sites you already have access to",
      "Instant search with highlighted matches",
      "Favorites management & quick access dropdown",
      "Customizable settings panel",
      "SharePoint light & dark theme awareness",
      "Local caching so repeat searches stay fast",
      "Full keyboard navigation & accessibility",
      "Single tenant-wide SharePoint App Catalog deployment",
    ],
    requirements: [
      "SharePoint Online (Microsoft 365)",
      "SharePoint Administrator role for tenant App Catalog installation",
    ],
    installationSteps: [
      {
        title: "Download the .sppkg package",
        description:
          "Click Download .sppkg on this page to download the latest helvety-spo-explorer package.",
      },
      {
        title: "Open your tenant App Catalog",
        description:
          "Sign in as a SharePoint Administrator and open your organization's tenant App Catalog.",
      },
      {
        title: "Upload and deploy",
        description:
          "Upload the .sppkg file to Apps for SharePoint, deploy it, and enable it tenant-wide for all sites.",
      },
      {
        title: "Allow propagation",
        description:
          "Wait up to 20 minutes for the Tenant Wide Extensions list to propagate across modern SharePoint sites.",
      },
    ],
    targetAudience: [
      "SharePoint administrators",
      "IT departments",
      "Microsoft 365 end users",
    ],
    shareImage: {
      src: "/spo-explorer/share.png",
      alt: "SPO Explorer on a SharePoint site, with the favorites menu open.",
    },
    tour: [
      {
        id: "sites",
        label: "Sites",
        heading: "Switch sites from any page",
        body: "Open the panel from the header, type a few letters and go to the site. Star the ones you use often, and they wait for you in the menu.",
        image: { src: "/spo-explorer/sites.webp", width: 2240, height: 1260 },
        alt: "Searching for Style Studio in the SPO Explorer panel, adding it to the favorites, opening the site, and finding it in the favorites menu.",
        video: "/spo-explorer/sites.mp4",
        art: {
          src: "/spo-explorer/art/sites.webp",
          credit: "Ferdinand Hodler, Lake Brienz from Breitlauenen, 1906",
        },
      },
      {
        id: "search",
        label: "Search",
        heading: "Find a site as you type",
        body: "The list gets shorter with every letter, and matches are highlighted. Search looks at the title, the description and the address of each site.",
        image: { src: "/spo-explorer/search.webp", width: 2240, height: 1260 },
        alt: "The word plan in the search field, highlighted in two results: Project Neon, found by its description, and Merchandise Planning.",
        art: {
          src: "/spo-explorer/art/search.webp",
          credit: "Ferdinand Hodler, Mountain Peak in the Morning, c. 1915",
        },
      },
      {
        id: "favorites",
        label: "Favorites",
        heading: "Keep your sites in one menu",
        body: "Click the arrow next to the button to see your favorites, without opening the panel. They are saved in your browser, not on a Helvety server.",
        image: {
          src: "/spo-explorer/favorites.webp",
          width: 2240,
          height: 1260,
        },
        alt: "The favorites menu on a SharePoint site, with Engineering, Intranet, People & Culture, Project Neon, and UX & Design.",
        art: {
          src: "/spo-explorer/art/favorites.webp",
          credit: "Ferdinand Hodler, Les Dents Blanches, 1916",
        },
      },
      {
        id: "settings",
        label: "Settings",
        heading: "Show what helps you",
        body: "Add the address or the description to each site in the list, and choose if sites open in a new tab.",
        image: {
          src: "/spo-explorer/settings.webp",
          width: 2240,
          height: 1260,
        },
        alt: "The Settings tab with switches for the full URL, the partial URL, the description, and opening sites in a new tab.",
        art: {
          src: "/spo-explorer/art/settings.webp",
          credit: "Ferdinand Hodler, Dents du Midi from Champéry",
        },
      },
      {
        id: "dark",
        label: "Dark theme",
        heading: "Matches the site you are on",
        body: "SPO Explorer takes its colors from the SharePoint theme of each site, light or dark.",
        image: { src: "/spo-explorer/dark.webp", width: 2240, height: 1260 },
        alt: "The SPO Explorer panel in dark colors on the Engineering site, which uses a dark SharePoint theme.",
        art: {
          src: "/spo-explorer/art/dark.webp",
          credit: "Ferdinand Hodler, Landscape in the Swiss Alps",
        },
      },
    ],
  },
];

export function getAllProducts(): readonly Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProduct(): Product | undefined {
  return PRODUCTS.find((p) => p.featured);
}
