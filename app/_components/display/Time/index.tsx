import { Clock } from "lucide-react";
import AppText from "../AppText";

interface Props {
  time: string;
}

function Time(props: Props) {
  const { time } = props;

  return (
    <div className="flex flex-col items-center w-fit gap-2">
      <Clock />
      <AppText weight="bold" color="black">
        {time}
      </AppText>
    </div>
  );
}

export default Time;
