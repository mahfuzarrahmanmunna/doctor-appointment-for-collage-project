"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import ContactMap from "./components/ContactMap";

// Dynamic import for Leaflet map
// const ContactMap = dynamic(() => import("@/components/ContactMap"), { ssr: false });

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been received.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-20 scroll-mt-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-green-700 dark:text-green-400 mb-4">
          Contact Us
        </h2>

        <div className="flex flex-col md:flex-row gap-10 justify-between mb-16">
          {/* Contact Form */}
          <Card className="w-full md:w-2/3 shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div>
                  <Label htmlFor="email">Your Email</Label>
                  <Input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div>
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required />
                </div>
                <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white">Send Message</Button>
              </form>
            </CardContent>
          </Card>

          {/* Clinic Info */}
          <Card className="w-full md:w-1/3 shadow-md hover:shadow-lg border border-green-100 dark:border-gray-700">
            <CardContent>
              <h3 className="text-2xl font-bold">Our Clinic Info</h3>
              <p><strong>Address:</strong> Rangpur Medical College, Rangpur, Bangladesh</p>
              <p><strong>Phone:</strong> +880 1234 567890</p>
              <p><strong>Email:</strong> info@rangpurclinic.com</p>
              <p><strong>Hours:</strong> Sat - Thu, 9:00 AM - 6:00 PM</p>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        {/* <Card className="overflow-hidden shadow-lg border border-green-100 dark:border-gray-700 rounded-2xl">
          <CardContent className="p-0">
            <ContactMap />
          </CardContent>
        </Card> */}
      </div>
    </section>
  );
}
