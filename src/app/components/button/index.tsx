import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

type ButtonProps = TouchableOpacityProps & {
  title: string;
  isActive?: boolean;
};

export default function Button({ title, isActive, ...rest }: ButtonProps) {
  return (
    <TouchableOpacity
     {...rest}
     activeOpacity={0.5}
     className="bg-orange-400 w-full h-12 rounded items-center justify-center"
    >

      <Text className="color-white font-bold">{title}</Text>

    </TouchableOpacity>
  );
}
