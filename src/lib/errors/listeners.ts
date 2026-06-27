export function initializeGlobalErrorListeners() {
  if (typeof window === "undefined") {
    return;
  }

  window.addEventListener("error", (event) => {
    console.error("Global JS error:", event.error ?? event.message);
  });

  window.addEventListener("unhandledrejection", (event) => {
    console.error("Unhandled promise rejection:", event.reason);
  });
}
