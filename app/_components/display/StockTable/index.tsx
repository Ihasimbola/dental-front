import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AppText from "../AppText";
import { Pen, Trash2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type Stock = {
  id: number | string;
  designation: string;
  fournisseur: string;
  quantity: number;
  price: number;
};

interface Props {
  data: Stock[];
  className?: string;
}

function StockTable({ data, className }: Props) {
  return (
    <Table className={cn(className)}>
      <TableHeader>
        <TableRow>
          <TableHead>
            <AppText weight="bold" size="md">
              Designation
            </AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold" size="md">
              Fournisseur
            </AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold" size="md">
              Quatité
            </AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold" size="md">
              Prix d' achat
            </AppText>
          </TableHead>
          <TableHead>
            <AppText weight="bold" size="md">
              Action
            </AppText>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((stock, idx) => (
          <TableRow key={"stock-" + idx}>
            <TableCell>
              <AppText>{stock.designation}</AppText>
            </TableCell>
            <TableCell>
              <AppText>{stock.fournisseur}</AppText>
            </TableCell>
            <TableCell>
              <AppText>{stock.quantity}</AppText>
            </TableCell>
            <TableCell>
              <AppText>{stock.price}</AppText>
            </TableCell>
            <TableCell className="flex gap-4 items-center justify-start">
              <Link href={`stocks/edit/${stock.id}`}>
                <Pen color="var(--color-primary)" size="16" />
              </Link>
              <Link href={`stocks/delete/${stock.id}`}>
                <Trash2 color="var(--color-red)" size="16" />
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default StockTable;
