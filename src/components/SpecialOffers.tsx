import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const offers = [
  { id: 1, image: "/src/assets/images/product1.jpg" },

    { id: 2, image: "/src/assets/images/product2.jpg" },

    { id: 3, image: "/src/assets/images/product3.jpg" },

    { id: 4, image: "/src/assets/images/product4.jpg" },

    { id: 5, image: "/src/assets/images/product5.jpg" },

    { id: 6, image: "/src/assets/images/product6.jpg" },

    { id: 7, image: "/src/assets/images/product7.jpg" },

    { id: 8, image: "/src/assets/images/product8.jpg" },

    { id: 9, image: "/src/assets/images/product9.jpg" },
];

function SpecialOffers() {
    return (
        // w-300 ýerine w-full ulanmak maslahat berilýär, sebäbi konteýnerden çykyp biler
        <div className="w-290 bg-white -mt-4 overflow-hidden border-black"> 

            <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={5}        // Suratlaryň arasyny doly ýapmak üçin 0 edeliň
                slidesPerView={4}
                slidesPerGroup={1}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    320: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 },
                }}
                className="mySwiper h-64" // Swiper-iň özüne belli bir beýiklik bereliň
            >
                {offers.map((item) => (
                    <SwiperSlide key={item.id} className="h-full">
                        {/* h-full goşuldy we padding (p-3) aýryldy, suratyň gyrasynda boşluk galmaz ýaly */}
                        <div className="relative group w-full h-full border-r border-black overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.title}
                                // object-cover: suraty gyşartman, ähli ýeri doldurýar
                                // w-full h-full: konteýneri doly tutýar
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            
                            {/* Yazgyny suratyň üstünde ýa-da aşagynda has owadan görkezmek üçin: */}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2">
                                <h5 className="text-white text-xs font-bold truncate text-center">
                                    {item.title}
                                </h5>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default SpecialOffers;