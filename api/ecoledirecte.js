
export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Méthode non autorisée."
    });
  }

  return res.status(503).json({
    success: false,
    mode: "not_configured",
    service: "EcoleDirecte",
    message:
      "La connexion EcoleDirecte n'est pas encore activée. " +
      "Une intégration officiellement autorisée est nécessaire."
  });
}
