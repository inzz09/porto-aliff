import React, { useState } from "react";

// Import gambar hanya sekali per file
import abtImg from "../image/po9.png";
import todoImg from "../image/todo.jpg";
import naImg from "../image/na.jpg";
import llImg from "../image/ll.jpg";
import fotoImg from "../image/foto.jpg";
import po2Img from "../image/ui tb/to.png";
import reImg from "../image/ui tb/re.png";
import dasImg from "../image/ui tb/das.png";
import katImg from "../image/ui tb/kat.png";
import kat1Img from "../image/ui tb/kat1.jpg";
import barImg from "../image/ui tb/bar.jpg";
import lihImg from "../image/ui tb/lih.jpg";
import yarImg from "../image/ui tb/yar.jpg";
import baImg from "../image/ui tb/ba.jpg";
import selImg from "../image/ui tb/sel.jpg";
import perpusImg from "../image/po2.png";
import alayaImg from "../image/alaya/po3.jpg";
import kitaImg from "../image/alaya/kita.jpg";
import menuImg from "../image/alaya/menu.jpg";
import kontakImg from "../image/alaya/kontak.jpg";
import orgImg from "../image/or.jpg";
import tumImg from "../image/po8.png";
import heroImg from "../image/cila/hero.jpg";
import outImg from "../image/cila/out.jpg";
import udkImg from "../image/cila/udk.jpg";
import hubImg from "../image/cila/hub.jpg";
import fooImg from "../image/cila/foo.jpg";
import banImg from "../image/ban.jpg";
import naiImg from "../image/tum.jpg";
import posImg from "../image/pos.jpg";
import lautImg from "../image/laut.jpg";
import signImg from "../image/bit/sign.jpg";
import loginImg from "../image/bit/login.jpg";
import aboutImg from "../image/bit/about.jpg";
import kategoriImg from "../image/bit/kategori.jpg";
import kategori1Img from "../image/bit/kategori1.jpg";
import deskImg from "../image/bit/desk.jpg";
import bayarImg from "../image/bit/bayar.jpg";
import kaImg from "../image/ka.jpg";
import serImg from "../image/sertip.jpg";
type PortfolioItem = {
  title: string;
  category: string;
  imgs: string[]; // Banyak gambar per item
  tools: string;
  desk: string[];
};

