import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent" />
              <span className="text-lg font-bold">Lovable IT</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Enterprise IT solutions built for scale. Cloud-native infrastructure and cutting-edge hardware.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 font-semibold">Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/servers" className="text-muted-foreground transition-colors hover:text-foreground">
                  Servers
                </Link>
              </li>
              <li>
                <Link to="/workstations" className="text-muted-foreground transition-colors hover:text-foreground">
                  Workstations
                </Link>
              </li>
              <li>
                <Link to="/storage" className="text-muted-foreground transition-colors hover:text-foreground">
                  Storage Solutions
                </Link>
              </li>
              <li>
                <Link to="/networking" className="text-muted-foreground transition-colors hover:text-foreground">
                  Networking
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 font-semibold">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-muted-foreground transition-colors hover:text-foreground">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/documentation" className="text-muted-foreground transition-colors hover:text-foreground">
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/warranty" className="text-muted-foreground transition-colors hover:text-foreground">
                  Warranty Info
                </Link>
              </li>
              <li>
                <Link to="/rma" className="text-muted-foreground transition-colors hover:text-foreground">
                  RMA Process
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-semibold">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground transition-colors hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-muted-foreground transition-colors hover:text-foreground">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/partners" className="text-muted-foreground transition-colors hover:text-foreground">
                  Partners
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Lovable IT Store. Enterprise solutions for modern infrastructure.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
