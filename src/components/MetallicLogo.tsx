import { Bot } from "lucide-react";

export const MetallicLogo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        {/* Metallic bot icon */}
        <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 via-blue-600 to-blue-800 flex items-center justify-center shadow-lg icon-glint">
          {/* Shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent rounded-xl opacity-60"></div>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-blue-500/30 rounded-xl blur-lg"></div>
          {/* Icon */}
          <Bot className="w-6 h-6 text-white relative z-10" strokeWidth={2.5} />
        </div>
        {/* Sparkle effect */}
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
      </div>
      {/* Text with metallic gradient */}
      <span 
        className="text-xl font-bold bg-gradient-to-br from-blue-300 via-blue-500 to-blue-700 bg-clip-text text-transparent"
        style={{
          textShadow: "0 0 20px rgba(59, 130, 246, 0.5)",
        }}
      >
        BFYautomation
      </span>
    </div>
  );
};

