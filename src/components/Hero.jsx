import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import './style.css';
import firstSlide from '../assets/traveler-man-has-walk-with-backpack-carries-necessary-things-trip-looks-through-binoculars-has-glad-look-wears-casual-clothes.jpg';
import secSlide from '../assets/create a image Start your own group and bring like-minded people together. reletent for this website.jpg'
import thirdSlide from '../assets/create a image Post updates, tips, and engage deeply with your group members.jpg'
import forthSlide from '../assets/create a image that relevent title Discover Events and Join meetups and live sessions that match your hobbies and skills..jpg'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function Hero() {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div className='md:flex items-center justify-between gap-8 px-6 py-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white'>
          <div className='md:w-6/12 space-y-4'>
            <h3 className='text-5xl md:text-6xl font-bold'>Find Your Tribe</h3>
            <p className='text-lg'>Explore communities built around your favorite hobbies and interests.</p>
            <button className='px-6 py-2 mt-4 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition'>
              Explore Groups
            </button>
          </div>
          <div className='md:w-6/12 flex justify-center mt-6 md:mt-0'>
            <img src={firstSlide} alt="Find your tribe" className='w-[500px] h-[400px] rounded-md shadow-lg' />
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 2 */}
      <SwiperSlide>
        <div className='md:flex items-center justify-between gap-8 px-6 py-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white'>
          <div className='md:w-6/12 space-y-4'>
            <h3 className='text-5xl md:text-6xl font-bold'>Create Your Group</h3>
            <p className='text-lg'>Start your own group and bring like-minded people together.</p>
            <button className='px-6 py-2 mt-4 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition'>
              Create Group
            </button>
          </div>
          <div className='md:w-6/12 flex justify-center mt-6 md:mt-0'>
            <img src={secSlide} alt="Create a group" className='w-[500px] h-[400px] rounded-md shadow-lg' />
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 3 */}
      <SwiperSlide>
        <div className='md:flex items-center justify-between gap-8 px-6 py-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white'>
          <div className='md:w-6/12 space-y-4'>
            <h3 className='text-5xl md:text-6xl font-bold'>Share Your Passion</h3>
            <p className='text-lg'>Post updates, tips, and engage deeply with your group members.</p>
            <button className='px-6 py-2 mt-4 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition'>
              Start Sharing
            </button>
          </div>
          <div className='md:w-6/12 flex justify-center mt-6 md:mt-0'>
            <img src={thirdSlide} alt="Share your passion" className='w-[500px] h-[400px] rounded-md shadow-lg' />
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 4 */}
      <SwiperSlide>
        <div className='md:flex items-center justify-between gap-8 px-6 py-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white'>
          <div className='md:w-6/12 space-y-4'>
            <h3 className='text-5xl md:text-6xl font-bold'>Discover Events</h3>
            <p className='text-lg'>Join meetups and live sessions that match your hobbies and skills.</p>
            <button className='px-6 py-2 mt-4 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition'>
              Browse Events
            </button>
          </div>
          <div className='md:w-6/12 flex justify-center mt-6 md:mt-0'>
            <img src={forthSlide} alt="Discover events" className='w-[500px] h-[400px] rounded-md shadow-lg' />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
