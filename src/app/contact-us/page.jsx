"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been received.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 scroll-mt-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-green-700 dark:text-green-400 mb-4">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          Have questions or need help? Send us a message and we'll get back to you shortly.
        </p>

        <div className="flex flex-col md:flex-row gap-10 justify-between mb-16">
          {/* Contact Form */}
          <Card className="w-full md:w-2/3 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <Label htmlFor="name" className="text-gray-700 dark:text-gray-200 font-medium">Your Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-gray-700 dark:text-gray-200 font-medium">Your Email</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-gray-700 dark:text-gray-200 font-medium">Your Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-md mt-4 cursor-pointer transition-all duration-300"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Company Info */}
          <Card className="w-full md:w-1/3 shadow-md hover:shadow-lg transition-shadow duration-300 border border-green-100 dark:border-gray-700">
            <CardContent className="p-8 flex flex-col gap-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                Our Clinic Info
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Address:</strong> Rangpur Medical College, Rangpur, Bangladesh
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Phone:</strong> +880 1234 567890
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Email:</strong> info@rangpurclinic.com
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>Working Hours:</strong> Sat - Thu, 9:00 AM - 6:00 PM
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Map Section */}
        <Card className="overflow-hidden shadow-lg border border-green-100 dark:border-gray-700 rounded-2xl">
          <CardContent className="p-0">
            <MapContainer
              center={[25.751003, 89.239961]} // Rangpur Medical College location
              zoom={17}
              scrollWheelZoom={false}
              className="w-full h-[450px] rounded-2xl z-10"
            >
              {/* Beautiful dark/light style map */}
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              />
              <Marker position={[25.751003, 89.239961]}>
                <Popup className="text-center">
                  <span className="font-semibold">Rangpur Medical College</span> <br />
                  Rangpur, Bangladesh
                </Popup>
              </Marker>
            </MapContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
