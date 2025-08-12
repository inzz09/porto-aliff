import React from 'react';

const Experience: React.FC = () => {
  const pengalaman = [
    {
      tanggal: '29-Des-2023 - 10-Okt-2024',
      jabatan: 'Sekretaris BM3 CHAMPIONSHIP',
      tugas: [
        'Membuat Proposal Sekolah.',
        'Membuat Berbagai Macam Surat.',
        'Menyimpan Berbagai Arsip.'
      ]
    },
    {
      tanggal: '09-Sep-2024 - Sekarang',
      jabatan: 'Sekretaris OSIS BM3',
      tugas: [
        'Menyimpan Segala Surat Menyurat.',
        'Mencatat Hasil Rapat.',
        'Memberikan Segala Kebutuhan Yang Berhubungan Dengan Surat Menyurat.'
      ]
    },
    {
      tanggal: '05-Okt-2023 - 09-Sep-2024',
      jabatan: 'Anggota OSIS',
      tugas: [
        'Menjalankan Berbagai Macam Proker.',
        'Mengadakan Kegiatan-Kegiatan.',
        'Melaksanakan Kegiatan MPLS & LDKS.'
      ]
    },
    {
      tanggal: '18-Mei-2024 - 29-Jun-2024',
      jabatan: 'Tim Media HappyMeet',
      tugas: [
        'Membuat Poster Utama.',
        'Membuat Design Acara.',
        'Mendokumentasikan Kegiatan.'
      ]
    }
  ];

  return (
    <section
      id="experience"
      className="bg-white shadow-md py-10 my-16 max-w-5xl mx-auto px-6 sm:px-10 lg:px-12"
    >
      <h2 className="text-3xl font-bold mb-12 border-b-4 border-orange-600 w-max pb-1">
        Pengalaman
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {pengalaman.map((item, index) => (
          <div
            key={index}
            className="relative pl-8 border-l-4 border-red-400"
          >
            {/* Titik bulat merah */}
            <span className="absolute -left-4 top-3 w-5 h-5 bg-red-500 rounded-full border-2 border-white shadow-md"></span>

            {/* Isi */}
            <span className="block text-sm text-gray-500 mb-1">{item.tanggal}</span>
            <h3 className="text-xl font-semibold text-gray-900">{item.jabatan}</h3>
            <ul className="list-disc ml-6 mt-3 text-gray-700 space-y-1">
              {item.tugas.map((tugas, i) => (
                <li key={i}>{tugas}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
