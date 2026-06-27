export function getAuthConfig() {
  return {
    secret: process.env.AUTH_SECRET || "teamflow-dev-secret",
  };
}
