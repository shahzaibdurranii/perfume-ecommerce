import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';


export default function ContactPage() {
  return (
    <main className="bg-white text-gray-900">

      <section className="py-24 bg-gray-50 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-serif font-light text-black mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We would love to hear from you. Whether you have a question about
            our fragrances, our process, or just want to share your scent
            story, we are here for you.
          </p>
        </div>
      </section>


      <section className="container mx-auto py-24 px-6">
        <div className="grid md:grid-cols-2 gap-16">
          
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-light text-black mb-6">
                Visit Our Shop
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                
                Experience our fragrances in person at our flagship atelier. We
                welcome you to explore our collection.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin
                    className="h-6 w-6 text-black shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-black">
                      Address
                    </h3>

                    <p className="text-gray-700">
                      Shop # 12, Lawyers Chamber
                      <br />
                      Narain Wali Ji Street, Bottle Gali
                      <br />
                      74200 Karachi
                      <br />
                      Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail
                    className="h-6 w-6 text-black shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-black">Email</h3>
                    <p className="text-gray-700">faizanhussain.syed@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone
                    className="h-6 w-6 text-black shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-black">Phone</h3>
                    <a href="tel:+923322510815" className="text-gray-700 hover:text-black transition-colors">+92 332 2510815</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif font-light text-black mb-6">
                Follow Us
              </h2>
              <div className="flex space-x-6">
                <Link
                  href="#"
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  <Instagram className="h-7 w-7" strokeWidth={1.5} />
                </Link>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  <Facebook className="h-7 w-7" strokeWidth={1.5} />
                </Link>
                <Link
                  href="#"
                  className="text-gray-600 hover:text-black transition-colors"
                >
                  <Twitter className="h-7 w-7" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-serif font-light text-black mb-6">
              Send a Message
            </h2>

            {/* --- THIS IS THE ONLY CHANGE --- */}
            <form 
              action="https://formspree.io/f/mvgvkvgp" 
              method="POST" 
              className="space-y-6"
            >
            {/* --- END OF CHANGE --- */}

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="w-full p-3 bg-white border border-gray-300 rounded-sm
                           focus:ring-1 focus:ring-black focus:border-black transition-all"
                />
              </div>


              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="w-full p-3 bg-white border border-gray-300 rounded-sm
                           focus:ring-1 focus:ring-black focus:border-black transition-all"
                />
              </div>


              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  className="w-full p-3 bg-white border border-gray-300 rounded-sm
                           focus:ring-1 focus:ring-black focus:border-black transition-all"
                />
              </div>


              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={6}
                  required
                  className="w-full p-3 bg-white border border-gray-300 rounded-sm
                           focus:ring-1 focus:ring-black focus:border-black transition-all"
                ></textarea>
              </div>


              <div>
                <button
                  type="submit"
                  className="w-full bg-black text-white font-bold py-3 px-10 rounded-sm uppercase tracking-wider
                           transition-all duration-300 hover:bg-gray-800 hover:shadow-lg"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="w-full h-[450px]">
          {/*
            --- HOW TO CHANGE THIS MAP ---
            1. Go to Google Maps (https://maps.google.com).
            2. Search for your client's address (or a placeholder, e.g., "Eiffel Tower").
            3. Click the "Share" button.
            4. Click the "Embed a map" tab.
            5. Copy the HTML (it starts with '<iframe src="...">').
            6. Paste the entire <iframe> tag here, REPLACING the one below.
            7. IMPORTANT: Add the classes `w-full h-full border-0` to the <iframe> tag you just pasted.
          */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400!2d67.0045262!3d24.8550421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f17!3m3!1m2!1s0x3eb33f7c3d5144fb%3A0xe70cb253a90425cd!2sPremium%20Perfume%20Store!5e0!3m2!1sen!2sus!4v1713300000000!5m2!1sen!2sus"
            width="600"
            height="450"
            className="w-full h-full border-0"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </main>
  );
}