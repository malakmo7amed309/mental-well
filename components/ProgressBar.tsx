export default function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 transition-all duration-300"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}