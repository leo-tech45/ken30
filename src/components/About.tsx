import { CheckCircle } from "lucide-react";

const About = () => {
  const features = [
    "High-quality printing equipment",
    "Experienced design team",
    "Fast turnaround times",
    "Competitive pricing",
    "Excellent customer service",
    "Eco-friendly options available",
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">Goprint</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Located in the heart of Nairobi along Moi Avenue, Goprint is your trusted partner 
              for all printing needs. We combine cutting-edge technology with traditional 
              craftsmanship to deliver exceptional results every time.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Our team of experienced professionals is dedicated to bringing your vision to life, 
              whether you need business materials, promotional items, or personal projects.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-primary flex-shrink-0" size={24} />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl gradient-primary p-1">
              <div className="w-full h-full bg-background rounded-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl font-bold text-gradient mb-4">10+</div>
                  <p className="text-xl text-muted-foreground">Years of Experience</p>
                  <div className="text-6xl font-bold text-gradient mt-8 mb-4">1000+</div>
                  <p className="text-xl text-muted-foreground">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
