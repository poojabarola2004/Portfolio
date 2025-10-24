import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            © 2025 Pooja Barola | Designed with{" "}
            <Heart className="h-4 w-4 text-accent fill-accent animate-pulse" /> and AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
