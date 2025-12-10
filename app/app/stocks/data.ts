import type { Stock } from "@/app/_components/display/StockTable";

export const stocks: Stock[] = [
  {
    id: "1",
    designation: "Turboflex light - Boite de 2 cartouches de 20ml + 12 ambouts melangeur",
    fournisseur: "R&S",
    quantity: 10,
    price: 100000
  },
  {
    id: "2",
    designation: "Alginate Hydrogum 5 - Sachet de 453g",
    fournisseur: "ZHERMACK",
    quantity: 8,
    price: 50000
  },
  {
    id: "3",
    designation: "Cortisomol SP en pouder - Pot de 20g",
    fournisseur: "R&S",
    quantity: 14,
    price: 150000
  },
  {
    id: "4",
    designation: "Orotol plus - Flacon de 2.5L",
    fournisseur: "DURR DENTAL",
    quantity: 5,
    price: 200000
  },
  {
    id: "5",
    designation: "MD555 cleaner organic - Bidon de 2.5L",
    fournisseur: "DURR DENTAL",
    quantity: 3,
    price: 167850
  },
  {
    id: "6",
    designation: "Proclean - Bidon de 5L",
    fournisseur: "GAMASONIC",
    quantity: 2,
    price: 45000
  },
  {
    id: "7",
    designation: "DPH-21 - Bidon de 5L",
    fournisseur: "GAMASONIC",
    quantity: 1,
    price: 23567
  },
  {
    id: "8",
    designation: "Dento Viractis DV 77 surface - Bidon de 5L",
    fournisseur: "DENTO-VIRACTIS",
    quantity: 2,
    price: 127850
  },
  {
    id: "9",
    designation: "Adhesif universel unibond - Flacon de 5ml",
    fournisseur: "R&S",
    quantity: 12,
    price: 12500
  },
  {
    id: "10",
    designation: "Fuji plus - Coffret de 50 capsules",
    fournisseur: "R&S",
    quantity: 35,
    price: 50000
  },
  {
    id: "11",
    designation: "Occlufast rock - coffret",
    fournisseur: "ZHERMACK",
    quantity: 18,
    price: 35750
  },
]

export function getStocks() {
  return stocks;
}

export function getStockById(id: string) {
  return stocks.find((stock, idx) => stock.id === id);
}