interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  accent?: "green" | "blue" | "amber";
  icon?: React.ReactNode;
}

export function StatCard({
  label,
  value,
  delta,
  accent = "blue",
  icon,
}: StatCardProps) {
  const accentColor = {
    green: "text-green-400",
    blue: "text-blue-400",
    amber: "text-amber-400",
  }[accent];

  return (
    <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/30 rounded-lg p-6 transition group hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10">
      <div className="flex items-start justify-between mb-4">
        <p className="text-xs text-gray-300 uppercase tracking-widest font-bold">
          {label}
        </p>
        {icon && <div className="text-2xl opacity-70 group-hover:opacity-100 transition">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-3">
        <p className="text-4xl font-bold font-mono bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">{value}</p>
        {delta && <p className="text-sm text-green-400 font-semibold">{delta}</p>}
      </div>
    </div>
  );
}
