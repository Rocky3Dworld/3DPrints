import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, MapIcon } from 'lucide-react';

const Contact = () => {
  const handleWhatsAppClick = () => {
    const message = "Hi! I'd like to know more about your 3D printing services.";
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["+91 98765 43210", "Available Mon-Sat"]
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["info@print3dpro.com", "Quick response guaranteed"]
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Service Area",
      details: ["Pan India Delivery", "Major cities in 2-3 days"]
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Working Hours",
      details: ["Mon-Sat: 9AM-8PM", "Sunday: 10AM-6PM"]
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to bring your ideas to life? Contact us today for a free consultation 
            and quote for your custom 3D printing project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-600 text-white p-3 rounded-lg">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600">{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Shipping Notice */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl border border-green-200">
              <div className="flex items-start space-x-4">
                <MapIcon className="h-8 w-8 text-green-600 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">India-Wide Delivery</h3>
                  <p className="text-gray-700 mb-4">
                    We proudly serve customers across India with secure packaging and reliable shipping. 
                    Your custom 3D printed items are carefully packaged to ensure they arrive in perfect condition.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>• Free shipping on orders above ₹1000</div>
                    <div>• Express delivery available</div>
                    <div>• Secure packaging guaranteed</div>
                    <div>• Order tracking provided</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Contact Card */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-2xl shadow-2xl">
            <div className="text-center space-y-6">
              <MessageSquare className="h-16 w-16 mx-auto" />
              
              <div>
                <h3 className="text-2xl font-bold mb-2">Quick Order via WhatsApp</h3>
                <p className="text-green-100 mb-6">
                  For placing orders or custom requests, reach out to us on WhatsApp. 
                  We'll respond quickly with pricing and delivery details.
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-white text-green-600 py-4 px-6 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center space-x-3"
                >
                  <Phone className="h-5 w-5" />
                  <span>Chat on WhatsApp</span>
                </button>
                
                <p className="text-green-100 text-sm">
                  Click above to start a conversation with us!
                </p>
              </div>

              {/* Why WhatsApp */}
              <div className="mt-8 pt-6 border-t border-green-400/30">
                <h4 className="font-semibold mb-3">Why WhatsApp?</h4>
                <ul className="text-sm text-green-100 space-y-2 text-left">
                  <li>• Instant communication</li>
                  <li>• Share images of your designs</li>
                  <li>• Get real-time updates</li>
                  <li>• Easy order tracking</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;