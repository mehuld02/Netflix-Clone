import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Swipper.css";

export default function Swipper() {
  return (
    <>
      <div class="trending-section">
        <h2>Trending Now</h2>
      </div>
      <div>
        <Swiper
          modules={[Navigation]}
          navigation={true}
          spaceBetween={30}
          slidesPerView={4}
        >
          <SwiperSlide>
            <div className="card1">
              <img src="src\assets\hit.png" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card1">
              <img src="src\assets\retro.png" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card1">
              <img src="src\assets\chhava.png" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card1">
              <img src="src\assets\ro.png" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card1">
              <img src="src\assets\jaat5.png" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card1">
              <img src="src\assets\skiandar6.png" />
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="card1">
              <img src="src\assets\image7.jpg" />
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="card1">
              <img src="src\assets\image8.jpg" />
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="card1">
              <img src="src\assets\image9.jpg" />
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="card1">
              <img src="src\assets\image10.jpg"/>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}
