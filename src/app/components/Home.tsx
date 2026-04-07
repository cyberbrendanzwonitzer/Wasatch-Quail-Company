import { Link } from "react-router";
import { ArrowRight, Egg, Heart, Leaf, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import logo from "@/assets/2b93a076d03408bfcc9d56a88207ddf435100b76.png";

export default function Home() {
  const features = [
    {
      icon: Egg,
      title: "Premium Quality",
      description: "Our quail eggs are carefully collected daily to ensure maximum freshness and quality.",
    },
    {
      icon: Leaf,
      title: "Naturally Raised",
      description: "Raised on a natural diet without hormones or antibiotics in a stress-free environment.",
    },
    {
      icon: Heart,
      title: "Nutrient Rich",
      description: "Packed with protein, vitamins, and minerals. A superfood in a small package.",
    },
    {
      icon: ShoppingBag,
      title: "Local & Fresh",
      description: "Delivered fresh from our farm in Kaysville to your table.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2c4a3b] via-[#3a5f4d] to-[#4a6f5d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl mb-6 text-amber-100">
                Farm Fresh Quail Eggs
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-stone-200">
                Locally raised in Kaysville, Utah. Delivered fresh to your door.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
                    Shop Now
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button
                    size="lg"
                    className="border border-white bg-white !text-black hover:bg-stone-100 hover:!text-black"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={logo}
                alt="Wasatch Quail Company"
                className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-stone-50 to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4 text-[#2c4a3b]">Why Choose Our Quail Eggs?</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Discover the difference that quality and care make in every egg we produce.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 border-stone-200 hover:border-amber-500 transition-all hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 text-amber-700 mb-4">
                    <feature.icon size={32} />
                  </div>
                  <h3 className="text-xl mb-3 text-[#2c4a3b]">{feature.title}</h3>
                  <p className="text-stone-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1740476371489-835643ee9791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWFpbCUyMGVnZ3MlMjBmcmVzaHxlbnwxfHx8fDE3NzU1MjcyODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fresh quail eggs"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl mb-6 text-[#2c4a3b]">
                Nature's Perfect Superfood
              </h2>
              <p className="text-lg text-stone-600 mb-6">
                Quail eggs are a nutritional powerhouse, containing essential vitamins, minerals, and proteins. 
                Despite their small size, they pack 3-4 times more nutritional value than chicken eggs.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2"></div>
                  <span className="text-stone-600">Rich in protein and essential amino acids</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2"></div>
                  <span className="text-stone-600">High in vitamins A, B1, B2, and B12</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2"></div>
                  <span className="text-stone-600">Contains iron, potassium, and zinc</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-600 mt-2"></div>
                  <span className="text-stone-600">Lower cholesterol than chicken eggs</span>
                </li>
              </ul>
              <Link to="/products">
                <Button className="bg-[#2c4a3b] hover:bg-[#3a5f4d]">
                  View Our Products
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6 text-[#2c4a3b]">
            Ready to Experience the Difference?
          </h2>
          <p className="text-lg text-stone-600 mb-8">
            Order your fresh quail eggs today and taste the quality of local, sustainably raised produce.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
              Get In Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
