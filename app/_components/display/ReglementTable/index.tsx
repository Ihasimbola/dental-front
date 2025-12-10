import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import AppText from "../AppText";
import PayementStatus from "../PayementStatus";
import { Pen, Trash2 } from "lucide-react";

export type ReglementDataType = {
  id: number;
  patientId: number;
  paymentDate: Date;
  amount: number;
  status: "PAID" | "UNPAID";
  motif: string;
  reference: string;
};

interface Props {
  data: ReglementDataType[];
}

function ReglementTable(props: Props) {
  const { data } = props;

  return (
    <Table>
      <TableHeader className="bg-slate-100">
        <TableRow>
          <TableHead>
            <AppText weight="bold">Référence</AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold">Date du paiement</AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold">Motif</AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold">Montant</AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold">Status</AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold">Action</AppText>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((reglement, idx) => (
          <TableRow key={"reglement-" + idx}>
            <TableCell>
              <AppText>{reglement.reference}</AppText>
            </TableCell>
            <TableCell>
              <AppText>
                {reglement.status === "PAID"
                  ? new Date(reglement.paymentDate).toLocaleDateString(
                      "fr-FR",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )
                  : "-"}
              </AppText>
            </TableCell>
            <TableCell>
              <AppText>
                {reglement.status === "PAID" ? reglement.motif : "-"}
              </AppText>
            </TableCell>
            <TableCell>
              <AppText>
                {reglement.status === "PAID" ? reglement.amount : "-"}
              </AppText>
            </TableCell>
            <TableCell>
              {reglement.status === "PAID" ? (
                <PayementStatus label="Payé" variant="green" />
              ) : (
                <PayementStatus label="Non payé" variant="red" />
              )}
            </TableCell>
            <TableCell className="flex items-center gap-2">
              <Link
                href={`${reglement.patientId}/edit-reglement/${reglement.id}`}
              >
                <Pen size="16" color="var(--color-primary)" />
              </Link>
              <Trash2 color="red" size="16" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default ReglementTable;
