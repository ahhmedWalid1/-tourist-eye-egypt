import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ImageGallery = ({ images }) => {
  if (!images || !images.length) return null;
  return (
    <div className="image-gallery">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={12}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        className="image-gallery-swiper"
      >
        {images.map((src) => (
          <SwiperSlide key={src}>
            <img src={src} alt="" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ImageGallery;


