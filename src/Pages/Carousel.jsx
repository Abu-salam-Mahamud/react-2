import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Carousel = () => {
  const reviews = [
    {
      name: "Awlad Hossin",
      designation: "Senior Product Designer",
      image: "/src/assets/tiny-deliveryman.png",
      review:
        "A posture corrector works by providing support and gentle alignment to your shoulders, back and spine, encouraging you to maintain proper posture throughout the day.",
    },
     {
      name: "Asif Hossin",
      designation: "Senior Product Designer",
      review:
        "A posture corrector works by providing support and gentle alignment to your shoulders, back and spine, encouraging you to maintain proper posture throughout the day.",
    },
    {
      name: "Rasel Ahmed",
      designation: "CTO",
      image: "/src/assets/big-deliveryman.png",
      review:
        "The posture corrector helps me stay aligned even after long working hours. It’s surprisingly comfortable!",
    },
    {
      name: "Nasir Uddin",
      designation: "CEO",
      image: "/src/assets/authImage.png",
      review:
        "Very effective and well designed. I’ve been using it daily and my posture improved a lot.",
    },
    {
      name: "Sabbir Hossain",
      designation: "Marketing Lead",
      image: "/src/assets/brand.png",
      review:
        "Easy to use and comfortable. I highly recommend this to anyone working long desk hours!",
    },
  ];

  return (

    <div className="bg-[#f3f5f4] py-20 relative">
      <div className="text-center mb-12">
        <img
          src="/src/assets/customer-top.png"
          alt="Customers"
          className="mx-auto mb-6 w-full max-w-sm"
        />
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          What our customers are saying
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Enhance posture, mobility, and well-being effortlessly with Posture Pro.
          Achieve proper alignment, reduce pain, and strengthen your body with ease!
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          centeredSlides={true}
          slidesPerView={3}
          spaceBetween={40}
          loop={true}
          pagination={{
            clickable: true,
            el: ".custom-pagination",
          }}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          className="pb-24"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card bg-white rounded-2xl shadow p-6 text-left h-full transition-all duration-300">
                <div className="text-green-400 text-4xl mb-3">“</div>
                <p className="text-gray-600 mb-6 leading-relaxed">{review.review}</p>
                <div className="border-b border-dotted border-gray-300 mb-4"></div>
                <div className="flex items-center gap-4">
                  <img
                    src={review.image}
                    alt={`${review.name} avatar`}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-[#0a3d3f]">{review.name}</h4>
                    <p className="text-gray-500 text-sm">{review.designation}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ✅ Arrows + Dots section moved further down */}
        <div className="flex items-center justify-center gap-3 absolute left-1/2 -bottom-16 -translate-x-1/2">
          <button className="custom-prev bg-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-gray-100 transition">
            ❮
          </button>

          <div className="custom-pagination flex gap-2"></div>

          <button className="custom-next bg-lime-400 w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-lime-500 text-gray-800 transition">
            ❯
          </button>
        </div>
      </div>

      {/* ✅ Slide Highlight + Blur Effects */}
      <style>{`
        .swiper-slide {
          opacity: 0.25;
          filter: blur(3px);
          transform: scale(0.9);
          transition: all 0.45s ease;
        }

        .swiper-slide-active {
          opacity: 1 !important;
          filter: blur(0px);
          transform: scale(1.15);
        }

        .swiper-slide-active .testimonial-card {
          box-shadow: 0px 12px 38px rgba(0,0,0,0.15);
        }

        .swiper-pagination-bullet {
          background-color: #bfc6cc;
          width: 7px;
          height: 7px;
          opacity: 1;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background-color: #8bc34a;
          width: 10px;
          height: 10px;
        }
      `}</style>
    </div>
  );
};

export default Carousel;
