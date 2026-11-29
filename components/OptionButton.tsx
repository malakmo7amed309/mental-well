import { motion } from "framer-motion";

type Props = {
  text: string;
  onClick: () => void;
  selected?: boolean;
};

export default function OptionButton({ text, onClick, selected }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`w-full p-3 rounded-xl border transition
        ${
          selected
            ? "bg-green-100 border-green-500"
            : "bg-white border-gray-300"
        }
      `}
    >
      ○ {text}
    </motion.button>
  );
}