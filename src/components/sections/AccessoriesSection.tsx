import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Headphones, Cable, Shield, Battery, Speaker, Watch } from "lucide-react";

const AccessoriesSection = () => {
  const accessories = [
    {
      id: 1,
      name: "AirPods Pro Max",
      category: "Audio",
      price: "$549",
      originalPrice: "$599",
      icon: Headphones,
      description: "Premium over-ear headphones with spatial audio",
      features: ["Active Noise Cancellation", "Spatial Audio", "20H Battery"],
      rating: 4.8,
      isPopular: true,
    },
    {
      id: 2,
      name: "MagSafe Charger",
      category: "Charging",
      price: "$39",
      originalPrice: "$49",
      icon: Cable,
      description: "Wireless charging pad with magnetic alignment",
      features: ["15W Fast Charging", "Magnetic Alignment", "Cable Included"],
      rating: 4.6,
    },
    {
      id: 3,
      name: "Ceramic Shield Case",
      category: "Protection",
      price: "$79",
      originalPrice: "$99",
      icon: Shield,
      description: "Military-grade protection with style",
      features: ["Drop Protection", "Wireless Compatible", "Premium Materials"],
      rating: 4.7,
      isNew: true,
    },
    {
      id: 4,
      name: "Power Bank 20K",
      category: "Power",
      price: "$89",
      originalPrice: "$109",
      icon: Battery,
      description: "Ultra-fast charging portable battery",
      features: ["20,000mAh Capacity", "65W PD Charging", "LED Display"],
      rating: 4.5,
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      category: "Audio",
      price: "$199",
      originalPrice: "$249",
      icon: Speaker,
      description: "360° sound with waterproof design",
      features: ["360° Sound", "IPX7 Waterproof", "24H Playtime"],
      rating: 4.4,
    },
    {
      id: 6,
      name: "Smart Watch Pro",
      category: "Wearable",
      price: "$399",
      originalPrice: "$449",
      icon: Watch,
      description: "Advanced health monitoring and fitness tracking",
      features: ["Health Sensors", "GPS Tracking", "7-Day Battery"],
      rating: 4.6,
      isFeatured: true,
    },
  ];

  const categories = ["All", "Audio", "Charging", "Protection", "Power", "Wearable"];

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold font-orbitron mb-6">
            Premium <span className="gradient-text-secondary">Accessories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Complete your mobile experience with our curated selection of premium accessories
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "neon" : "glass"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Accessories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {accessories.map((accessory) => {
            const IconComponent = accessory.icon;
            return (
              <motion.div
                key={accessory.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  rotateY: 5,
                }}
                whileTap={{ scale: 0.98 }}
                className="group cursor-pointer"
              >
                <Card className="glass-card border-white/10 overflow-hidden hover:shadow-glow-secondary transition-all duration-500 h-full">
                  <CardContent className="p-6 relative">
                    {/* Badge */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      {accessory.isNew && (
                        <Badge className="bg-primary text-primary-foreground text-xs">
                          NEW
                        </Badge>
                      )}
                      {accessory.isFeatured && (
                        <Badge className="bg-secondary text-secondary-foreground text-xs">
                          FEATURED
                        </Badge>
                      )}
                      {accessory.isPopular && (
                        <Badge className="bg-accent text-accent-foreground text-xs">
                          POPULAR
                        </Badge>
                      )}
                    </div>

                    {/* Icon */}
                    <motion.div
                      whileHover={{ 
                        scale: 1.1, 
                        rotateZ: 10,
                      }}
                      className="w-16 h-16 mx-auto mb-6 bg-gradient-secondary rounded-2xl flex items-center justify-center shadow-glow-secondary"
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </motion.div>

                    {/* Category */}
                    <Badge variant="outline" className="mb-3 glass-button text-xs">
                      {accessory.category}
                    </Badge>

                    {/* Name */}
                    <h3 className="text-xl font-semibold font-orbitron mb-2">
                      {accessory.name}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {accessory.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {accessory.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-xs text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Rating */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ scale: 1.2 }}
                              className={`w-3 h-3 rounded-full ${
                                i < Math.floor(accessory.rating)
                                  ? "bg-warning"
                                  : "bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground ml-1">
                          ({accessory.rating})
                        </span>
                      </div>
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold gradient-text-secondary">
                            {accessory.price}
                          </span>
                          {accessory.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {accessory.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="neon" size="sm" className="rounded-full">
                          Add to Cart
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="glass" size="lg" className="group">
            View All Accessories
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
    </section>
  );
};

export default AccessoriesSection;