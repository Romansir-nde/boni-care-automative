import { Wrench } from "lucide-react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ className = "", size = "md" }: LogoProps) => {
  const sizes = {
    sm: { icon: 20, text: "text-xl" },
    md: { icon: 28, text: "text-2xl" },
    lg: { icon: 40, text: "text-4xl" },
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="bg-primary rounded-lg p-2 transform rotate-12">
          <Wrench className="text-primary-foreground" size={sizes[size].icon} />
        </div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-secondary rounded-full border-2 border-background" />
      </div>
      <div className={`font-display font-bold ${sizes[size].text} tracking-tight`}>
        <span className="text-primary">BONI</span>
        <span className="text-secondary">CARE</span>
      </div>
    </div>
  );
};

export default Logo;
