export const teethDiagnostic =  [
  {
    patient: 3,
    diagnostics: [
      {
        teeth: 12,
        diagnostic: "Malposition des dents",
        treatement: {
          name: "Rectification",
          status: "Pending",
        },
        note: ""
      },
      {
        teeth: 14,
        diagnostic: "Malposition des dents",
        treatement: {
          name: "Rectification",
          status: "Pending"
        },
        note: ""
      }
    ],
    isDiagnosticated: true,
    isTreatementFinish: true
  },
  {
    patient: 6,
    diagnostics: [
      {
        teeth: 34,
        diagnostic: "Carie dentaire",
        treatement: {
          name: "Rectification",
          status: "Finished"
        },
        note: ""
      }
    ],
    isDiagnosticated: true,
    isTreatementFinish: false
  }
]