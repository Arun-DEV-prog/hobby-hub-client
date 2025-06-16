import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import './style.css'
import firstSlide from '../assets/traveler-man-has-walk-with-backpack-carries-necessary-things-trip-looks-through-binoculars-has-glad-look-wears-casual-clothes.jpg'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function Hero() {
  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
           <div className='  md:flex  space-y-3 justify-items-center gap-7 items-center pt-4 p-3 mt-4'>
                <div className='w-7/12 h-full mx-auto'>
                  <h3 className=' text-7xl dark:text-black'>Hobbies That <br /> Connect, <br /> Communites <br /> That Thrive</h3>
                 
                </div>
                 <div className='  mx-auto  '>
                     <div className=' w-[500px] h-[400px] col-span-2'>
                      <img src={firstSlide} alt="" className=' rounded-md shadow ' />
                      </div>
                      
                 </div>
                 
           </div>
           
        </SwiperSlide> 
        <SwiperSlide>
           <div className='  md:flex  space-y-3 justify-items-center gap-7 items-center pt-4 p-3 mt-4'>
                <div className='w-7/12 h-full mx-auto'>
                  <h3 className=' text-7xl dark:text-black'>Hobbies That <br /> Connect, <br /> Communites <br /> That Thrive</h3>
                 
                </div>
                 <div className='  mx-auto  '>
                     <div className=' w-[500px] h-[400px] col-span-2'>
                      <img src={firstSlide} alt="" className=' rounded-md shadow ' />
                      </div>
                      
                 </div>
                 
           </div>
           
        </SwiperSlide> 
        <SwiperSlide>
           <div className='  md:flex  space-y-3 justify-items-center gap-7 items-center pt-4 p-3 mt-4'>
                <div className='w-7/12 h-full mx-auto'>
                  <h3 className=' text-7xl dark:text-black'>Hobbies That <br /> Connect, <br /> Communites <br /> That Thrive</h3>
                 
                </div>
                 <div className='  mx-auto  '>
                     <div className=' w-[500px] h-[400px] col-span-2'>
                      <img src={firstSlide} alt="" className=' rounded-md shadow ' />
                      </div>
                      
                 </div>
                 
           </div>
           
        </SwiperSlide> 
        <SwiperSlide>
           <div className='  md:flex  space-y-3 justify-items-center gap-7 items-center pt-4 p-3 mt-4'>
                <div className='w-7/11 mx-auto'>
                  <h3 className=' text-7xl dark:text-black'>Hobbies That <br /> Connect, <br /> Communites <br /> That Thrive</h3>
                 
                </div>
                 <div className='  mx-auto  '>
                     <div className='  md:w-[500px] md:h-[400px] '>
                      <img src={firstSlide} alt="" className=' rounded-md shadow ' />
                      </div>
                      
                 </div>
                 
           </div>
           
        </SwiperSlide> 
        {/* <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide> */}
      </Swiper>
    </>
  );
}
