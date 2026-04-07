import { Heart, Users, Sprout, Award } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "We're passionate about providing the highest quality quail eggs to our community.",
    },
    {
      icon: Sprout,
      title: "Sustainability",
      description: "Our farming practices prioritize the environment and the wellbeing of our birds.",
    },
    {
      icon: Users,
      title: "Community",
      description: "We're proud to serve our local Kaysville community with fresh, healthy products.",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Every egg meets our strict standards for freshness, nutrition, and taste.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2c4a3b] to-[#3a5f4d] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl mb-6 text-amber-100">Our Story</h1>
            <p className="text-xl text-stone-200">
              A family-owned farm committed to raising healthy quail and producing the finest eggs 
              in the Wasatch Front region.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1664339307400-9c22e5f44496?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwZnJlc2glMjBlZ2dzJTIwYmFza2V0fGVufDF8fHx8MTc3NTUxMTIzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Farm fresh eggs"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl mb-6 text-[#2c4a3b]">From Our Farm to Your Table</h2>
              <div className="space-y-4 text-stone-600">
                <p>
                  Wasatch Quail Company was founded in 2020 with a simple mission: to provide our 
                  community with the freshest, most nutritious quail eggs possible. Nestled in the 
                  beautiful city of Kaysville, Utah, at the foot of the Wasatch Mountains, our farm 
                  benefits from clean air, pure water, and a temperate climate perfect for raising 
                  healthy quail.
                </p>
                <p>
                  What started as a small hobby flock has grown into a thriving local business, 
                  serving families, restaurants, and health-conscious individuals throughout the region. 
                  We remain committed to our original values: exceptional quality, sustainable practices, 
                  and strong community connections.
                </p>
                <p>
                  Every egg we produce is a testament to our dedication. Our quail are raised in 
                  spacious, clean environments with access to natural light and a carefully balanced 
                  diet. We never use hormones or antibiotics, allowing our birds to thrive naturally 
                  and produce the healthiest eggs possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4 text-[#2c4a3b]">Our Values</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Wasatch Quail Company.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-2 border-stone-200 hover:border-amber-500 transition-all">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2c4a3b] text-amber-100 mb-4">
                    <value.icon size={32} />
                  </div>
                  <h3 className="text-xl mb-3 text-[#2c4a3b]">{value.title}</h3>
                  <p className="text-stone-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#2c4a3b] to-[#3a5f4d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-2 text-amber-100">4+</div>
              <div className="text-stone-200">Years in Business</div>
            </div>
            <div>
              <div className="text-5xl mb-2 text-amber-100">500+</div>
              <div className="text-stone-200">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl mb-2 text-amber-100">1000+</div>
              <div className="text-stone-200">Healthy Quail</div>
            </div>
            <div>
              <div className="text-5xl mb-2 text-amber-100">100%</div>
              <div className="text-stone-200">Natural & Fresh</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6 text-[#2c4a3b]">Visit Our Farm</h2>
          <p className="text-lg text-stone-600 mb-8">
            We're located in beautiful Kaysville, Utah, at the base of the Wasatch Mountains. 
            While we primarily operate as a small local farm, we're always happy to connect with 
            our customers and answer any questions about our practices or products.
          </p>
          <div className="inline-block bg-stone-50 p-8 rounded-lg border-2 border-stone-200">
            <p className="text-lg text-[#2c4a3b] mb-2">Wasatch Quail Company</p>
            <p className="text-stone-600">663 Sunset Drive</p>
            <p className="text-stone-600">Kaysville, Utah</p>
          </div>
        </div>
      </section>
    </div>
  );
}
