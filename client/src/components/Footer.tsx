import { MapPin, Phone, Clock, Facebook, Instagram } from "lucide-react";
import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border mt-16">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-primary">Marquez Bulalohan</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Authentic Filipino cuisine serving the best Bulalo in Infanta, Quezon. 
              Taste the warmth of traditional home-cooked meals since then.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-foreground">Visit Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-sm text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Km.94.3 Little Baguio, Magsaysay, Marcos Hwy, Infanta, Quezon</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>0998 849 5546</span>
              </div>
              <div className="flex items-start space-x-3 text-sm text-muted-foreground">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p>Open Daily</p>
                  <p>6:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-foreground">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/menu" className="hover:text-primary transition-colors">Full Menu</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Find Location</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Marquez Bulalohan. All rights reserved.</p>
          <p>Handcrafted with love in Quezon Province.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
