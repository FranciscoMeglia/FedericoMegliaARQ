import { useState, useEffect } from "react";
// Images
import closeIcon from "../assets/closeIcon.png";
// Swipper core
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const ProjectCard = ({ title, desc, imgsPaths }) => {
  const [showModal, setShowModal] = useState(false);
  const [animateModal, setAnimateModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
    setTimeout(() => setAnimateModal(true), 10);
  };

  const closeModal = () => {
    setAnimateModal(false);
    setTimeout(() => setShowModal(false), 200);
  };

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
  }, [showModal]);

  return (
    <div className="w-[280px] h-[320px] rounded-lg">
      <div className="w-full h-9/12">
        <div className="w-full h-9/12 rounded-lg">
          <img src={imgsPaths[1]} alt="" className="h-full shadow-md" />
        </div>
        <h3 className="font-bold mt-1">{title}</h3>
        <p className="text-sm font-thin line-clamp-3">{desc}</p>
      </div>
      <div className="w-full h-3/12 flex flex-col items-start justify-end">
        <button
          onClick={() => openModal()}
          className="px-5 py-2 rounded-sm rounded-bl-4xl font-semibold text-white bg-black cursor-pointer hover:opacity-50 duration-200"
        >
          Ver más
        </button>
      </div>
      {/* MODAL */}
      {showModal && (
        <div
          className={`w-full h-full fixed inset-0 z-50 flex items-center justify-center bg-black/85 transition-opacity duration-200 ${
            animateModal ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`w-[800px] p-6 transform transition-all duration-200 max-[800px]:w-full ${
              animateModal ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <Swiper
              modules={[Navigation, Pagination, Scrollbar, A11y]}
              spaceBetween={50}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              onSwiper={(swiper) => console.log(swiper)}
              onSlideChange={() => console.log("slide change")}
              className="w-full h-[400px] rounded-xl relative max-[800px]:h-[200px]"
            >
              <div
                className="w-8 h-8 absolute right-2 top-2 z-50 rounded-sm rounded-tr-xl shadow-md bg-white cursor-pointer hover:opacity-50 duration-200 max-[800px]:w-6 max-[800px]:h-6"
                onClick={() => closeModal()}
              >
                <img src={closeIcon} alt="close icon" />
              </div>
              {imgsPaths?.map((img) => {
                return (
                  <SwiperSlide>
                    <img
                      className="w-full h-full"
                      src={img}
                      alt={`${img} foto`}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
            <div className="w-full h-200px mt-3 max-[800px]:h-auto">
              <h3 className="font-bold text-3xl text-white">{title}</h3>
              <p className="mt-2 text-sm font-thin text-white">{desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
