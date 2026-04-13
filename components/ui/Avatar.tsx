import { IntentLevel, Channel } from "@/lib/types";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

export function Avatar({ name, size = "md" }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-amber-500",
    "bg-pink-500",
    "bg-purple-500",
    "bg-cyan-500",
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;
  const bgColor = colors[colorIndex];

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  }[size];

  return (
    <div
      className={`${bgColor} ${sizeClasses} rounded-full flex items-center justify-center font-bold text-white`}
    >
      {initials}
    </div>
  );
}

interface IntentBadgeProps {
  level: IntentLevel;
}

export function IntentBadge({ level }: IntentBadgeProps) {
  const styles = {
    high: "bg-green-500/20 text-green-300 border border-green-500/30",
    medium: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    low: "bg-gray-500/20 text-gray-300 border border-gray-500/30",
  };

  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded ${styles[level]}`}>
      {level.charAt(0).toUpperCase() + level.slice(1)} Intent
    </span>
  );
}

interface StatusBadgeProps {
  status: "active" | "qualified" | "waiting" | "paused" | "completed";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    active: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    qualified: "bg-green-500/20 text-green-300 border border-green-500/30",
    waiting: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    paused: "bg-gray-500/20 text-gray-300 border border-gray-500/30",
    completed: "bg-green-600/20 text-green-200 border border-green-600/30",
  };

  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

interface ChannelBadgeProps {
  channel: Channel;
}

export function ChannelBadge({ channel }: ChannelBadgeProps) {
  const styles = {
    email: "bg-blue-500/20 text-blue-300",
    whatsapp: "bg-green-500/20 text-green-300",
  };

  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded ${styles[channel]}`}>
      {channel.charAt(0).toUpperCase() + channel.slice(1)}
    </span>
  );
}
