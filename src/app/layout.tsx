// Lembrar usa Tooltip e Sonner Shadcn

import "./globals.css";
import AppBar from "../components/ui/appBar";
import Providers from "./Providers";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="pt-BR">
      <body className={"flex flex-col h-screen antialiased"}>
        <Providers>
          <TooltipProvider>
            <AppBar />
            <div className="flex-1">
              {children}
            </div>
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
};