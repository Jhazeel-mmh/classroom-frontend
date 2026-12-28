import { Label } from "@/components/ui/label";
import { PropsWithChildren } from "react";

export const FormField = ({ label, htmlFor, error, children }: PropsWithChildren<{ label: string; htmlFor?: string; error?: string }>) => (
  <div className="grid gap-2">
    <Label htmlFor={htmlFor}>{label}</Label>
    {children}
    {error && <p className="text-sm text-destructive">{error}</p>}
  </div>
);
