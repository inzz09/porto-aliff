import React from "react";
import AlifImage from "../image/at.jpg";

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-white shadow-md py-10 px-6 md:px-12 my-16 max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">About Me</h2>
        <div className="border-b-4 border-orange-600 w-16 mt-2"></div>
      </div>

      {/* Profile Image and Description */}
      <div className="flex flex-col md:flex-row items-start gap-8">
        <img
          src={AlifImage}
          alt="Profile"
          className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-xl shadow-md flex-shrink-0 mx-auto md:mx-0"
        />
        <div className="flex-1 text-justify text-gray-700 leading-relaxed space-y-4">
          <p>
            Halo! Saya <strong>Alif</strong>, seorang siswa kelas 12 di{" "}
            <strong>SMK Bina Mandiri Multimedia</strong> dengan jurusan{" "}
            <strong>Rekayasa Perangkat Lunak (RPL)</strong>. Saya memiliki
            semangat tinggi dalam dunia teknologi dan desain, serta percaya
            bahwa kedisiplinan, keamanan, dan keimanan adalah fondasi penting
            dalam pengembangan diri.
          </p>
          <p>
            Saat ini, saya sedang melaksanakan <strong>Prakerin</strong> di{" "}
            <strong>PT LSKK</strong>, sebuah kesempatan yang memperluas wawasan
            saya dalam dunia kerja dan profesionalisme.
          </p>
          <p>
            Dengan pengalaman belajar yang terus berkembang dan berinovasi, saya
            berkomitmen untuk memberikan kontribusi positif baik di lingkungan
            sekolah maupun di dunia digital. Saya juga percaya bahwa setiap
            orang memiliki potensi untuk menginspirasi.
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-12 grid md:grid-cols-2 gap-10">
        {[
          [
            ["HTML", 70],
            ["TypeScript", 50],
            ["Figma", 85],
            ["Microsoft Office", 85],
          ],
          [
            ["CSS", 60],
            ["Lightroom", 65],
            ["Canva", 85],
            ["Photography", 75],
          ],
        ].map((skillGroup, i) => (
          <div key={i}>
            {skillGroup.map(([skill, percent]) => (
              <div key={skill as string} className="mb-6">
                <div className="flex justify-between text-sm font-semibold mb-1 text-gray-800">
                  <span>{skill}</span>
                  <span>{percent}%</span>
                </div>
                <div className="w-full h-2 bg-red-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Download Buttons */}
      <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
        <a
          href="/alif-cv.pdf"
          download
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-colors text-center w-full sm:w-auto"
        >
          Download CV
        </a>
        <a
          href="/WireFrame.pdf"
          download
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition-colors text-center w-full sm:w-auto"
        >
          Download My Wireframe
        </a>
      </div>
    </section>
  );
};

export default About;
