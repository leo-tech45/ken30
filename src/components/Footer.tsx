import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gradient">GOPRINT</h3>
            <p className="text-background/80">
              Your trusted partner for professional printing solutions in Nairobi.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-background/80 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="text-background/80 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#about" className="text-background/80 hover:text-primary transition-colors">About</a></li>
              <li><a href="#contact" className="text-background/80 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-background/80">Digital Printing</li>
              <li className="text-background/80">Business Cards</li>
              <li className="text-background/80">Large Format</li>
              <li className="text-background/80">Design Services</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-background/80">
              <li>Moi Avenue, Nairobi</li>
              <li>Gathecha Building, Office 30</li>
              <li><a href="tel:0714347554" className="hover:text-primary transition-colors">0714 347554</a></li>
              <li><a href="mailto:info@goprint.co.ke" className="hover:text-primary transition-colors">info@goprint.co.ke</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/80 text-sm">
            © 2024 Goprint. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-background/80 hover:text-primary transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-background/80 hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-background/80 hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-background/80 hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