const portfolioItems: PortfolioItem[] = [
  // baris porto1
  {
    title: "Nature Photography",
    category: "Photography",
    imgs: [tumImg],
    tools: "Kamera Handphone & Lightroom",
    desk: [
      "Bunga putih kuning di dedaunan hijau, simbol keindahan alam yang sederhana.",
    ],
  },
  {
    title: "UI Design",
    category: "UI/UX",
    imgs: [
      po2Img,
      reImg,
      dasImg,
      katImg,
      kat1Img,
      barImg,
      lihImg,
      yarImg,
      baImg,
      selImg,
    ],
    tools: "Figma",
    desk: ["Tampilan UI Design Toko Bangunan"],
  },
  {
    title: "CRUD",
    category: "Website",
    imgs: [perpusImg],
    tools: "Php + MySQL",
    desk: ["CRUD buku", "CRUD user"],
  },
// baris porto 2
   {
    title: "Street Photography",
    category: "Photography",
    imgs: [abtImg],
    tools: "Kamera Handphone & Lightroom",
    desk: [
      "Pria dan wanita berjalan di trotoar, dengan latar bangunan dan pepohonan dalam nuansa monokrom yang elegan.",
    ],
  },
   {
    title: "Poster Design",
    category: "Design",
    imgs: [posImg],
    tools: "Canva",
    desk: ["Design poster untuk sebuah acara."],
  },
  {
    title: "Web Todo List",
    category: "Website",
    imgs: [todoImg],
    tools: "Typescript + Tailwind + React",
    desk: ["CRUD buku", "CRUD user"],
  },
  // baris porto 3
    {
    title: "Portrait Photography",
    category: "Photography",
    imgs: [orgImg],
    tools: "Kamera Handphone & Lightroom",
    desk: ["Remaja berseragam berdiri di depan bangunan biru sederhana."],
  },
   {
    title: "Banner Design",
    category: "Design",
    imgs: [banImg],
    tools: "Canva",
    desk: ["Desain banner untuk sebuah acara sekolah."],
  },

  {
    title: "Company Website",
    category: "Website",
    imgs: [alayaImg, kitaImg, menuImg, kontakImg],
    tools: "Html + Css",
    desk: ["Company Profile"],
  },
  // baris porto 4
  {
    title: "Street Photography",
    category: "Photography",
    imgs: [llImg],
    tools: "Kamera Handphone & Lightroom",
    desk: [" Pasar tradisional ramai di bawah tenda biru besar."],
  },
  {
    title: "Thumbnail Streaming",
    category: "Design",
    imgs: [naiImg],
    tools: "Canva",
    desk: ["Thumbnail Youtube untuk acara live streaming perlombaan e-sport."],
  },
  {
    title: "UKM Website",
    category: "Website",
    imgs: [heroImg, outImg, udkImg, hubImg, fooImg],
    tools: "typescript + tailwind + react",
    desk: ["Ini adalah sebuah website untuk UKM"],
  },
// baris porto 5
  {
    title: "Urban Photography",
    category: "Photography",
    imgs: [fotoImg],
    tools: "Kamera Handphone & Lightroom",
    desk: ["Bangunan tua dengan dinding cokelat dan atap usang."],
  },
   {
    title: "UI Design",
    category: "UI/UX",
    imgs: [
      signImg,
      loginImg,
      aboutImg,
      kategoriImg,
      kategori1Img,
      deskImg,
      bayarImg,
    ],
    tools: "Figma",
    desk: ["Tampilan UI DesignToko Kue"],
  },
  {
    title: "Macro Photography",
    category: "Photography",
    imgs: [naImg],
    tools: "Kamera Handphone & Lightroom",
    desk: ["Daun tumbuhan hijau dengan tekstur kontras putih-hitam."],
  },
// baris porto 6
  {
    title: "Minimalist Photography",
    category: "Photography",
    imgs: [lautImg],
    tools: "Kamera Handphone & Lightroom",
    desk: ["Perahu merah meluncur di air tenang, latar langit mendung dan pantai, menciptakan suasana damai."],
  },
  {
    title: "Documentary Photography",
    category: "Photography",
    imgs: [kaImg],
    tools: "Kamera Handphone & Lightroom",
    desk: ["Siswi berpakaian tradisional dan modern berjalan di acara sekolah, dengan latar bangunan sederhana dan tali listrik."],
  },
   {
    title: "Sertifikat",
    category: "Design",
    imgs: [serImg],
    tools: "Canva",
    desk: ["Desain sertifikat untuk acara sekolah."],
  },
];

const categories = ["All", "UI/UX", "Design", "Website", "Photography"];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredItems =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const handleItemClick = (item: PortfolioItem) => {
    setSelectedItem(item);
    setCurrentSlide(0);
    setShowDetail(true);
  };

  const handleNext = () => {
    if (!selectedItem) return;
    setCurrentSlide((prev) => (prev + 1) % selectedItem.imgs.length);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    setCurrentSlide((prev) =>
      prev === 0 ? selectedItem.imgs.length - 1 : prev - 1
    );
  };

  return (
    <section
      id="portfolio"
      className="bg-white shadow-md py-10 my-16 px-6 md:px-12 max-w-5xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Portfolio</h2>
        <div className="border-b-4 border-orange-600 w-16 mt-2"></div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded border ${
              activeCategory === cat
                ? "bg-red-500 text-white"
                : "bg-white text-black border-gray-300 hover:bg-gray-200"
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => (
          <div
            key={idx}
            className="portfolio-item border rounded overflow-hidden shadow cursor-pointer"
            onClick={() => handleItemClick(item)}
          >
            <div className="aspect-[4/3] overflow-hidden rounded">
              <img
                src={item.imgs[0]}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-gray-600">{item.category}</p>
              <p className="text-sm text-gray-500 mt-1">{item.tools}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal dengan Carousel */}
      {showDetail && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
            <button
              onClick={() => setShowDetail(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl"
            >
              &times;
            </button>

            <div className="aspect-[4/3] overflow-hidden mb-4 relative rounded">
              <img
                src={selectedItem.imgs[currentSlide]}
                alt={`${selectedItem.title} ${currentSlide + 1}`}
                className="w-full h-full object-contain"
              />
              {selectedItem.imgs.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
                  >
                    ‹
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <h3 className="text-2xl font-bold mb-2">{selectedItem.title}</h3>
            <p className="text-gray-600 mb-2">{selectedItem.category}</p>
            <p className="text-sm text-gray-700 mb-1">
              <strong></strong> {selectedItem.tools}
            </p>
            <p className="text-sm text-gray-700">
              {selectedItem.desk[currentSlide] ?? selectedItem.desk[0]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
