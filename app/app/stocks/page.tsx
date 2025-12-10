import ContentContainer from "@/app/_components/common/ContentContainer";
import ContentTitle from "@/app/_components/common/ContentTitle";
import StockTable from "@/app/_components/display/StockTable";
import { getStocks } from "./data";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { AppButton } from "@/components/ui/button";
import Link from "next/link";

export default function Page() {
  const stocks = getStocks();

  return (
    <ContentContainer>
      <ContentTitle
        title="Stocks"
        description="Toutes les informations concernants votre stocks."
      />
      <div className="lg:flex lg:justify-between lg:items-center mt-2">
        <form action="" className="mt-3 lg:mt-0 min-w-[50%]">
          <div className="relative">
            <Search
              size="16"
              color="var(--color-black)"
              className="absolute top-[50%] translate-y-[-50%] left-2"
            />
            <Input
              placeholder="Rechercher par designation ou fournisseur..."
              className="pl-8"
            />
          </div>
        </form>
        <Link href="stocks/add">
          <AppButton className="mt-3 lg:mt-0">
            <Plus />
            Nouveau Stock
          </AppButton>
        </Link>
      </div>
      <StockTable className="mt-3" data={stocks} />
    </ContentContainer>
  );
}
