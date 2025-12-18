import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, BarChart3, CloudCog } from "lucide-react";

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

const featuresList: Feature[] = [
  {
    icon: Zap,
    title: "Rapid Development",
    description: "Streamline your workflow with our intuitive tools and pre-built components. Go from idea to production in record time.",
  },
  {
    icon: BarChart3,
    title: "Insightful Analytics",
    description: "Gain valuable insights into your application's performance and user behavior with our integrated analytics dashboard.",
  },
  {
    icon: CloudCog,
    title: "Scalable Infrastructure",
    description: "Our cloud-native platform ensures your application can handle traffic spikes and grow with your user base seamlessly.",
  },
];

export default function Features() {
  return (
    <section id="features" className="container py-20 md:py-24">
      <div className="mx-auto flex flex-col items-center space-y-4 text-center">
        <p className="font-headline text-accent font-semibold">Features</p>
        <h2 className="text-3xl md:text-4xl font-headline font-bold">
          Everything You Need to Succeed
        </h2>
        <p className="max-w-2xl text-foreground/80">
          Launchpad is packed with powerful features designed to accelerate your
          growth and simplify your development process.
        </p>
      </div>
      <div className="mx-auto mt-12 grid justify-center gap-6 sm:grid-cols-2 md:grid-cols-3">
        {featuresList.map(({ icon: Icon, title, description }) => (
          <Card key={title} className="max-w-sm text-center flex flex-col items-center py-8 px-4 transition-transform transform hover:-translate-y-2">
            <div className="bg-primary/10 p-3 rounded-full mb-4">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-headline font-bold mb-2">{title}</h3>
            <p className="text-foreground/80">{description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
