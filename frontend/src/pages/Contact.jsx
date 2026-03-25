import { 
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp
} from "react-icons/fa"

function Contact() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">

      {/* Page Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-12 text-center">
        Contact Us
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Contact Information */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">

            <h2 className="card-title text-2xl mb-6">
              Get in Touch
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <FaPhoneAlt className="text-green-600" />
                </div>
                <span className="text-gray-700">
                  +91 6369379917
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <FaEnvelope className="text-green-600" />
                </div>
                <span className="text-gray-700">
                  trade@triago.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <FaMapMarkerAlt className="text-green-600" />
                </div>
                <span className="text-gray-700">
                  Coimbatore, Tamil Nadu, India
                </span>
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/916369379917"
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-green-500 hover:bg-green-600 text-white border-none w-full"
              >
                <FaWhatsapp />
                Chat on WhatsApp
              </a>

            </div>
          </div>
        </div>


        {/* Contact Form */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">

            <h2 className="card-title text-2xl mb-6">
              Send Message
            </h2>

            <form className="space-y-4">

              <input
                type="text"
                placeholder="Your Name"
                required
                className="input input-bordered w-full"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="input input-bordered w-full"
              />

              <textarea
                placeholder="Your Message"
                required
                className="textarea textarea-bordered w-full h-32"
              />

              <button
                type="submit"
                className="btn bg-green-600 hover:bg-green-700 text-white border-none w-full"
              >
                Send Message
              </button>

            </form>

          </div>
        </div>

      </div>

      {/* Google Map */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-6">
          Our Location
        </h2>

        <div className="rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="location"
            src="https://maps.google.com/maps?q=chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-80 border-0"
          ></iframe>
        </div>
      </div>

    </div>
  )
}

export default Contact