import React from 'react'
import Classroom from '../assets/png/classroom-training1.png'
import Online from '../assets/png/online-training1.png'
import Bookademo from '../assets/png/book-demo.png'
import Enroll from '../assets/png/enroll.png'
import { FaCheck } from 'react-icons/fa';
const Card = () => {
  return (
    <section>
        <div className="container lg:pt-[100px] pb-[100px]  sm:translate-y-[-20px]  max-sm:pt-5  relative z-30">
            <div className="flex flex-wrap flex-row mx-[-12px] max-lg:justify-center">
                <div className="lg:w-3/12 max-sm:w-4/12 px-3">
                <div className="lg:p-5 p-[10px] shadow-custom-light  relative rounded-[10px] flex flex-col items-center hover:translate-y-[-10px] duration-300 lg:mr-[25px] max-lg:max-w-[138px]  bg-white ">
                    <div className="max-lg:absolute max-lg:h-[1px] max-lg:w-[90%] max-lg:bg-[#212d46] max-lg:bottom-0 max-lg:left-[5%]"></div>
                    <div className=" absolute h-[50px] w-[50px] rounded-full flex items-center justify-center bg-[#f42e64] right-[-25px] bottom-[10%] lg:flex max-lg:hidden">
                        <FaCheck className='text-white text-[22px]'/>
                    </div>
                    <img src={Classroom} alt=""  className='max-w-[65px]'/>
                    <h3 className='lg:text-[20px] text-[16px] font-open font-bold lg:mb-2 text-center text-[#1f2c44] text-nowrap'>Classroom <span className='lg:inline-block hidden'>Training</span></h3>
                    <p className='text-center pb-4 lg:block hidden'>100+ Courses Available</p>
                    <button className='text-white bg-[#263148] rounded-[30px] px-4 py-1  text-[14px] h-[30px] lg:block hidden'>View Detail</button>
                </div>
                </div>
                 <div className="lg:w-3/12  max-sm:w-4/12 px-3">
                <div className="lg:p-5 p-[10px] shadow-custom-light  relative rounded-[10px] flex flex-col items-center hover:translate-y-[-10px] duration-300 lg:mr-[25px] max-lg:max-w-[138px] bg-white ">
                    <div className="max-lg:absolute max-lg:h-[1px] max-lg:w-[90%] max-lg:bg-[#f42e64] max-lg:bottom-0 max-lg:left-[5%]"></div>
                    <div className=" absolute h-[50px] w-[50px] rounded-full flex items-center justify-center bg-[#f42e64] right-[-25px] bottom-[10%] lg:flex max-lg:hidden">
                        <FaCheck className='text-white text-[22px]'/>
                    </div>
                    <img src={Online} alt=""  className='max-w-[65px]'/>
                    <h3 className='lg:text-[20px] text-[16px] font-open font-bold lg:mb-2 text-[#1f2c44] text-center max-lg:text-wrap '>Online Training</h3>
                    <p className='text-center pb-4 lg:block hidden'>Join Live Virtual Trainings


</p>
                    <button className='text-white bg-[#263148] rounded-[30px] px-4 py-1  text-[14px] h-[30px] lg:block hidden'>View Detail</button>
                </div>
                </div>
                 <div className="lg:w-3/12 max-sm:w-4/12 px-3">
                <div className="lg:p-5 p-[10px] shadow-custom-light  relative rounded-[10px] flex flex-col items-center hover:translate-y-[-10px] duration-300 lg:mr-[25px] max-lg:max-w-[138px] bg-white ">
                    <div className="max-lg:absolute max-lg:h-[1px] max-lg:w-[90%] max-lg:bg-[#212d46] max-lg:bottom-0 max-lg:left-[5%]"></div>
                    <div className=" absolute h-[50px] w-[50px] rounded-full flex items-center justify-center bg-[#f42e64] right-[-25px] bottom-[10%] lg:flex max-lg:hidden">
                        <FaCheck className='text-white text-[22px]'/>
                    </div>
                    <img src={Bookademo} alt=""  className='max-w-[65px]'/>
                    <h3 className='lg:text-[20px] text-[16px] font-open font-bold lg:mb-2 text-[#1f2c44]  text-center '>Book A Demo</h3>
                    <p className='text-center pb-4 lg:block hidden'>Interact With Our Trainers </p>
                    <button className='text-white bg-[#263148] rounded-[30px] px-4 py-1  text-[14px] h-[30px] lg:block hidden'>View Detail</button>
                </div>
                </div>
                 <div className="w-3/12 px-3 lg:block hidden">
                <div className="p-5 shadow-custom-light  relative rounded-[10px] flex flex-col items-center hover:translate-y-[-10px] duration-300 mr-[25px]">
                    <div className=" absolute h-[50px] w-[50px] rounded-full flex items-center justify-center bg-[#f42e64] right-[-25px] bottom-[10%]">
                        <FaCheck className='text-white text-[22px]'/>
                    </div>
                    <img src={Enroll} alt=""  className='max-w-[65px]'/>
                    <h3 className='text-[20px] font-open font-bold mb-2 text-[#1f2c44] '>Enroll Now</h3>
                    <p className='text-center pb-4'>Enrole For New Batches.</p>
                    <button className='text-white bg-[#263148] rounded-[30px] px-4 py-1  text-[14px] h-[30px]'>View Detail</button>
                </div>
                </div>

            </div>

        </div>
    </section>
  )
}

export default Card
