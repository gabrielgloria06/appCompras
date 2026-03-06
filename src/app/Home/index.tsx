import { Image, View } from "react-native";
import Input from "../components/input";
import Button from "../components/button";

export default function Home() {
  return (
    <View className="flex-1 items-center mt-32 gap-6 px-12">
      <Image
        source={require("@/assets/sacolascompras.png")}
        className="size-24"
      />
      <Input placeholder="Adicione um item que deseja comprar" />
      <Button title="Adicionar" />
    </View>
  );
}
