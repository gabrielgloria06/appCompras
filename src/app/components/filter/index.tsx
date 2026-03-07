import { FilterStatus } from "@/types/FilterStatus";
import {TouchableOpacity, Text, TouchableOpacityProps } from "react-native";

type Props = TouchableOpacityProps & {
    isActive?: boolean;
    status: FilterStatus;
}


export default function Filter({isActive, status, ...rest}: Props){
      return (
         <TouchableOpacity>
            <Text>
                {status === FilterStatus.DONE? "Comprados" : "Pendentes" }
            </Text>
         </TouchableOpacity>
      )

}