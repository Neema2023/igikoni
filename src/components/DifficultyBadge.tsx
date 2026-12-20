const styles = {
  Easy: "bg-mint text-leaf-deep",
  Medium: "bg-sun-soft text-ink",
  Hard: "bg-chili-soft text-chili",
} as const;

export default function DifficultyBadge({ difficulty }: { difficulty: keyof typeof styles }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${styles[difficulty]}`}>{difficulty}</span>;
}
