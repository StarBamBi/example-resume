interface DividerProps {
  spacing?: "sm" | "md" | "lg";
  variant?: "solid" | "dashed" | "light";
}

export default function Divider({
  spacing = "md",
  variant = "solid",
}: DividerProps) {
  const spacingClass =
    spacing === "sm" ? "my-2" : spacing === "lg" ? "my-4" : "my-3";

  const variantClass =
    variant === "light"
      ? "h-px bg-gray-100"
      : variant === "dashed"
      ? "border-t border-dashed border-gray-300"
      : "h-px bg-gray-200";

  return <div className={`w-full ${spacingClass} ${variantClass}`} />;
}
