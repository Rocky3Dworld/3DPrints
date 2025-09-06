import React from 'react';
import { Award, Users, Clock, Target } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="h-8 w-8" />, value: "500+", label: "Happy Customers" },
    { icon: <Award className="h-8 w-8" />, value: "1000+", label: "Projects Completed" },
    { icon: <Clock className="h-8 w-8" />, value: "2+", label: "Years Experience" },
    { icon: <Target className="h-8 w-8" />, value: "99%", label: "Customer Satisfaction" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Print3D Pro</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                We are passionate creators specializing in custom 3D printing services. Our expertise 
                lies in crafting personalized keychains and detailed figurines that bring your 
                imagination to life.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                With state-of-the-art 3D printing technology and a commitment to quality, we ensure 
                every piece meets the highest standards. From concept to creation, we work closely 
                with our clients to deliver exceptional results.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
              <p className="text-gray-300">
                To make 3D printing accessible and affordable while maintaining the highest quality 
                standards. We believe everyone should have the opportunity to bring their creative 
                ideas to life.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Our Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Quality First", desc: "Every print meets our rigorous standards" },
                  { title: "Customer Focus", desc: "Your satisfaction is our priority" },
                  { title: "Innovation", desc: "Embracing latest 3D printing technology" },
                  { title: "Reliability", desc: "Consistent delivery and communication" }
                ].map((value, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">{value.title}</h4>
                    <p className="text-gray-300 text-sm">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats & Image */}
          <div className="space-y-8">
            {/* Image */}
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="3D Printing Workshop"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                  <div className="text-blue-400 mb-3 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;