import Link from "next/link";
import { Rocket, Twitter, Github, Linkedin } from "lucide-react";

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

  return (
    <footer className="bg-primary text-primary-foreground w-full">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <Link href="/" className="flex items-center space-x-2">
              <Rocket className="h-8 w-8" />
              <span className="font-bold text-2xl font-headline">Launchpad</span>
            </Link>
            <p className="mt-4 text-primary-foreground/70 max-w-sm">
              The clean, responsive landing page for your next big idea.
            </p>
          </div>
          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="font-semibold text-lg font-headline">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="font-semibold text-lg font-headline">Legal</h3>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 lg:col-span-4">
             <h3 className="font-semibold text-lg font-headline">Follow Us</h3>
            <div className="flex items-center space-x-4 mt-4">
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">
                <Twitter className="h-6 w-6" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/70">
            © {new Date().getFullYear()} Launchpad. All rights reserved.
          </p>
          <p className="text-sm text-primary-foreground/70">
            A{" "}
            <a href="https://firebase.google.com/studio" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-foreground">
              Firebase Studio
            </a>{" "}
            Creation
          </p>
        </div>
      </div>
    </footer>
  );
}
