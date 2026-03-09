import { FilterStatus } from "@/types/FilterStatus";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import StatusIcon from "../statusIcon";

type Props = TouchableOpacityProps & {
  isActive?: boolean;
  status: FilterStatus;
};

export default function Filter({ isActive, status, ...rest }: Props) {
  return (
    <TouchableOpacity
      {...rest}
      style={{ opacity: isActive ? 1 : 0.5 }}
      className="flex-row gap-3 items-center"
    >
      <StatusIcon status={status} />

      <Text className="font-bold text-lg">
        {status === FilterStatus.DONE ? "Comprados" : "Pendentes"}
      </Text>
    </TouchableOpacity>
  );
}
