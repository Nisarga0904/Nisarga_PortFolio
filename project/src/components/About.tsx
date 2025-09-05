import React from 'react';
import { Server, Database, Code, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Server className="h-8 w-8" />,
      title: "System Architecture",
      description: "Designing scalable and maintainable backend systems"
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Database Design",
      description: "Optimizing data structures and query performance"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "API Development",
      description: "Building RESTful and GraphQL APIs with best practices"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Performance",
      description: "Optimizing applications for speed and efficiency"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm a dedicated Engineering student with a passion for creating robust, scalable systems that power modern applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
              <p className="text-gray-100 leading-relaxed">
                Currently pursuing my Bachelor's in Computer Science with a focus on backend and frontend Engineering. 
                I'm passionate about understanding how complex systems work under the hood and love the challenge 
                of optimizing performance and scalability.
              </p>
            </div>
            
            <div className="bg-gray-700 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-4">What Drives Me</h3>
              <p className="text-gray-300 leading-relaxed">
                I believe great backend and frontend engineering is about more than just writing code—it's about architecting 
                solutions that can scale, ensuring data integrity, and creating APIs that developers love to use. 
                I'm always eager to learn new technologies and tackle challenging problems.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-gray-700 p-6 rounded-lg hover:bg-gray-600 transition-colors duration-300 group"
              >
                <div className="text-blue-400 mb-4 group-hover:text-blue-300 transition-colors duration-300">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;