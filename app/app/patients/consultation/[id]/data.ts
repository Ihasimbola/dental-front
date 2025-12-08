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

const reglements: {
  id: number;
  patientId: number;
  paymentDate: Date;
  amount: number;
  status: "PAID" | "UNPAID";
  motif: string;
  reference: string;
}[] = [
  {
    id: 1,
    patientId: 3,
    paymentDate: new Date(),
    amount: 1000,
    status: "PAID",
    motif: "Paiement de la facture",
    reference: "REF123456"
  },
  {
    id: 2,
    paymentDate: new Date(),
    patientId: 3,
    amount: 300,
    status: "PAID",
    motif: "Paiement de la facture",
    reference: "REF123456"
  },
  {
    id: 3,
    patientId: 3,
    paymentDate: new Date(),
    amount: 500,
    status: "UNPAID",
    motif: "Paiement de la facture",
    reference: "REF123456"
  },
  {
    id: 4,
    paymentDate: new Date(),
    patientId: 6,
    amount: 500,
    status: "UNPAID",
    motif: "Paiement de la facture",
    reference: "REF123456"
  },
  {
    id: 5,
    patientId: 6,
    paymentDate: new Date(),
    amount: 500,
    status: "UNPAID",
    motif: "Paiement de la facture",
    reference: "REF123456"
  }
]

export const getDiagnostic = (id: number) => {
  return dbDiag.find((diag) => diag.id === id);
}

export const getReglement = (id?: number) => {
  if(id) {
    return reglements.filter((reglement) => reglement.patientId === id );
  }
  return reglements;
}

export function getReglementById(id: number) {
  return reglements.find((reglement) => reglement.id === id);
}