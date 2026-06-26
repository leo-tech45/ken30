import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Printer, FileText, Image, Gift, BookOpen, Palette } from "lucide-react";
import digitalPrinting from "@/assets/digital-printing.jpg";
import businessCards from "@/assets/business-cards.jpg";
import largeFormat from "@/assets/large-format.jpg";
import promotional from "@/assets/promotional.jpg";
import bookletBinding from "@/assets/booklet-binding.jpg";
import customDesign from "@/assets/custom-design.jpg";

const Services = () => {
  const services = [
    {
      icon: <Printer className="w-12 h-12 text-primary" />,
      title: "Digital Printing",
      description: "High-quality digital prints for all your business needs. Fast turnaround and exceptional quality.",
      image: digitalPrinting,
    },
    {
      icon: <FileText className="w-12 h-12 text-primary" />,
      title: "Business Cards",
      description: "Professional business cards that make lasting impressions. Various finishes available.",
      image: businessCards,
    },
    {
      icon: <Image className="w-12 h-12 text-primary" />,
      title: "Large Format Printing",
      description: "Banners, posters, and signage for events and promotions. Weather-resistant materials.",
      image: largeFormat,
    },
    {
      icon: <Gift className="w-12 h-12 text-primary" />,
      title: "Promotional Materials",
      description: "Flyers, brochures, and marketing materials to boost your brand visibility.",
      image: promotional,
    },
    {
      icon: <BookOpen className="w-12 h-12 text-primary" />,
      title: "Booklet & Binding",
      description: "Professional binding services for reports, manuals, and presentations.",
      image: bookletBinding,
    },
    {
      icon: <Palette className="w-12 h-12 text-primary" />,
      title: "Custom Design",
      description: "Expert graphic design services to bring your vision to life.",
      image: customDesign,
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive printing solutions tailored to meet your business and personal needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50 overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4">{service.icon}</div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
