import img from '../assets/image (10).png'
import img1 from '../assets/video.png'
import img2 from '../assets/search button.png'
import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import imgSwiper from '../assets/Hotel cart 1.png'
import imgSwiper1 from '../assets/Hotel cart 2.png'
import imgSwiper3 from '../assets/Hotel cart 3.png'
import biikong from '../assets/booking.png'


import 'swiper/css';
import 'swiper/css/pagination';

import '../styles.css';

import { Autoplay, Pagination } from 'swiper/modules';


const Booking = () => {

    return (
        <>
            <div className='flex w-[80%] m-auto justify-between mt-[30px] items-center bg-[#F6FCF9] p-[20px]'>
                <div>
                    <h1 className='text-6xl'><b>Find your perfect <br /> place to stay</b></h1>
                    <p className='pt-[30px] text-2xl'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    <img className='mt-[30px]' src={img1} alt="" />
                </div>
                <div>
                    <img src={img} alt="" />
                </div>
            </div>
            <div>
                <img className=' absolute top-[480px] left-[220px]' src={img2} alt="" />
            </div>

            <div className='w-[80%] m-auto mt-[100px]'>
                <h1 className='text-5xl'> Our most popular Hotels</h1>
                <div className=' flex justify-between items-center'>
                    <p className='text-2xl pt-[20px]'>Lorem Ipsum is simply dummy text of the printing <br /> and typesetting industry.</p>
                    <button className='bg-[#EAF7F1] w-[120px] h-[30px] text-green-300 rounded-[10px]'>View All</button>
                </div>
            </div>

            <Swiper
                slidesPerView={3}
                spaceBetween={30}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                modules={[Autoplay, Pagination]}
                className="mySwiper"

            >
                <SwiperSlide><img src={imgSwiper} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper1} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper3} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper1} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper3} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper1} alt="" /></SwiperSlide>
                <SwiperSlide><img src={imgSwiper3} alt="" /></SwiperSlide>
            </Swiper>

            <div className='flex w-[80%] m-auto justify-between mt-[30px] items-center mt-[30px]'>
                <div>
                    <img src={biikong} alt="" />
                </div>
                <div>
                    <h1 className='text-4xl'>Discover our History</h1>
                    <p className='pt-[20px]'>Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry. Lorem Ipsum has been the industry's </p>
                    <p className='pt-[20px] w-[400px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    <button className='bg-green-500 text-white px-[20px] py-[10px] mt-[20px] rounded-md hover:bg-green-600'>Explore More</button>
                </div>
            </div>






        </>
    )
}

export default Booking
