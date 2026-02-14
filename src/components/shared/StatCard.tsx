import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
}

const StatCard = ({ title, value, change, changeType = "neutral", icon: Icon }: StatCardProps) => {
  const changeColors = {
    positive: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30",
    negative: "text-red-600 bg-red-50 dark:bg-red-900/30",
    neutral: "text-muted-foreground bg-muted",
  };

  return (
    <div className="card-elegant p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {change && (
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${changeColors[changeType]}`}>
            {change}
          </span>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-muted-foreground mb-1">
        {title}
      </h3>
      <p className="text-2xl lg:text-3xl font-bold text-foreground">
        {value}
      </p>
    </div>
  );
};

export default StatCard;
