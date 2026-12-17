// Spark's appearance, applied before the first paint so a dark setting never flashes paper.
// The root layout inlines this (next/script, beforeInteractive); it only acts on the cover page, the PRD, /spark pages, sign-up and the email previews.
// ToolSurface (components/spark/appearance.tsx) keeps it up to date after that. Keep the two in step.

export const THEME_KEY = "spark.theme"

export const appearanceScript = `(function(){try{var p=location.pathname;if(p!=="/"&&!p.startsWith("/prd")&&!p.startsWith("/spark")&&!p.startsWith("/signup")&&!p.startsWith("/emails"))return;var t=localStorage.getItem("${THEME_KEY}");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var h=document.documentElement;h.dataset.surface="tool";if(d)h.dataset.theme="dark";h.style.colorScheme=d?"dark":"light"}catch(e){}})()`
