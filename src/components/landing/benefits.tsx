import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface Benefit {
  title: string;
  description: string;
}

const benefitsList: Benefit[] = [
  {
    title: "Focus on Your Product",
    description: "Spend less time on infrastructure and more time building features that your users love.",
  },
  {
    title: "Reduce Costs",
    description: "Our efficient platform and pay-as-you-grow pricing help you save money on hosting and maintenance.",
  },
  {
    title: "Faster Time-to-Market",
    description: "Launch your MVP faster and iterate quickly based on user feedback to find product-market fit sooner.",
  },
  {
    title: "Peace of Mind",
    description: "With our reliable infrastructure and expert support, you can rest easy knowing your app is in good hands.",
  },
];

export default function Benefits() {
  const benefitImage = PlaceHolderImages.find((img) => img.id === "benefit-image");
  
  return (
    <section id="benefits" className="py-20 md:py-24 bg-muted">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
           {benefitImage && (
            <Image
              src={benefitImage.imageUrl}
              alt={benefitImage.description}
              data-ai-hint={benefitImage.imageHint}
              fill
              className="object-cover"
            />
          )}
        </div>
        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <p className="font-headline text-accent font-semibold">Benefits</p>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Unlock Your Potential
            </h2>
            <p className="max-w-2xl text-foreground/80">
              Discover how Launchpad can transform your development process and help you achieve your goals.
            </p>
          </div>
          <ul className="space-y-4">
            {benefitsList.map(({ title, description }) => (
              <li key={title} className="flex items-start gap-4">
                <div className="bg-accent/10 p-2 rounded-full mt-1 shrink-0">
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p className="text-foreground/80">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
