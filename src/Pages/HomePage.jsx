import React from 'react'
import Banner from './Banner'
import Service from './Service'
import BrandsCarousel from './BrandsCarousel'
import Navber from './Navigation/Navber'
import Sales from './Sales'
import Carousel from './Carousel'



export default function HomePage() {
  return (
    <div>
  <Banner></Banner>
  <Service></Service>
  <BrandsCarousel />
  <Sales></Sales>
  <Carousel></Carousel>
    </div>
  )
}
