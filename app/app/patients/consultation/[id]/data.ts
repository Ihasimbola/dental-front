export const dbDiag = [
  {
    id: 3,
     diagnostics: [
      {
        teeth: 12,
        diagnostic: "Malposition des dents",
        treatement: {
          name: "Rectification",
          status: "Pending",
        },
        note: "",
        isAbsent: false
      },
      {
        teeth: 14,
        diagnostic: "Malposition des dents",
        treatement: {
          name: "Rectification",
          status: "Pending"
        },
        note: "",
        isAbsent: false

      }
    ],
    isDiagnosticated: true,
    isTreatementFinish: false
  },
  {
    id: 6,
    diagnostics: [
      {
        teeth: 22,
        diagnostic: "Dent enlevé",
        treatement: {
          name: "Rectification",
          status: "Pending"
        },
        note: "",
        isAbsent: true
      },
      {
        teeth: 34,
        diagnostic: "Carie dentaire",
        treatement: {
          name: "Rectification",
          status: "Finished"
        },
        note: "",
        isAbsent: false

      },
    ],
    isDiagnosticated: true,
    isTreatementFinish: false
  }
];

export const getDiagnostic = (id: number) => {
  return dbDiag.find((diag) => diag.id === id);
}