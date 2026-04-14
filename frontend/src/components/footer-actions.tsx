import { RotateCcw, Save } from "lucide-react";

import { Button } from "@/components/ui/button";

interface FooterActionsProps {
  isApplying: boolean;
  dirty: boolean;
  labels: {
    reset: string;
    apply: string;
    applying: string;
  };
  onReset: () => void;
  onApply: () => void;
}

export function FooterActions({ isApplying, dirty, labels, onReset, onApply }: FooterActionsProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Button className="tracking-tight" size="sm" style={{ fontSize: "12px" }} variant="secondary" onClick={onReset}>
        <RotateCcw className="mr-1 h-3 w-3" />
        {labels.reset}
      </Button>
      <Button className="tracking-tight" size="sm" style={{ fontSize: "12px" }} disabled={!dirty || isApplying} onClick={onApply}>
        <Save className="mr-1 h-3 w-3" />
        {isApplying ? labels.applying : labels.apply}
      </Button>
    </div>
  );
}
