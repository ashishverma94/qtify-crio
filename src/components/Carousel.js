import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Card from "./Card";

function Carousel({ data, isSongs = false }) {
  return (
    <Swiper
      spaceBetween={20}
      modules={[Navigation]}
      navigation
      breakpoints={{
        320: { slidesPerView: 2 },
        640: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 6 },
      }}
      style={{ width: "100%", padding: "19px 0" }}
    >
      {data.map((item) => (
        <SwiperSlide key={item.id}>
          <Card 
          item={item} 
          isSongs={isSongs} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Carousel;
