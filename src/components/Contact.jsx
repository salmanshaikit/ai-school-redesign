import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="px-6 py-16 bg-gray-100">
      
      <div className="max-w-3xl mx-auto text-center">
        
        <h2 className="text-3xl font-bold mb-6">
          Get in Touch
        </h2>

        <p className="text-gray-600 mb-8">
          Want to transform your school with AI? Book a demo with us today.
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg"
            rows="4"
          ></textarea>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;