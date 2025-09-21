import React, { useEffect, useRef } from "react";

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
      particle.className = "absolute rounded-full bg-white/20";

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
    <div className="font-sans">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 bg-[length:200%_200%] animate-gradient overflow-x-hidden relative">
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
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg animate-glow">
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
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 font-extrabold">
                Ventures
              </span>
            </h1>

            <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full animate-pulse-soft"></div>

            <p className="text-white/90 text-lg md:text-xl leading-relaxed font-light animate-fadeInUp animate-delay-200">
              Joedaem Ventures is a business development and investment company
              that partners with entrepreneurs to build and scale innovative
              ventures. Our mission is to empower visionary founders by
              providing strategic guidance, operational support, and access to
              capital.
            </p>

            <p className="text-white/90 text-lg md:text-xl leading-relaxed font-light animate-fadeInUp animate-delay-400">
              We focus on identifying high-potential startups across various
              industries, helping them navigate challenges and seize growth
              opportunities. With a team of experienced professionals, we are
              committed to fostering long-term success for our portfolio
              companies and creating value for our stakeholders.
            </p>

            <div className="animate-fadeInUp animate-delay-600 pt-4">
              <a
                href="#"
                className="group relative inline-block px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 bg-[length:200%_200%] animate-gradient shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden"
              >
                <span className="relative z-10">Learn More</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </a>
            </div>

            {/* Social links */}
            <div className="flex justify-center space-x-6 pt-6 animate-fadeInUp animate-delay-800">
              {[
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ),
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  ),
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ),
                },
                {
                  icon: (
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ),
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-white/80 hover:text-cyan-300 transform hover:scale-110 transition-all duration-300 p-2 bg-white/5 rounded-full hover:bg-white/10"
                >
                  {social.icon}
                </a>
              ))}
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
      <section className="relative min-h-screen bg-white px-6 py-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-6 h-6 bg-cyan-400/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-16 right-16 w-8 h-8 bg-blue-500/20 rounded-full animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-cyan-400/10 rounded-full blur-lg"></div>

        <div className="max-w-6xl mx-auto text-center space-y-12 relative z-10">
          {/* Section Header */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 animate-fadeInUp">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-600">
              Services
            </span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full animate-pulse-soft"></div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              { name: "Cooling (Chiller) Equipment Maintenance", icon: "❄️" },
              { name: "Chiller Branding", icon: "🥶" },
              { name: "Vehicle Branding", icon: "🚗" },
              { name: "Promotional Item Branding", icon: "🎁" },
              { name: "Window Media Graphics", icon: "🖼️" },
              { name: "Billboard Branding", icon: "📢" },
              { name: "Roll-Up Banners", icon: "📜" },
            ].map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white border border-gray-200 shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-500"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-16 h-16 mb-4 mx-auto rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-3xl text-white group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {service.name}
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Professional and efficient service tailored to meet client
                  needs.
                </p>
              </div>
            ))}
          </div>

          {/* Vision & Mission */}
          <div className="mt-24 grid md:grid-cols-2 gap-8 animate-fadeInUp">
            <div className="bg-white p-8 rounded-xl border-l-4 border-cyan-500 shadow-md hover:shadow-lg transition-all">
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
                <svg
                  className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Truth, Honesty and Transparency</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Service Delivery, Hard work and Dedication</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Team Spirit, Teamwork and Co-operation</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Our Word is Our Bond</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Knowledge, Innovation, Research & Development</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>We value Relationships and Build Trust</span>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="pt-12 animate-fadeInUp">
            <a
              href="#contact"
              className="group relative inline-block px-10 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 bg-[length:200%_200%] animate-gradient shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ease-out overflow-hidden"
            >
              <span className="relative z-10">Contact Us</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Body;
