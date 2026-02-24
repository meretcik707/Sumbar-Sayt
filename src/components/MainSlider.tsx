import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay, Navigation, Thumbs } from "swiper/modules"
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"
import type { Swiper as SwiperType } from "swiper";

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

function Banner() {
  const [thumbs, setThumbs] = useState<SwiperType | null>(null)

  const bannerImages = [
    "../src/assets/images/Banner/banner1.png",
    "../src/assets/images/Banner/banner2.png",
    "../src/assets/images/Banner/banner3.png",
    "../src/assets/images/Banner/banner4.jpg",
    "../src/assets/images/Banner/banner5.jpg",
    "../src/assets/images/Banner/banner6.jpg",
    "../src/assets/images/Banner/banner7.webp",
    "../src/assets/images/Banner/banner8.jpg",
  ];

  return (
    <div className="w-full">
      {/* Konteýner ölçeglerini Home.tsx-e görä awtomatiki sazlar ýaly w-full etdim */}
      <div className="rounded overflow-hidden relative w-full h-120 border-2 border-black shadow-2xl group">
        <Swiper
          loop={true}
          speed={1500} // Geçişleriň has ýumşak bolmagy üçin
          modules={[Pagination, Autoplay, Navigation, Thumbs]}
          navigation={{
            nextEl: ".btn-next",
            prevEl: ".btn-prev",
          }}
          pagination={{ clickable: true }}
          autoplay={{ 
            delay: 5000,
            disableOnInteraction: false 
          }}
          className="h-full 
            [&_.swiper-pagination-bullet]:bg-white! 
            [&_.swiper-pagination-bullet]:w-8! 
            [&_.swiper-pagination-bullet]:h-1! 
            [&_.swiper-pagination-bullet]:rounded-none! 
            [&_.swiper-pagination-bullet-active]:bg-red-600!"
        >
          {bannerImages.map((img, index) => (
            <SwiperSlide key={index} className="overflow-hidden">
              {/* ANIMASIÝA ŞU ÝERDE: swiper-slide-active bolanda surat ulalýar */}
              <div className="w-full h-full overflow-hidden">
                <img 
                  className="w-full h-full object-cover transition-transform duration-[5000ms] ease-out scale-100 swiper-slide-active:scale-110" 
                  src={img} 
                  alt={`banner-${index}`} 
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Çep Düwme (Prev) */}
        <button className="btn-prev absolute top-0 left-0 h-full z-10 px-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
          <IoIosArrowBack size={50} className="relative z-1" />
        </button>

        {/* Sag Düwme (Next) */}
        <button className="btn-next absolute top-0 right-0 h-full z-10 px-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="absolute inset-0 bg-gradient-to-l from-black/50 to-transparent" />
          <IoIosArrowForward size={50} className="relative z-1" />
        </button>
      </div>
    </div>
  )
}

export default Banner