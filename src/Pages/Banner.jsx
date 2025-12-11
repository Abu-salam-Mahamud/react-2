import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import img1 from "../assets/banner/banner1.png"
import bannerImg2 from "../assets/banner/banner2.png"
import bannerImg3 from "../assets/banner/banner3.png"
const Banner = () => {
  return (
    <div className='mt-3'>


        <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false}>
          <div className="overflow-hidden">
            <img src={img1} alt="banner-1" className="w-full h-auto object-cover" />
          </div>
          <div className="overflow-hidden">
            <img src={bannerImg2} alt="banner-2" className="w-full h-auto object-cover" />
          </div>
          <div className="overflow-hidden">
            <img src={bannerImg3} alt="banner-3" className="w-full h-auto object-cover" />
          </div>
        </Carousel>
    </div>
   
  )
}

export default Banner
