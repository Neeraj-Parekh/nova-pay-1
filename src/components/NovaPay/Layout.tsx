import { ReactNode } from "react";
import Navigation from "./Navigation";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            💙 NovaPay — Your friendly neighborhood bank
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Demo environment for testing purposes only
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
