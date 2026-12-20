
module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée"
    });
  }

  return res.status(200).json({
    success: true,
    application: "EcoleDirecte Plus Ultra",
    version: "1.1.0",
    mode: "demo",
    apiConnected: false,
    message: "Serveur Ultra opérationnel"
  });
};
