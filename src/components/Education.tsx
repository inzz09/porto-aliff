import React from 'react';

const Education: React.FC = () => {
  const educationList = [
    {
      tahun: '2023 - Sekarang',
      sekolah: 'SMK Bina Mandiri Multimedia',
      deskripsi: 'Sekolah SMK 3 tahun dengan jurusan Rekayasa Perangkat Lunak.',
    },
    {
      tahun: '2020 - 2023',
      sekolah: 'SMP PGRI Gandoang',
      deskripsi: 'SMP 3 Tahun dan terpilih sebagai peserta didik terbaik seangkatan.',
    },
    {
      tahun: '2014 - 2020',
      sekolah: 'SDN Cipicung 02',
      deskripsi: 'Sekolah SD 6 tahun dan selalu konsisten masuk 10 besar.',
    },
    {
      tahun: '2013 - 2014',
      sekolah: 'TK AISYIYAH 4',
      deskripsi: 'Pendidikan awal saya dimulai dari TK AISYIYAH 4.',
    },
  ];

  return (
    <section
      id="education"
      className="bg-white shadow-md py-10 my-16 max-w-5xl mx-auto px-6 sm:px-10 lg:px-12"
    >
      <h2 className="text-3xl font-bold mb-12 border-b-4 border-orange-600 w-max pb-1">
        Sekolah
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {educationList.map((edu, index) => (
          <div
            key={index}
            className="relative pl-8 border-l-4 border-red-400"
          >
            {/* Titik bulat merah */}
            <span className="absolute -left-4 top-3 w-5 h-5 bg-red-500 rounded-full border-2 border-white shadow-md"></span>

            {/* Isi konten */}
            <span className="block text-sm text-gray-500 mb-1">{edu.tahun}</span>
            <h3 className="text-xl font-semibold text-gray-900">{edu.sekolah}</h3>
            <p className="text-gray-700 mt-3">{edu.deskripsi}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
