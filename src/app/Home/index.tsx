import { FilterStatus } from "@/types/FilterStatus";
import { Image, Text, TouchableOpacity, View } from "react-native";
import Button from "../components/button";
import Filter from "../components/filter";
import Input from "../components/input";


const FILTER_STATUS: FilterStatus[] = [FilterStatus.DONE, FilterStatus.PENDING]

export default function Home() {
  return (
    <View className="flex-1 items-center mt-24 gap-6">
      
      <Image
        source={require("@/assets/sacolascompras.png")}
        className="size-24"
      />

      <View className="items-center w-full px-12 gap-4">
        <Input placeholder="Adicione um item que deseja comprar" />
        <Button title="Adicionar" />
      </View>

      <View className="flex-1 bg-zinc-200 w-full rounded-t-[30px] px-5 pt-5">
        <View className="flex-row gap-6 border-b-2 items-center border-neutral-400 pb-2" >
          {FILTER_STATUS.map((status)=> (
            <Filter key={status} status={status} isActive/>
          ))}
          <TouchableOpacity className="ml-auto">
            <Text className="text-[16px]">Limpar</Text>
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
}