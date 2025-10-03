import React, { useEffect, useRef } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CheckCircle,
  Snowflake,
  ThermometerSnowflake,
  Car,
  Gift,
  Image,
  PanelTop,
  ScrollText,
} from "lucide-react";
import { Link } from "react-router-dom";
const Body = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cardRef.current) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        cardRef.current.style.transform = `translateY(-10px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
      }
    };

    // Add particles to the background
    const addParticles = () => {
      const container = document.getElementById("particles");
      if (!container) return;

      // Clear existing particles
      container.innerHTML = "";

      const particleCount = 30;

      for (let i = 0; i < particleCount; i++) {
        createParticle(container);
      }
    };

    const createParticle = (container) => {
      const particle = document.createElement("div");
      particle.className = "absolute rounded-full bg-white/30";

      // Random size between 3 and 8
      const size = Math.random() * 5 + 3;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;

      // Random position
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;

      // Random delay before animation
      const delay = Math.random() * 5;

      // Animation
      particle.style.animation = `
        fadeInOut 4s ease-in-out ${delay}s infinite alternate,
        floatParticle ${
          Math.random() * 10 + 15
        }s ease-in-out ${delay}s infinite alternate
      `;

      // Add to container
      container.appendChild(particle);
    };

    document.addEventListener("mousemove", handleMouseMove);
    addParticles();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="font-sans p-3">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-orange-400 via-orange-200 to-orange-500 bg-[length:200%_200%] animate-gradient overflow-x-hidden relative rounded shadow-xl border border-slate-200 ">
        <div id="particles" className="particles-container"></div>

        <section className="min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
          <div
            ref={cardRef}
            className="relative max-w-4xl text-center space-y-8 animate-float overflow-hidden  p-12"
          >
            <div className="absolute w-32 h-32 border-2 border-white/10 -top-12 -left-12 border-r-0 border-b-0 rounded-tl-2xl"></div>
            <div className="absolute w-32 h-32 border-2 border-white/10 -top-12 -right-12 border-l-0 border-b-0 rounded-tr-2xl"></div>
            <div className="absolute w-32 h-32 border-2 border-white/10 -bottom-12 -left-12 border-r-0 border-t-0 rounded-bl-2xl"></div>
            <div className="absolute w-32 h-32 border-2 border-white/10 -bottom-12 -right-12 border-l-0 border-t-0 rounded-br-2xl"></div>

            <div className="animate-fadeInUp">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-lime-300 to-lime-500 flex items-center justify-center shadow-lg animate-glow">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg animate-fadeInUp">
              Joedaem{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-500 to-green-600 font-extrabold">
                Ventures
              </span>
            </h1>

            <div className="h-1 w-24 bg-gradient-to-r from-lime-400 to-lime-500 mx-auto rounded-full animate-pulse-soft"></div>

            <p className="text-white text-lg md:text-xl leading-relaxed lg:font-semibold sm:font-light animate-fadeInUp animate-delay-200 ">
              Joedaem Ventures is a business development and investment company
              that partners with entrepreneurs to build and scale innovative
              ventures. Our mission is to empower visionary founders by
              providing strategic guidance, operational support, and access to
              capital.
            </p>

            <p className="text-white text-lg md:text-xl leading-relaxed lg:font-semibold sm:font-light animate-fadeInUp animate-delay-400">
              We focus on identifying high-potential startups across various
              industries, helping them navigate challenges and seize growth
              opportunities. With a team of experienced professionals, we are
              committed to fostering long-term success for our portfolio
              companies and creating value for our stakeholders.
            </p>

            <div className="animate-fadeInUp animate-delay-600 pt-4">
              <a
                href="#"
                className="group relative inline-block px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-lime-500 to-green-600 bg-[length:200%_200%] animate-gradient shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden"
              >
                <span className="relative z-10">See Our Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-lime-400 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </a>
            </div>

            {/* Social links */}
            <div className="flex justify-center space-x-6 pt-6 animate-fadeInUp animate-delay-800">
              <a
                href="#"
                className="text-white/80 hover:text-cyan-300 transform hover:scale-110 transition-all duration-300 p-2 bg-white/5 rounded-full hover:bg-white/10"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-white/80 hover:text-cyan-300 transform hover:scale-110 transition-all duration-300 p-2 bg-white/5 rounded-full hover:bg-white/10"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-white/80 hover:text-cyan-300 transform hover:scale-110 transition-all duration-300 p-2 bg-white/5 rounded-full hover:bg-white/10"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-white/80 hover:text-cyan-300 transform hover:scale-110 transition-all duration-300 p-2 bg-white/5 rounded-full hover:bg-white/10"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-cyan-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-cyan-300 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Add keyframes for animations */}
        <style jsx global>{`
          @keyframes gradient {
            0%,
            100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }

          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes pulseSoft {
            0%,
            100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }

          @keyframes glow {
            0% {
              box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
            }
            100% {
              box-shadow: 0 0 30px rgba(34, 197, 94, 0.5),
                0 0 40px rgba(34, 197, 94, 0.2);
            }
          }

          @keyframes fadeInOut {
            0%,
            100% {
              opacity: 0;
            }
            50% {
              opacity: 0.5;
            }
          }

          @keyframes floatParticle {
            0% {
              transform: translateY(0) translateX(0);
            }
            33% {
              transform: translateY(${Math.random() * 80}px)
                translateX(${Math.random() * 40}px);
            }
            66% {
              transform: translateY(${Math.random() * -60}px)
                translateX(${Math.random() * -40}px);
            }
            100% {
              transform: translateY(0) translateX(0);
            }
          }

          .animate-gradient {
            animation: gradient 10s ease infinite;
          }

          .animate-float {
            animation: float 6s ease-in-out infinite;
          }

          .animate-fadeInUp {
            opacity: 0;
            animation: fadeInUp 0.8s ease-out forwards;
          }

          .animate-pulse-soft {
            animation: pulseSoft 2s ease-in-out infinite;
          }

          .animate-glow {
            animation: glow 3s ease-in-out infinite alternate;
          }

          .animate-delay-200 {
            animation-delay: 0.2s;
          }

          .animate-delay-400 {
            animation-delay: 0.4s;
          }

          .animate-delay-600 {
            animation-delay: 0.6s;
          }

          .animate-delay-800 {
            animation-delay: 0.8s;
          }

          .particles-container {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            z-index: 0;
            overflow: hidden;
          }
        `}</style>
      </section>

      {/* Services Section */}
      <section className="relative min-h-screen bg-orange-100 mt-4 px-6 py-20 overflow-hidden border shadow-lg rounded">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-6 h-6 bg-cyan-400/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-16 right-16 w-8 h-8 bg-blue-500/20 rounded-full animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-cyan-400/10 rounded-full blur-lg"></div>

        <div className="max-w-6xl mx-auto text-center space-y-12 relative z-10">
          {/* Section Header */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 animate-fadeInUp">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-500 to-green-600 ">
              Services
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-lime-500 to-green-600 mx-auto rounded-full animate-pulse-soft"></div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: "Cooling (Chiller) Equipment Maintenance",
                icon: <Snowflake className="w-8 h-8" />,
                text: " “Keep your cooling systems running at peak efficiency with our expert chiller servicing and preventive maintenance.”",
                button: "Learn More",
              },
              {
                name: "Chiller Branding",
                icon: <ThermometerSnowflake className="w-8 h-8" />,
                text: "“Transform your cooling units into powerful marketing tools with custom designs that showcase your brand.”",
                button: "Learn More",
              },
              {
                name: "Vehicle Branding",
                icon: <Car className="w-8 h-8" />,
                text: "“Turn every trip into an advertisement with bold, eye-catching vehicle wraps that get noticed on the road.”",
                button: "Learn More",
              },

              {
                name: "Promotional Item Branding",
                icon: <Gift className="w-8 h-8" />,
                text: "“Boost your brand visibility with customized gifts like pens, t-shirts, mugs, and more — perfect for events and clients.”",
                button: "Learn More",
              },
              {
                name: "Window Media Graphics",
                icon: <Image className="w-8 h-8" />,
                text: "“Enhance your business front with stylish window graphics that attract customers and communicate your brand identity.”",
                button: "Learn More",
              },
              {
                name: "Billboard Branding",
                icon: <PanelTop className="w-8 h-8" />,
                text: "“Reach thousands daily with strategically designed billboards that make a strong and lasting impression.”",
                button: "Learn More",
              },
              {
                name: "Roll-Up Banners",
                icon: <ScrollText className="w-8 h-8" />,
                text: "“Grab attention at exhibitions, conferences, and events with portable, high-quality roll-up banners.”",
                button: "Learn More",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-orange-50 hover:bg-white border border-gray-200 shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-500"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div
                  className="w-16 h-16 mb-4 mx-auto rounded-lg bg-gradient-to-br from-amber-200 to-orange-300
                flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300"
                >
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {service.name}
                </h3>
                <p className="text-sm text-gray-600 mt-2 font-sans leading-relaxed">
                  {service.text}
                </p>
                <button className="mt-4 px-4 py-2 bg-lime-500 text-white rounded-lg transition lg:opacity-0 sm:opacity-100 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 duration-300">
                  {service.button}
                </button>
              </div>
            ))}
          </div>

          {/* Vision & Mission */}
          <div className="mt-24 grid md:grid-cols-2 gap-8 animate-fadeInUp">
            <div className="bg-gradient-to-r from-white to-orange-50 p-8 rounded-xl border-l-4 border-cyan-500 shadow-md hover:shadow-lg transition-all ">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To provide sustainable, cost-effective, long-term solutions to
                our clients and create a positive difference in the lives of our
                employees and the communities we serve.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border-l-4 border-blue-500 shadow-md hover:shadow-lg transition-all">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To provide professional and efficient service through accurate
                problem identification and resolution, enabling our clients to
                focus on their core business.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">
              Our Core Values
            </h3>
            <ul className="grid md:grid-cols-2 gap-4 text-slate-600">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Truth, Honesty and Transparency</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Service Delivery, Hard work and Dedication</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Team Spirit, Teamwork and Co-operation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Our Word is Our Bond</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Knowledge, Innovation, Research & Development</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>We value Relationships and Build Trust</span>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="pt-12 animate-fadeInUp">
            <a
              href="#contact"
              className="group relative inline-block px-10 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-lime-500 to-green-600 bg-[length:200%_200%] animate-gradient shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden"
            >
              <Link to="/Contact">
                <span className="relative z-10">Contact Us</span>
              </Link>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-lime-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Body;
