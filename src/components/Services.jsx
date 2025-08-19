import React from "react";
import { servicesData } from "../data";

const Services = () => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          {servicesData.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          {servicesData.subtitle}
        </p>

        {/* CTA Button */}
        <a
          href={servicesData.cta.href}
          className="inline-block bg-yellow-500 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-600 transition mb-10"
        >
          {servicesData.cta.text}
        </a>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {servicesData.cards.map((service) => (
            <div
              key={service.id}
              className="p-6 border rounded-xl shadow hover:shadow-lg transition text-left flex items-start gap-4"
            >
              <span className="text-3xl">{service.icon}</span>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
