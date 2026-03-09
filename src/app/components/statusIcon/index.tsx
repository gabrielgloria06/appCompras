import { FilterStatus } from "@/types/FilterStatus";
import { CircleCheck, CircleDashed } from "lucide-react-native";

export default function StatusIcon({ status }: { status: FilterStatus }) {
  return status === FilterStatus.DONE ? (
    <CircleCheck size={18} className="bg-red-400" />
  ) : (
    <CircleDashed size={18} className="bg-red-400" />
  );
}
