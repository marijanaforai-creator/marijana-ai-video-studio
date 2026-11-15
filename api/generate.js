export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!process.env.VIDEO_PROVIDER_API_KEY || !process.env.VIDEO_PROVIDER_ENDPOINT) {
    return res.status(503).json({
      error: "AI video generation is not configured.",
      next_step: "Add VIDEO_PROVIDER_API_KEY and VIDEO_PROVIDER_ENDPOINT as server-side environment variables after choosing a provider and model."
    });
  }
  return res.status(501).json({
    error: "Provider adapter is not yet enabled.",
    next_step: "The selected provider's exact request and polling format must be implemented and tested before generation is enabled."
  });
}