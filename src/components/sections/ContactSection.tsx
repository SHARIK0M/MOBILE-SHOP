import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  MessageCircle
} from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Store",
      details: ["123 Tech Street, Digital District", "San Francisco, CA 94105"],
      action: "Get Directions",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Emergency: +1 (555) 999-8888"],
      action: "Call Now",
    },
    {
      icon: Mail,
      title: "Email Support",
      details: ["support@mobilex.com", "sales@mobilex.com"],
      action: "Send Email",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon-Fri: 9:00 AM - 8:00 PM", "Sat-Sun: 10:00 AM - 6:00 PM"],
      action: "View Schedule",
    },
  ];

  const socialMedia = [
    { icon: Instagram, name: "Instagram", handle: "@mobilex_official", color: "hover:text-pink-500" },
    { icon: Twitter, name: "Twitter", handle: "@mobilex", color: "hover:text-blue-400" },
    { icon: Facebook, name: "Facebook", handle: "MobileX Store", color: "hover:text-blue-600" },
    { icon: Youtube, name: "YouTube", handle: "MobileX Tech", color: "hover:text-red-500" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold font-orbitron mb-6">
            Get in <span className="gradient-text-secondary">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions? Need support? We're here to help you with all your mobile needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold font-orbitron mb-8">
              Contact Information
            </h3>

            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="group"
                >
                  <Card className="glass-card border-white/10 hover:shadow-glow-accent transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <motion.div
                          whileHover={{ scale: 1.2, rotateZ: 10 }}
                          className="w-12 h-12 bg-gradient-tertiary rounded-xl flex items-center justify-center shadow-glow-accent flex-shrink-0"
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold mb-2">
                            {info.title}
                          </h4>
                          <div className="space-y-1 mb-3">
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-muted-foreground">
                                {detail}
                              </p>
                            ))}
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-primary hover:text-primary-foreground hover:bg-primary p-0"
                          >
                            {info.action} →
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}

            {/* Social Media */}
            <motion.div
              variants={itemVariants}
              className="pt-8"
            >
              <h4 className="text-lg font-semibold mb-6">Follow Us</h4>
              <div className="grid grid-cols-2 gap-4">
                {socialMedia.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Card className="glass-card border-white/10 hover:shadow-glow-primary transition-all duration-300 cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <IconComponent className={`w-5 h-5 transition-colors ${social.color}`} />
                            <div>
                              <div className="font-medium text-sm">
                                {social.name}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {social.handle}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="glass-card border-white/10 h-fit">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <motion.div
                    whileHover={{ scale: 1.1, rotateZ: 15 }}
                    className="w-10 h-10 bg-gradient-secondary rounded-xl flex items-center justify-center shadow-glow-secondary"
                  >
                    <MessageCircle className="w-5 h-5 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold font-orbitron">
                    Send Message
                  </h3>
                </div>

                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        className="glass-button border-white/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        className="glass-button border-white/20 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="glass-button border-white/20 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      className="glass-button border-white/20 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="How can we help you?"
                      className="glass-button border-white/20 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us more about your inquiry..."
                      className="glass-button border-white/20 focus:border-primary resize-none"
                    />
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="neon" 
                      size="lg" 
                      className="w-full group"
                    >
                      <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="glass-card border-white/10 overflow-hidden">
            <CardContent className="p-0">
              <div className="h-96 bg-muted/20 flex items-center justify-center relative overflow-hidden">
                {/* Placeholder for Google Maps */}
                <div className="absolute inset-0 bg-gradient-dark opacity-80" />
                <div className="relative z-10 text-center">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <h4 className="text-xl font-semibold mb-2">Visit Our Store</h4>
                  <p className="text-muted-foreground">
                    Interactive map would be embedded here
                  </p>
                  <Button variant="neon" className="mt-4">
                    Open in Google Maps
                  </Button>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-10 left-10 w-20 h-20 border border-primary/20 rounded-full animate-pulse" />
                <div className="absolute bottom-10 right-10 w-16 h-16 border border-accent/20 rounded-full animate-pulse delay-1000" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;