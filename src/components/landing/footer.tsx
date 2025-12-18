import Link from "next/link";
import { Rocket, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#benefits", label: "Benefits" },
    { href: "#contact", label: "Contact" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
  ];

  const socialLinks = [
    { href: "#", icon: Twitter, label: "Twitter" },
    { href: "#", icon: Github, label: "GitHub" },
    { href: "#", icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground w-full">
      <div className="container flex flex-col items-center justify-center gap-8 py-12 text-center">
        <div className="flex flex-col items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <Rocket className="h-8 w-8" />
            <span className="font-bold text-2xl font-headline">Launchpad</span>
          </Link>
          <p className="max-w-md text-primary-foreground/70">
            The clean, responsive landing page for your next big idea.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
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

        <div className="flex items-center space-x-6">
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

        <div className="flex flex-col sm:flex-row gap-2 text-sm text-primary-foreground/70">
           <span>© {new Date().getFullYear()} Launchpad. All rights reserved.</span>
           <span className="hidden sm:inline">·</span>
           <span>A{" "}
            <a href="https://firebase.google.com/studio" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-foreground">
              Firebase Studio
            </a>{" "}
            Creation
           </span>
        </div>
      </div>
    </footer>
  );
}