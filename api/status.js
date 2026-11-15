export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const configured = Boolean(process.env.VIDEO_PROVIDER_API_KEY && process.env.VIDEO_PROVIDER_ENDPOINT);
  res.status(200).json({
    app: "Marijana AI Video Studio",
    configured,
    provider: configured ? (process.env.VIDEO_PROVIDER_NAME || "custom") : null,
    message: configured ? "Provider credentials are present; model integration still requires validation." : "Video provider is not configured."
  });
}