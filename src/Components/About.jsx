import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-orange-100 px-6 py-20">
      <div className="max-w-6xl mx-auto space-y-12 text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          About{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-500 to-green-600">
            Us
          </span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-lime-500 to-green-600 mx-auto rounded-full animate-pulse-soft"></div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 mt-12 text-left items-center">
          {/* Text Section */}
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-lg">
              <span className="font-bold text-orange-600">
                Joedaem Ventures
              </span>{" "}
              is a business development and investment company that partners
              with entrepreneurs to build and scale innovative ventures. We are
              committed to empowering visionary founders by providing strategic
              guidance, operational support, and access to capital.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg">
              Our focus is on identifying high-potential startups across various
              industries, helping them navigate challenges and seize growth
              opportunities. With a team of experienced professionals, we ensure
              long-term success for our portfolio companies while creating value
              for all stakeholders.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg">
              Beyond profit, we are dedicated to delivering{" "}
              <span className="font-semibold text-lime-600">
                sustainable and cost-effective solutions
              </span>{" "}
              to our clients, making a positive difference in the lives of our
              employees and the communities we serve.
            </p>
          </div>

          {/* Image / Visual */}
          <div className="relative">
            <div className="absolute w-40 h-40 bg-gradient-to-br from-lime-300 to-green-500 rounded-full -top-10 -left-10 opacity-20 blur-2xl"></div>
            <img
              src="/about-team.jpg" // Replace with your own image
              alt="About Joedaem Ventures"
              className="relative rounded-2xl shadow-xl border border-gray-200"
            />
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="mt-20 grid md:grid-cols-2 gap-8 animate-fadeInUp">
          <div className="bg-white p-8 rounded-xl border-l-4 border-lime-500 shadow-md hover:shadow-lg transition">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To provide sustainable, cost-effective, long-term solutions to our
              clients and create a positive difference in the lives of our
              employees and the communities we serve.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border-l-4 border-green-600 shadow-md hover:shadow-lg transition">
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

        {/* Core Message */}
        <div className="bg-white shadow-md rounded-xl p-8 border border-gray-200 mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Our Commitment
          </h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            At Joedaem Ventures,{" "}
            <span className="font-semibold text-orange-600">
              our word is our bond
            </span>
            . We uphold truth, honesty, transparency, and dedication in every
            project we undertake. Through teamwork, innovation, and trust, we
            build lasting relationships and deliver real impact.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
