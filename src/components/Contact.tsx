import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-white shadow-md py-10 px-6 md:px-12 my-16 max-w-5xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-6 border-b-4 border-orange-600 inline-block">
        Contact
      </h2>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Contact Info */}
        <div className="flex-1 text-gray-700 min-w-[300px]">
          <p className="mb-2 flex items-center">
            <FaUser className="text-red-500 mr-3" />
            <strong>Alif Inzaghi</strong>
          </p>
          <p className="mb-2 flex items-center">
            <FaEnvelope className="text-red-500 mr-3" />
            <a
              href="mailto:alifinzaghi62@gmail.com"
              className="text-gray-700 font-semibold"
            >
              alifinzaghi62@gmail.com
            </a>
          </p>
          <p className="mb-2 flex items-center">
            <FaPhone className="text-red-500 mr-3" />
            <a
              href="https://wa.me/6287821581820"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 font-semibold"
            >
              087821581820
            </a>
          </p>
          <p className="mb-2 flex items-center">
            <FaInstagram className="text-red-500 mr-3" />
            <a
              href="https://www.instagram.com/4l1ef_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 font-semibold"
            >
              @4l1ef_
            </a>
          </p>
          <p className="mb-4 flex items-center">
            <FaMapMarkerAlt className="text-red-500 mr-3" />
            Cileungsi, Kabupaten Bogor
          </p>

          <div className="social flex gap-3 mt-3">
            <a
              href="https://www.linkedin.com/in/alif-inzaghi-3700b9309"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-500 text-white p-2 rounded"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://www.instagram.com/4l1ef_/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-500 text-white p-2 rounded"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/6287821581820"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-500 text-white p-2 rounded"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Google Maps - hanya untuk layar sm ke atas */}
        <div className="hidden sm:flex flex-1 min-w-[300px] justify-center sm:ml-6 sm:pl-4">
          <div className="w-full max-w-md rounded overflow-hidden shadow">
            <div className="relative pt-[56.25%]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15859.000445828244!2d106.99470168095093!3d-6.426142857311612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6995da55555555%3A0x25474e75297c53!2sGriya%20Cileungsi%207!5e0!3m2!1sid!2sid!4v1729146503180!5m2!1sid!2sid"
                className="absolute top-0 left-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
 