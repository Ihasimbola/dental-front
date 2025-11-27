import { User } from "lucide-react";
import AppText from "../../display/AppText";

interface Props {
  firstname: string;
  lastname: string;
  age: number;
  email: string;
  phone: string;
}

function PaitentInfo(props: Props) {
  const { firstname, lastname, age, email, phone } = props;

  return (
    <div>
      <div>
        <User />
        <div>
          <AppText>{firstname}</AppText>
          <AppText>{lastname}</AppText>
        </div>
        <AppText>{`${age} ans`}</AppText>
      </div>

      <div>
        <AppText>{email}</AppText>
        <AppText>{phone}</AppText>
      </div>
    </div>
  );
}

export default PaitentInfo;
