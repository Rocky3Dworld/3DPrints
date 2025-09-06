import React from 'react';
import { Palette, Settings, Truck, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Custom Design",
      description: "Bring your unique ideas to life with our custom design service. We work with you to create exactly what you envision.",
      features: ["3D Modeling", "Design Consultation", "Prototype Development", "Unlimited Revisions"]
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Precision Printing",
      description: "State-of-the-art 3D printing technology ensures every detail is captured with exceptional quality and durability.",
      features: ["High Resolution", "Multiple Materials", "Quality Control", "Post-Processing"]
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: "Fast Delivery",
      description: "Quick turnaround times with secure packaging and reliable delivery across India.",
      features: ["Pan-India Shipping", "Secure Packaging", "Order Tracking", "Express Options"]
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Quality Guarantee",
      description: "We stand behind our work with a quality guarantee. Your satisfaction is our top priority.",
      features: ["Quality Assurance", "Satisfaction Guarantee", "After-Sales Support", "Replacement Policy"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to creation, we provide comprehensive 3D printing services 
            tailored to your specific needs and requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow duration-300">
              <div className="bg-blue-600 text-white p-3 rounded-lg w-fit mb-6">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Consultation", desc: "Discuss your requirements and ideas" },
              { step: "2", title: "Design", desc: "Create and refine the 3D model" },
              { step: "3", title: "Print", desc: "Produce your item with precision" },
              { step: "4", title: "Deliver", desc: "Package and ship to your location" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;