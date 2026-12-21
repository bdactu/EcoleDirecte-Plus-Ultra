
"use strict";

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      error: "Méthode non autorisée."
    });
  }

  return res.status(200).json({
    success: true,
    authenticated: false,
    provider: "EcoleDirecte",
    session: null,
    message:
      "Aucune session EcoleDirecte n'est configurée."
  });
};
