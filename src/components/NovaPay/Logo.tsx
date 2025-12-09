interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const Logo = ({ size = "md", showText = true }: LogoProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="flex items-center gap-3">
      {/* Glowing N Logo */}
      <div
        className={`${sizeClasses[size]} relative flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 animate-glow-pulse`}
      >
        <span className="font-bold text-primary-foreground glow-text text-lg">
          N
        </span>
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full border border-primary/30" />
      </div>
      
      {showText && (
        <span className={`font-semibold ${textSizes[size]} tracking-tight`}>
          Nova<span className="text-primary glow-text">Pay</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
