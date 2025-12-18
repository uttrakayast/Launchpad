import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

  return (
    <section id="hero" className="container grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
        <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
          Launch Your Next Big Idea Faster
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-lg">
          Launchpad provides the tools and infrastructure you need to build,
          deploy, and scale your applications with ease. Focus on your product,
          we'll handle the rest.
        </p>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#contact">Get Started Free</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#features">Learn More</Link>
          </Button>
        </div>
      </div>
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl -order-1 lg:order-1">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent"></div>
      </div>
    </section>
  );
}
