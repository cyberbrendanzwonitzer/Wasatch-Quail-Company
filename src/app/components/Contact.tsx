import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2c4a3b] to-[#3a5f4d] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl mb-6 text-amber-100">Get In Touch</h1>
            <p className="text-xl text-stone-200">
              Have questions or ready to order? We'd love to hear from you!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl mb-6 text-[#2c4a3b]">Contact Information</h2>
              <p className="text-lg text-stone-600 mb-8">
                Reach out to us through any of these methods. We typically respond within 24 hours.
              </p>

              <div className="space-y-6 mb-8">
                <Card className="border-2 border-stone-200">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-amber-700" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1 text-[#2c4a3b]">Address</h3>
                      <p className="text-stone-600">
                        663 Sunset Drive<br />
                        Kaysville, Utah
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-stone-200">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Phone className="text-amber-700" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1 text-[#2c4a3b]">Phone</h3>
                      <p className="text-stone-600">(555) 123-4567</p>
                      <p className="text-sm text-stone-500 mt-1">Call or text for orders</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-stone-200">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Mail className="text-amber-700" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1 text-[#2c4a3b]">Email</h3>
                      <p className="text-stone-600">info@wasatchquail.com</p>
                      <p className="text-sm text-stone-500 mt-1">We respond within 24 hours</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-stone-200">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Clock className="text-amber-700" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1 text-[#2c4a3b]">Hours</h3>
                      <div className="text-stone-600 space-y-1">
                        <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p>Saturday: 9:00 AM - 4:00 PM</p>
                        <p>Sunday: By appointment only</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gradient-to-br from-amber-50 to-stone-100 border-2 border-amber-200">
                <CardContent className="p-6">
                  <h3 className="text-xl mb-3 text-[#2c4a3b]">Delivery & Pickup</h3>
                  <ul className="space-y-2 text-stone-600">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>Free local delivery in Kaysville for orders over $15</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>Farm pickup available by appointment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>Delivery to surrounding areas - call for details</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>Bulk orders welcome - contact us for pricing</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-2 border-stone-200">
                <CardContent className="p-8">
                  <h2 className="text-3xl mb-6 text-[#2c4a3b]">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 123-4567"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell us about your order or ask us a question..."
                        rows={6}
                        className="mt-1"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-[#2c4a3b] hover:bg-[#3a5f4d]">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-[#2c4a3b]">Find Us</h2>
            <p className="text-lg text-stone-600">Located in beautiful Kaysville, Utah</p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl border-2 border-stone-200">
            {/* Placeholder for map - In a real application, you would integrate Google Maps or similar */}
            <div className="bg-stone-200 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-4 text-[#2c4a3b]" />
                <p className="text-xl text-[#2c4a3b] mb-2">663 Sunset Drive</p>
                <p className="text-stone-600">Kaysville, Utah</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=663+Sunset+Drive+Kaysville+UT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-amber-600 hover:text-amber-700 underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
