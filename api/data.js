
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
    demo: true,

    student: {
      firstName: "Élève",
      lastName: "Invité",
      class: "Classe de démonstration"
    },

    average: 14.2,

    notes: [
      {
        subject: "Mathématiques",
        grade: 16,
        outOf: 20,
        coefficient: 2,
        date: "16/12/2026"
      },
      {
        subject: "Français",
        grade: 14,
        outOf: 20,
        coefficient: 1,
        date: "15/12/2026"
      },
      {
        subject: "Histoire-Géographie",
        grade: 17,
        outOf: 20,
        coefficient: 2,
        date: "12/12/2026"
      },
      {
        subject: "Anglais",
        grade: 12,
        outOf: 20,
        coefficient: 1,
        date: "10/12/2026"
      },
      {
        subject: "SVT",
        grade: 15,
        outOf: 20,
        coefficient: 1,
        date: "08/12/2026"
      },
      {
        subject: "Physique-Chimie",
        grade: 11,
        outOf: 20,
        coefficient: 2,
        date: "05/12/2026"
      }
    ],

    timetable: [
      {
        time: "08:00 - 09:00",
        subject: "Mathématiques",
        teacher: "M. Martin",
        room: "203"
      },
      {
        time: "09:00 - 10:00",
        subject: "Français",
        teacher: "Mme Dupont",
        room: "105"
      },
      {
        time: "10:15 - 11:15",
        subject: "Histoire-Géographie",
        teacher: "M. Bernard",
        room: "201"
      },
      {
        time: "11:15 - 12:15",
        subject: "Anglais",
        teacher: "Mme Smith",
        room: "108"
      },
      {
        time: "13:30 - 14:30",
        subject: "SVT",
        teacher: "Mme Leroy",
        room: "Laboratoire"
      }
    ],

    homework: [
      {
        subject: "Mathématiques",
        description: "Exercices 12 à 18, page 74",
        date: "21/12/2026"
      },
      {
        subject: "Français",
        description: "Lire le chapitre 5",
        date: "21/12/2026"
      },
      {
        subject: "Histoire-Géographie",
        description: "Réviser la leçon sur les territoires",
        date: "22/12/2026"
      },
      {
        subject: "Anglais",
        description: "Préparer une présentation orale",
        date: "23/12/2026"
      }
    ],

    schoolLife: [
      {
        type: "Absence",
        date: "09/12/2026",
        description: "Absence de démonstration"
      },
      {
        type: "Retard",
        date: "02/12/2026",
        description: "Retard de démonstration"
      },
      {
        type: "Punition",
        date: "25/11/2026",
        description: "Élément fictif"
      }
    ],

    messages: [
      {
        sender: "Administration",
        subject: "Bienvenue dans la démonstration",
        date: "16/12/2026"
      },
      {
        sender: "Vie scolaire",
        subject: "Information générale",
        date: "14/12/2026"
      }
    ],

    evaluations: [
      {
        subject: "Mathématiques",
        description: "Contrôle sur les fractions",
        date: "22/12/2026"
      },
      {
        subject: "Anglais",
        description: "Évaluation de vocabulaire",
        date: "05/01/2027"
      }
    ]
  });
};
