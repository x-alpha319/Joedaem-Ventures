import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-lime-50 via-orange-50 to-green-50 px-6 py-20">
      <div className="max-w-6xl mx-auto text-center space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
            Get in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-lime-500 to-green-500">
              Touch
            </span>
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-lime-400 to-green-500 mx-auto rounded-full shadow-lg"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-6">
            Ready to start your next project? Let's discuss how we can bring
            your ideas to life.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {/* Address */}
          <div className="group bg-white p-8 rounded-2xl shadow-lg border border-orange-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="w-14 h-14 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center group-hover:bg-orange-200 transition-colors">
              <MapPin className="w-7 h-7 text-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Office</h3>
            <p className="text-gray-600 leading-relaxed">
              5, Oluyole Street, Iyana Lodge, Oke Ado, Ibadan, Oyo State,
              Nigeria
            </p>
          </div>

          {/* Phone */}
          <div className="group bg-white p-8 rounded-2xl shadow-lg border border-lime-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="w-14 h-14 mx-auto mb-6 bg-lime-100 rounded-full flex items-center justify-center group-hover:bg-lime-200 transition-colors">
              <Phone className="w-7 h-7 text-lime-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
            <p className="text-gray-600 space-y-1">
              <span className="block">+234 809 838 0758</span>
              <span className="block">+234 818 317 4385</span>
              <span className="block">+234 701 484 3467</span>
            </p>
          </div>

          {/* Email */}
          <div className="group bg-white p-8 rounded-2xl shadow-lg border border-green-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="w-14 h-14 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <Mail className="w-7 h-7 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
            <p className="text-gray-600">joedaemventures@gmail.com</p>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">
            Follow Our Journey
          </h3>
          <div className="flex justify-center space-x-8">
            <a
              href="#"
              className="p-4 bg-orange-100 rounded-2xl hover:bg-orange-200 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <Facebook className="w-7 h-7 text-orange-500" />
            </a>
            <a
              href="#"
              className="p-4 bg-lime-100 rounded-2xl hover:bg-lime-200 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <Instagram className="w-7 h-7 text-lime-500" />
            </a>
            <a
              href="#"
              className="p-4 bg-green-100 rounded-2xl hover:bg-green-200 hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <Linkedin className="w-7 h-7 text-green-500" />
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-24 text-left bg-white shadow-2xl rounded-3xl p-10 border border-gray-100 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">
              Send Us a Message
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have a project in mind? Fill out the form below and we'll get back
              to you within 24 hours.
            </p>
          </div>

          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Name */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-3 focus:ring-lime-300 focus:border-lime-400 focus:outline-none transition-all bg-gray-50 hover:bg-white"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3 text-lg">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-3 focus:ring-lime-300 focus:border-lime-400 focus:outline-none transition-all bg-gray-50 hover:bg-white"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-semibold mb-3 text-lg">
                Your Message
              </label>
              <textarea
                rows="6"
                placeholder="Tell us about your project..."
                className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-3 focus:ring-lime-300 focus:border-lime-400 focus:outline-none transition-all bg-gray-50 hover:bg-white resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-4">
              <button
                type="submit"
                className="px-12 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-lime-400 to-green-500 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 hover:from-lime-500 hover:to-green-600"
              >
                Send Message
                <span className="ml-2">🚀</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
