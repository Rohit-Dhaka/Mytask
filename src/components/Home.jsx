import React from "react";
import A from "../assets/png/aa.png";
import Heroimg from "../assets/png/devwdi.jpeg";
const Home = () => {
  return (
    <section className="overflow-hidden">
      <div className="flex flex-row flex-wrap mx-[-12px] relative">
        <div className="w-9/12 px-3 z-10">
          <div className="lg:w-[75%] w-full absolute left-0   -z-10">
            <div className=" relative  h-[100%] bg-cover bg-center hero-img ">
  <div class="absolute inset-0 bg-light bg-opacity-60"></div>
              
              <img src={Heroimg} alt="" className="w-full" />
            </div>
          </div>
       



        <div className=" px-[5%] py-[10%]">
              <h1 className="text-white  font-open lg:text-[63px] sm:text-[48px] text-[30px]  font-bold">
            Next-G Classes
          </h1>
          <h4 className="text-white lg:text-[20px] sm:text-[16px] text-[13px] font-open max-w-[700px] ">
            More than 1000 students we have trained in last 8 years placed
            successfully in various Industry.{" "}
          </h4>
          <img src={A} alt="" className="sm:max-w-[320px] max-w-[150px]" />
        </div>
        </div>
        <div className="w-3/12 px-3 lg:block hidden">
          <form className="p-[15px]">
            <h2 className="text-[30px] text-[#1f2c44]  font-bold text-center mb-4">
              Request For Free Demo
            </h2>
            <input
              type="text"
              placeholder="Your Name"
              className="py-[5px] text-[#6c757d] px-5 border-[1px] border-solid border-[#ebebeb]   w-full rounded-[5px] mb-[15px] bg-[#fcfdff]"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="py-[5px] text-[#6c757d] px-5 border-[1px] border-solid border-[#ebebeb] w-full rounded-[5px] mb-[15px] bg-[#fcfdff]"
            />
            <input
              type="number"
              placeholder="Your Phone"
              className="py-[5px]  text-[#6c757d] px-5 border-[1px] border-solid border-[#ebebeb] w-full rounded-[5px] mb-[15px] bg-[#fcfdff]"
            />

            <select
              id="options"
              name="options"
              class="block py-[5px] text-[#6c757d]  px-5 border-[1px] border-solid border-[#ebebeb] w-full rounded-[5px] mb-[15px] bg-[#fcfdff]"
            >
              <option value="" className="">
                Select Your Course Here
              </option>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
              <option value="option3">Option 3</option>
            </select>

            <textarea
              placeholder="Your Message"
              className=" resize-none  py-[5px]  text-[#6c757d] px-5 border-[1px] border-solid border-[#ebebeb] w-full rounded-[5px] mb-[15px] bg-[#fcfdff]"
            ></textarea>

            <input
              type="submit"
              value="Submit"
              className="text-white bg-[#f2184f]  cursor-pointer  font-medium  py-[15px] px-[50px] rounded-[5px] w-full"
            />
          </form>
        </div>
      </div>
    </section>
  );
};

export default Home;
