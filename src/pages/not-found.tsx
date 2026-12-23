import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-md">
          <p className="font-mono text-6xl md:text-7xl font-bold text-primary mb-4">404</p>
          <h1 className="text-2xl md:text-3xl font-bold mb-3">
            Página não encontrada
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            O endereço que você procurou não existe ou foi movido.
          </p>
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para o Início
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
