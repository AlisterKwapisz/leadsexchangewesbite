import { cn } from "@/lib/utils";

interface MetallicTextProps {
  children: React.ReactNode;
  className?: string;
}

export const MetallicText = ({ children, className }: MetallicTextProps) => {
  return (
    <span 
      className={cn(
        "relative bg-gradient-to-br from-blue-200 via-blue-400 to-blue-600 bg-clip-text text-transparent",
        "after:absolute after:inset-0 after:bg-gradient-to-br after:from-white/40 after:via-transparent after:to-transparent",
        "after:bg-clip-text after:text-transparent after:animate-pulse",
        "font-bold",
        className
      )}
      style={{
        textShadow: "0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3)",
      }}
    >
      {children}
    </span>
  );
};

