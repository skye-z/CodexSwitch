import { Switch } from "@/components/ui/switch";
import type { FeatureItem as FeatureItemType } from "@/lib/types";

interface FeatureItemProps {
  feature: FeatureItemType;
  dirty: boolean;
  onToggle: (key: string, value: boolean) => void;
}

export function FeatureItem({ feature, dirty, onToggle }: FeatureItemProps) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-2 rounded-[12px] border border-white/8 bg-[#111a26] px-2.5 py-2.5">
      <div className={`min-w-0 ${feature.description ? "" : "flex min-h-[24px] items-center"}`}>
        <div className={`flex items-center gap-1.5 ${feature.description ? "mb-0.5" : ""}`}>
          <h3
            className={`truncate text-[12px] font-semibold ${
              dirty ? "text-[var(--accent)]" : "text-[var(--foreground)]"
            }`}
          >
            {feature.label}
          </h3>
        </div>
        {feature.description ? (
          <p className="text-[10px] leading-[1.45] text-[var(--muted)]">{feature.description}</p>
        ) : null}
      </div>
      <div className={`flex ${feature.description ? "items-start pt-0.5" : "items-center"}`}>
        <Switch checked={feature.value} onCheckedChange={(checked) => onToggle(feature.key, checked)} />
      </div>
    </div>
  );
}
