import { TextInput, TextInputProps } from "react-native";

type InputProps = TextInputProps;

export default function Input({ ...rest }: TextInputProps) {
  return (
    <TextInput
      {...rest}
      className="w-full h-12 border border-gray-300 rounded px-4"
    />
  );
}
