import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  Linkedin,
  Send,
  MapPin
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "sdhobale555@gmail.com",
      href: "mailto:sdhobale555@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7249184689",
      href: "tel:+917249184689"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "#"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Pune, Maharashtra",
      href: "#"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-foreground mb-4">
            LET'S <span className="text-primary">CONNECT</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Ready to collaborate on your next embedded systems project? Let's build something innovative together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="font-orbitron text-xl text-foreground">
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-secondary border-border focus:border-primary font-mono"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-secondary border-border focus:border-primary font-mono"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-secondary border-border focus:border-primary font-mono resize-none"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="mb-8">
              <h3 className="font-orbitron font-bold text-xl text-foreground mb-4">
                Get in Touch
              </h3>
              <p className="text-muted-foreground font-mono leading-relaxed">
                Whether you have a project idea, want to collaborate, or just want to discuss 
                the latest in embedded systems technology, I'm always excited to connect with 
                fellow innovators and industry professionals.
              </p>
            </div>

            <div className="grid gap-4">
              {contactInfo.map((info) => (
                <Card 
                  key={info.label}
                  className="bg-secondary border-primary/20 hover:border-primary/40 transition-colors"
                >
                  <CardContent className="p-4">
                    <a 
                      href={info.href}
                      className="flex items-center gap-4 group"
                    >
                      <div className="p-2 bg-background rounded-lg">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-mono text-sm text-muted-foreground">
                          {info.label}
                        </p>
                        <p className="font-mono font-semibold text-foreground group-hover:text-primary transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Stats */}
            <Card className="bg-background border-primary/20">
              <CardContent className="p-6">
                <h4 className="font-orbitron font-bold text-lg text-foreground mb-4">
                  Quick Stats
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="font-orbitron font-bold text-2xl text-primary">5+</p>
                    <p className="font-mono text-sm text-muted-foreground">Projects</p>
                  </div>
                  <div className="text-center">
                    <p className="font-orbitron font-bold text-2xl text-primary">2026</p>
                    <p className="font-mono text-sm text-muted-foreground">Graduation</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;