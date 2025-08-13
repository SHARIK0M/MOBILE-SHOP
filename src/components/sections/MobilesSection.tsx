import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Eye, ShoppingCart } from "lucide-react";

const MobilesSection = () => {
  const mobiles = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      price: "$1,199",
      originalPrice: "$1,299",
      rating: 4.9,
      image: "/placeholder.svg",
      features: ["A17 Pro Chip", "ProRAW Camera", "Titanium Build"],
      colors: ["Titanium", "Blue", "White", "Black"],
      isNew: true,
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      price: "$1,099",
      originalPrice: "$1,199",
      rating: 4.8,
      image: "/placeholder.svg",
      features: ["S Pen Included", "200MP Camera", "AI Enhanced"],
      colors: ["Phantom Black", "Titanium Gray", "Violet"],
      isFeatured: true,
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      price: "$899",
      originalPrice: "$999",
      rating: 4.7,
      image: "/placeholder.svg",
      features: ["Magic Eraser", "Titan M Security", "Pure Android"],
      colors: ["Obsidian", "Snow", "Bay"],
      isHot: true,
    },
    {
      id: 4,
      name: "OnePlus 12",
      price: "$799",
      originalPrice: "$899",
      rating: 4.6,
      image: "/placeholder.svg",
      features: ["Hasselblad Camera", "120Hz Display", "Fast Charging"],
      colors: ["Flowy Emerald", "Silky Black", "Snow"],
    },
    {
      id: 5,
      name: "Xiaomi 14 Ultra",
      price: "$699",
      originalPrice: "$799",
      rating: 4.5,
      image: "/placeholder.svg",
      features: ["Leica Optics", "120W Charging", "Ceramic Build"],
      colors: ["White", "Black", "Green"],
    },
    {
      id: 6,
      name: "Nothing Phone (2a)",
      price: "$549",
      originalPrice: "$599",
      rating: 4.4,
      image: "/placeholder.svg",
      features: ["Glyph Interface", "Clean OS", "Transparent Design"],
      colors: ["Black", "White", "Blue"],
    },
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
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold font-orbitron mb-6">
            Latest <span className="gradient-text">Mobiles</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover cutting-edge smartphones with revolutionary features and stunning designs
          </p>
        </motion.div>

        {/* Mobile Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {mobiles.map((mobile) => (
            <motion.div
              key={mobile.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="glass-card border-white/10 overflow-hidden hover:shadow-neon transition-all duration-300">
                <CardContent className="p-0">
                  {/* Badge */}
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    {mobile.isNew && (
                      <Badge className="bg-primary text-primary-foreground">
                        NEW
                      </Badge>
                    )}
                    {mobile.isFeatured && (
                      <Badge className="bg-secondary text-secondary-foreground">
                        FEATURED
                      </Badge>
                    )}
                    {mobile.isHot && (
                      <Badge className="bg-accent text-accent-foreground">
                        HOT
                      </Badge>
                    )}
                  </div>

                  {/* Image */}
                  <div className="relative h-64 bg-gradient-dark overflow-hidden">
                    <motion.img
                      src={mobile.image}
                      alt={mobile.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      whileHover={{ rotateY: 15 }}
                    />
                    <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    
                    {/* Hover Actions */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center gap-3"
                    >
                      <Button size="icon" variant="glass" className="rounded-full">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="neon" className="rounded-full">
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(mobile.rating)
                                ? "text-warning fill-warning"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({mobile.rating})
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="text-xl font-semibold font-orbitron">
                      {mobile.name}
                    </h3>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {mobile.features.map((feature, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs glass-button"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    {/* Colors */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Colors:</span>
                      <div className="flex gap-1">
                        {mobile.colors.slice(0, 3).map((color, index) => (
                          <div
                            key={index}
                            className="w-4 h-4 rounded-full border border-white/20 bg-muted"
                            title={color}
                          />
                        ))}
                        {mobile.colors.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{mobile.colors.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold gradient-text">
                            {mobile.price}
                          </span>
                          {mobile.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {mobile.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                      <Button variant="neon" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="glass" size="lg">
            Load More Devices
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default MobilesSection;