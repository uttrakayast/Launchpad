import Link from "next/link";
import { Rocket, Twitter, Github, Linkedin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#benefits", label: "Benefits" },
    { href: "#contact", label: "Contact" },
  ];

  const legalLinks = [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
  ]

  const socialLinks = [
    { href: "#", icon: Twitter, label: "Twitter" },
    { href: "#", icon: Github, label: "GitHub" },
    { href: "#", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground w-full">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-start gap-4 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <Rocket className="h-8 w-8" />
              <span className="font-bold text-2xl font-headline">Launchpad</span>
            </Link>
            <p className="max-w-md text-primary-foreground/70">
              The clean, responsive landing page for your next big idea.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Navigation</h3>
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <nav className="flex flex-col space-y-2">
                {legalLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Social</h3>
              <div className="flex items-center space-x-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground"
                  >
                    <link.icon className="h-6 w-6" />
                    <span className="sr-only">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-primary-foreground/70">
           <span>© {new Date().getFullYear()} Launchpad. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
