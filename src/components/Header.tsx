import React from "react";
import AlifImage from "../image/icon.jpg";

const Header: React.FC = () => {
  return (
    <section
      id="header"
      className="bg-white py-8 shadow-md"
    >
      <div
        className="flex flex-col md:flex-row items-center justify-between gap-6 px-6 md:px-10 lg:pl-[100px] max-w-screen-lg mx-auto"
      >
        {/* Kiri: Teks */}
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-lg text-black font-medium">I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">
            Alif <br /> Inzaghi
          </h1>
          <p className="text-base text-gray-700 max-w-sm mx-auto md:mx-0">
            Student
          </p>
        </div>

        {/* Kanan: Gambar */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img
            src={AlifImage}
            alt="Alif Inzaghi"
            className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-cover shadow-lg transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default Header;
