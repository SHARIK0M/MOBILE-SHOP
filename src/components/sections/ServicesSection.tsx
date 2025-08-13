import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Battery, 
  Settings, 
  Shield, 
  Wrench, 
  Download,
  Clock,
  Award
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: "Screen Replacement",
      description: "Professional screen repair with original quality displays and lifetime warranty",
      icon: Smartphone,
      price: "From $89",
      duration: "30 mins",
      features: ["Original Quality", "Lifetime Warranty", "Same Day Service"],
      isPopular: true,
      gradient: "bg-gradient-primary",
    },
    {
      id: 2,
      title: "Battery Replacement",
      description: "Restore your device's power with genuine battery replacements",
      icon: Battery,
      price: "From $69",
      duration: "20 mins",
      features: ["Genuine Parts", "Performance Boost", "Quick Service"],
      gradient: "bg-gradient-secondary",
    },
    {
      id: 3,
      title: "Software Update",
      description: "Keep your device secure and up-to-date with latest software",
      icon: Download,
      price: "From $29",
      duration: "15 mins",
      features: ["Latest OS", "Security Patches", "Performance Optimization"],
      gradient: "bg-gradient-tertiary",
    },
    {
      id: 4,
      title: "Hardware Repair",
      description: "Expert repair for cameras, speakers, ports, and more",
      icon: Wrench,
      price: "From $59",
      duration: "45 mins",
      features: ["Expert Technicians", "Quality Parts", "Tested Performance"],
      gradient: "bg-gradient-primary",
    },
    {
      id: 5,
      title: "Device Protection",
      description: "Premium protection plans and insurance coverage",
      icon: Shield,
      price: "From $19/mo",
      duration: "Instant",
      features: ["Accident Coverage", "Theft Protection", "24/7 Support"],
      isNew: true,
      gradient: "bg-gradient-secondary",
    },
    {
      id: 6,
      title: "Custom Setup",
      description: "Personalized device setup and data transfer services",
      icon: Settings,
      price: "From $39",
      duration: "60 mins",
      features: ["Data Transfer", "App Setup", "Personal Training"],
      gradient: "bg-gradient-tertiary",
    },
  ];

  const stats = [
    { icon: Award, value: "50K+", label: "Devices Repaired" },
    { icon: Clock, value: "15min", label: "Average Wait Time" },
    { icon: Shield, value: "99.9%", label: "Success Rate" },
    { icon: Smartphone, value: "500+", label: "Device Models" },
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
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold font-orbitron mb-6">
            Expert <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional mobile repair and maintenance services with certified technicians
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center"
              >
                <motion.div
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 mx-auto mb-4 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow-primary"
                >
                  <IconComponent className="w-6 h-6 text-white" />
                </motion.div>
                <div className="text-2xl font-bold gradient-text font-orbitron">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  scale: 1.02,
                }}
                className="group"
              >
                <Card className="glass-card border-white/10 overflow-hidden hover:shadow-neon transition-all duration-500 h-full">
                  <CardContent className="p-0">
                    {/* Header with Icon */}
                    <div className={`${service.gradient} p-6 relative overflow-hidden`}>
                      {/* Badge */}
                      <div className="absolute top-4 right-4">
                        {service.isPopular && (
                          <Badge className="bg-white/20 text-white border-white/30">
                            POPULAR
                          </Badge>
                        )}
                        {service.isNew && (
                          <Badge className="bg-white/20 text-white border-white/30">
                            NEW
                          </Badge>
                        )}
                      </div>

                      {/* 3D Icon */}
                      <motion.div
                        whileHover={{ 
                          scale: 1.2, 
                          rotateY: 360,
                        }}
                        transition={{ duration: 0.8 }}
                        className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 shadow-glass"
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </motion.div>

                      <h3 className="text-xl font-semibold text-white font-orbitron mb-2">
                        {service.title}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {service.description}
                      </p>

                      {/* Decorative Elements */}
                      <div className="absolute -top-10 -right-10 w-20 h-20 border border-white/20 rounded-full" />
                      <div className="absolute -bottom-5 -left-5 w-10 h-10 border border-white/20 rounded-full" />
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      {/* Price and Duration */}
                      <div className="flex items-center justify-between">
                        <div className="text-xl font-bold gradient-text">
                          {service.price}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-1" />
                          {service.duration}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="space-y-2">
                        {service.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center text-sm text-muted-foreground"
                          >
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                            {feature}
                          </motion.div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          variant="neon" 
                          className="w-full rounded-xl group"
                        >
                          Book Service
                          <motion.div
                            className="ml-2"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            →
                          </motion.div>
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 lg:p-12 text-center bg-gradient-primary/10"
        >
          <h3 className="text-3xl font-bold font-orbitron mb-4">
            Need Emergency Repair?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our mobile repair unit can come to you. Same-day service available for urgent repairs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Call Emergency Line
            </Button>
            <Button variant="glass" size="xl">
              Schedule Pickup
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;