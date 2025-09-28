import React from 'react';
import CTA from '../components/CTA/CTA';
import Testimonials from '../components/Testimonials/Testimonials';

const Contact = () => {
  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Start Your Jiu Jitsu Journey: Book Your Trial Class Today!</h1>
        <p className="mt-4 text-lg">Contact us to learn more about our programs, membership pricing ($129-$199/month), or to schedule your first class.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
            <p className="mb-2"><strong>Address:</strong> 1648A S Mason Rd, Katy, Texas 77450</p>
            <p className="mb-2"><strong>Phone:</strong> 713-446-6008</p>
            <p className="mb-2"><strong>Email:</strong> info@reignbjj.com</p>
            <h3 className="text-2xl font-bold mt-6 mb-4">Hours of Operation</h3>
            <p><strong>Monday - Friday:</strong> 9:00 AM - 8:00 PM</p>
            <p><strong>Saturday:</strong> 10:00 AM - 2:00 PM</p>
            <p><strong>Sunday:</strong> Closed</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Send Us a Message</h2>
            <form>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" id="email" name="email" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows="4" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700">Book Your Trial Class</button>
            </form>
          </div>
        </div>
      </div>

      <Testimonials />
      <CTA />
    </div>
  );
};

export default Contact;