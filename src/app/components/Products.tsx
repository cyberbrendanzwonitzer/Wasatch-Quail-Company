import { Check, Package, Truck } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Link } from "react-router";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Half Dozen (6 eggs)",
      price: "$4.00",
      image: "https://images.unsplash.com/photo-1740476371489-835643ee9791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFpbCUyMGVnZ3MlMjBmcmVzaHxlbnwxfHx8fDE3NzU1MjcyODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Perfect for trying quail eggs for the first time or individual use.",
      features: ["Collected daily", "Farm fresh", "Unwashed for longer shelf life"],
      popular: false,
    },
    {
      id: 2,
      name: "One Dozen (12 eggs)",
      price: "$7.00",
      image: "https://images.unsplash.com/photo-1664339307400-9c22e5f44496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwZnJlc2glMjBlZ2dzJTIwYmFza2V0fGVufDF8fHx8MTc3NTUxMTIzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Our most popular size, ideal for weekly cooking and baking needs.",
      features: ["Best value", "Collected daily", "Farm fresh", "Unwashed for longer shelf life"],
      popular: true,
    },
    {
      id: 3,
      name: "Two Dozen (24 eggs)",
      price: "$13.00",
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBmYXJtJTIwZWdncyUyMGNhcnRvbnxlbnwxfHx8fDE3NzU1MjcyODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Great for families or regular quail egg enthusiasts.",
      features: ["Great savings", "Collected daily", "Farm fresh", "Unwashed for longer shelf life"],
      popular: false,
    },
  ];

  const benefits = [
    "3-4 times more nutritional value than chicken eggs",
    "Rich in protein, vitamins A, B1, B2, and B12",
    "High in iron, potassium, and zinc",
    "Lower cholesterol content",
    "Natural anti-inflammatory properties",
    "Supports immune system health",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2c4a3b] to-[#3a5f4d] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl mb-6 text-amber-100">Our Products</h1>
            <p className="text-xl text-stone-200">
              Fresh quail eggs, collected daily and available in convenient sizes for all your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-[#2c4a3b]">Choose Your Size</h2>
            <p className="text-lg text-stone-600">All eggs are collected fresh daily from our farm</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {products.map((product) => (
              <Card key={product.id} className={`relative overflow-hidden ${product.popular ? 'border-2 border-amber-500 shadow-lg' : 'border-2 border-stone-200'}`}>
                {product.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-amber-500 text-white">Most Popular</Badge>
                  </div>
                )}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-[#2c4a3b]">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl text-amber-600 mb-4">{product.price}</div>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-stone-600">
                        <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button className="w-full bg-[#2c4a3b] hover:bg-[#3a5f4d]">
                      Order Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Ordering Info */}
          <Card className="bg-amber-50 border-2 border-amber-200">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-amber-600 text-white flex items-center justify-center">
                      <Package size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2 text-[#2c4a3b]">How to Order</h3>
                    <p className="text-stone-600">
                      Contact us via phone, email, or our contact form to place your order. 
                      We'll confirm availability and arrange pickup or delivery.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-amber-600 text-white flex items-center justify-center">
                      <Truck size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2 text-[#2c4a3b]">Delivery Options</h3>
                    <p className="text-stone-600">
                      Free local delivery in Kaysville for orders over $15. Farm pickup available 
                      daily by appointment. Ask about delivery to nearby cities.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6 text-[#2c4a3b]">
                Health Benefits of Quail Eggs
              </h2>
              <p className="text-lg text-stone-600 mb-6">
                Don't let their size fool you! Quail eggs are nutritional powerhouses packed with 
                essential vitamins, minerals, and proteins that support your overall health and wellbeing.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-stone-600">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-stone-100 p-8 rounded-lg">
              <h3 className="text-2xl mb-4 text-[#2c4a3b]">Nutrition Facts</h3>
              <p className="text-sm text-stone-500 mb-6">Per 1 quail egg (approximately 9g)</p>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-stone-300 pb-2">
                  <span className="text-stone-700">Calories</span>
                  <span className="text-stone-900">14</span>
                </div>
                <div className="flex justify-between border-b border-stone-300 pb-2">
                  <span className="text-stone-700">Protein</span>
                  <span className="text-stone-900">1.2g</span>
                </div>
                <div className="flex justify-between border-b border-stone-300 pb-2">
                  <span className="text-stone-700">Fat</span>
                  <span className="text-stone-900">1.0g</span>
                </div>
                <div className="flex justify-between border-b border-stone-300 pb-2">
                  <span className="text-stone-700">Cholesterol</span>
                  <span className="text-stone-900">76mg</span>
                </div>
                <div className="flex justify-between border-b border-stone-300 pb-2">
                  <span className="text-stone-700">Vitamin A</span>
                  <span className="text-stone-900">49 IU</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-700">Iron</span>
                  <span className="text-stone-900">0.3mg</span>
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-6">
                * Percent Daily Values are based on a 2,000 calorie diet
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#2c4a3b] to-[#3a5f4d] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6 text-amber-100">
            Ready to Try Our Fresh Quail Eggs?
          </h2>
          <p className="text-xl mb-8 text-stone-200">
            Contact us today to place your order or ask any questions about our products.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
              Contact Us to Order
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
