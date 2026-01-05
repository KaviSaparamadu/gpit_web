import React from 'react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-24">
      
      {/*  PAGE HEADER  */}
      <section className="max-w-5xl mx-auto text-center mb-20 animate-fadeInUp">
        <h1 className="text-5xl md:text-6xl font-bold">
          Contact <span className="text-red-600">Us</span>
        </h1>
        <p className="mt-6 text-gray-300 text-lg">
          We'd love to hear from you. Reach out to us for any queries or business opportunities.
        </p>
      </section>

      {/*  CONTACT INFO & MAP  */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* CONTACT DETAILS */}
        <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-xl animate-fadeInLeft hover:-translate-y-2 transition-all duration-300">
          <h2 className="text-3xl font-bold mb-6 text-red-600">Get in Touch</h2>
          
          <div className="mb-4">
            <h3 className="font-semibold text-lg">Address</h3>
            <p className="text-gray-400">280/1 A, Batagolla Road, Yakkala, Sri Lanka</p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-lg">Phone</h3>
            <p className="text-gray-400">+94 77 123 4567</p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-gray-400">info@gpit.lk</p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-lg">Working Hours</h3>
            <p className="text-gray-400">Mon – Fri: 9:00 AM – 5:00 PM</p>
          </div>
        </div>

        {/* MAP */}
        <div className="rounded-xl overflow-hidden animate-fadeInRight border border-neutral-800">
          <iframe
            title="GPIT Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.681762789299!2d80.12105527576678!3d7.081321194309429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae329aa7f3e4893%3A0xc6a126d0f3fa0411!2s280%2F1%20A%2C%20Batagolla%20Rd%2C%20Yakkala%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1701261300000!5m2!1sen!2sus"
            width="100%"
            height="400"
            className="border-0"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </section>

    </main>
  );
}
