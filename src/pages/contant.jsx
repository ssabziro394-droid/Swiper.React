import img from '../assets/coint.png'
import img1 from '../assets/Mask group.png'
import group from '../assets/Group 10.png'
import imgSwiper from '../assets/Hotel cart 1.png'
import imgSwiper1 from '../assets/Hotel cart 2.png'
import imgSwiper3 from '../assets/Hotel cart 3.png'
import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import biikong from '../assets/booking.png'

import 'swiper/css';
import 'swiper/css/pagination';

import '../styles.css';

import { Autoplay, Pagination } from 'swiper/modules';


const Contant = () => {
    return (
        <>
            <div className='flex w-[80%] m-auto justify-between mt-[30px] items-center bg-[#F6FCF9] p-[20px]'>
                <div>
                    <img src={img} alt="" /> <br />
                    <div className='flex gap-[20px]'>
                        <img src={img1} alt="" />
                        <img src={img1} alt="" />
                    </div>
                </div>
                <div>
                    <p className='text-green-300 text-2xl'>London NW8 7JT England</p>
                    <h1 className='text-4xl pt-[20px]'>Danubius Hotel Regents Park</h1>
                    <div className='flex gap-[30px] items-center pt-[20px]'>
                        <h1>$200 Par Night |</h1>
                        <img src={group} alt="" />
                    </div>
                    <p className='pt-[20px] w-[400px]'>Как уже неоднократно упомянуто, базовые сценарии поведения пользователей рассмотрены исключительно в разрезе маркетинговых и финансовых предпосылок. Противоположная точка зрения подразумевает, что активно развивающиеся страны третьего мира обнародованы. Равным образом, новая модель организационной деятельности требует от нас анализа направлений прогрессивного развития. А ещё элементы политического процесса лишь добавляют фракционных разногласий и подвергнуты целой серии независимых исследований.</p>
                    <button className='bg-green-500 text-white px-[20px] py-[10px] mt-[20px] rounded-md hover:bg-green-600'>To book Now</button>
                </div>
            </div >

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

export default Contant
