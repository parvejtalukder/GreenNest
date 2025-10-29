import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Import required modules
import { Pagination, Navigation } from "swiper/modules";
import One from "./Sliders/One";
import Two from "./Sliders/Two";
import Three from "./Sliders/Three";

const Slider = () => {
  return (
    <div className="w-5/6 mx-auto my-8">
      <Swiper
        pagination={{ type: "progressbar" }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="rounded-2xl shadow-lg"
      >
        <SwiperSlide>
          <One></One>
        </SwiperSlide>

        <SwiperSlide>
          <Two></Two>
        </SwiperSlide>

        <SwiperSlide>
          <Three></Three>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;