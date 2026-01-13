import { Button } from "@/components/ui/button";
import { ArrowRight, Server, Cpu, HardDrive } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                Enterprise IT Solutions
                <span className="block text-accent">Built for Scale</span>
              </h1>
              <p className="text-lg text-white/90 md:text-xl">
                High-performance servers, workstations, and IT infrastructure for modern businesses. 
                Cloud-native architecture meets cutting-edge hardware.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" className="gap-2">
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                View Solutions
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="flex flex-col items-center space-y-2 text-center">
                <Server className="h-8 w-8 text-accent" />
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-white/80">Enterprise Servers</div>
              </div>
              <div className="flex flex-col items-center space-y-2 text-center">
                <Cpu className="h-8 w-8 text-accent" />
                <div className="text-2xl font-bold text-white">1000+</div>
                <div className="text-sm text-white/80">Workstations</div>
              </div>
              <div className="flex flex-col items-center space-y-2 text-center">
                <HardDrive className="h-8 w-8 text-accent" />
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-sm text-white/80">Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - Decorative */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-2xl" />
            <div className="relative grid grid-cols-2 gap-4 p-8">
              <div className="space-y-4">
                <div className="h-48 rounded-lg bg-white/10 backdrop-blur-sm shadow-elevated" />
                <div className="h-32 rounded-lg bg-white/10 backdrop-blur-sm shadow-elevated" />
              </div>
              <div className="space-y-4 pt-12">
                <div className="h-32 rounded-lg bg-white/10 backdrop-blur-sm shadow-elevated" />
                <div className="h-48 rounded-lg bg-white/10 backdrop-blur-sm shadow-elevated" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
    </section>
  );
};

export default Hero;
