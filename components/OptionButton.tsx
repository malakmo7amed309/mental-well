import { motion } from "framer-motion";
import { Check } from "lucide-react";

type Props = {
  text: string;
  onClick: () => void;
  selected?: boolean;
};

export default function OptionButton({ text, onClick, selected }: Props) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.015 }}
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left font-medium transition-colors
        ${selected ? "border-[#2f7d6b] bg-[#2f7d6b]/10 text-[#1f3a33]" : "border-gray-200 bg-white text-gray-700 hover:border-[#2f7d6b]/50"}`}
    >
      <span>{text}</span>
      <span className={`grid h-6 w-6 place-items-center rounded-full border ${selected ? "border-[#2f7d6b] bg-[#2f7d6b] text-white" : "border-gray-300"}`}>
        {selected && <Check size={14} />}
      </span>
    </motion.button>
  );
}
