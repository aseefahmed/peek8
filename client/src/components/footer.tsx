import { Shield } from "lucide-react";
import { SiGithub, SiX, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold tracking-tight">SecureContainer</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Enterprise-grade Docker container vulnerability scanning for modern DevOps teams.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="h-9 w-9 rounded-md border flex items-center justify-center hover-elevate active-elevate-2"
                aria-label="GitHub"
                data-testid="link-github"
              >
                <SiGithub className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-md border flex items-center justify-center hover-elevate active-elevate-2"
                aria-label="Twitter"
                data-testid="link-twitter"
              >
                <SiX className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-md border flex items-center justify-center hover-elevate active-elevate-2"
                aria-label="LinkedIn"
                data-testid="link-linkedin"
              >
                <SiLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Product</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-features-footer">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-pricing-footer">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-integrations">
                  Integrations
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-changelog">
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-docs-footer">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-api">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-guides">
                  Guides
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate inline-block px-1" data-testid="link-blog">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
              Get the latest security insights and product updates.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
                data-testid="input-newsletter"
              />
              <Button size="sm" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © 2024 SecureContainer. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate px-1" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate px-1" data-testid="link-terms">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground hover-elevate px-1" data-testid="link-security">
                Security
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
