import { Image, View } from "react-native";
import Button from "../components/button";
import Input from "../components/input";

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

      <View className="flex-1 bg-zinc-200 w-full rounded-t-[30px]"></View>
    </View>
  );
}
