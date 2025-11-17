import Image from "next/image";
import AppText from "./_components/display/AppText";
import { AppButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, PlusIcon } from "lucide-react";
import AppLogo from "./_components/icons/AppLogo";

export default function Home() {
  return (
    <div className="mx-8">
      <AppText className="" size="2xl" color="black" weight="thin">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorum nam
        vitae ex rerum voluptate porro unde architecto, tenetur, id velit, sequi
        numquam earum quam voluptates nemo suscipit? Fugiat, esse ducimus?
      </AppText>

      <div className="flex gap-4">
        <AppButton>My primary</AppButton>
        <AppButton variant="secondary">
          <PlusIcon />
          <AppText color="white">My secondary</AppText>
        </AppButton>
        <AppButton variant="outline">My outline</AppButton>
        <AppButton variant="destructive">My primary</AppButton>
      </div>
      <div>
        <Input />
        <AppLogo width={40} />
      </div>
    </div>
  );
}
