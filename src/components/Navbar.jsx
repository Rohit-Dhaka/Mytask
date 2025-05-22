




import React, { useState } from "react";
import Logo from "../assets/png/next-g-classes-logo.png";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { FaChevronDown } from 'react-icons/fa';
import { MdEmail, MdPhone } from "react-icons/md";

const Navbar = () => {
  const [show, setShow] = useState(false);
  return (
    <nav  classname="   relative   ">
      <div className="bg-[#f2184f] py-[5px] lg:block hidden">
        
        <div className="container">
          <div className="flex  justify-between items-center">
            <div className="flex gap-[15px]">
              <a
                href="tel:+91-7503301775"
                className="text-white font-roboto text-[14px] font-normal flex items-center gap-1  "
              >
                <MdPhone />
                +91-7503301775
              </a>
              <a
                href="tel:+91-7503301775"
                className="text-white font-roboto text-[14px] font-normal   flex items-center gap-1"
              >
                <FaWhatsapp />
                +91-7503301775
              </a>

              <a
                href="mailto:nextgclasses@gmail.com"
                className="text-white font-roboto text-[14px] font-normal   flex items-center gap-1"
              >
                <MdEmail className="hover:text-blue-500" />
                nextgclasses@gmail.com
              </a>
            </div>
            <div className="flex">
              <span className="text-white font-roboto text-[14px] font-normal  ">
                Follow Us:
              </span>
              <div className="flex gap-4 ps-2">
                <a href="https://www.facebook.com/nextgclasses" target="_blank">
                  <FaFacebook className="text-white" />
                </a>
                <a
                  href="https://x.com/i/flow/login?redirect_after_login=%2Fnextgclasses"
                  target="_blank"
                >
                  <FaTwitter className="text-white" />
                </a>
                <a
                  href="https://www.linkedin.com/company/nextgclasses/"
                  target="_blank"
                >
                  <FaLinkedin className="text-white" />
                </a>
                <a
                  href="https://www.instagram.com/nextgclasses/"
                  target="_blank"
                >
                  <FaInstagram className="text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="shadow-nav-shadow">
        <div className="container ">
          <div className="flex justify-between items-center">
            <a href="">
              <img src={Logo} alt="" className="lg:h-[90px]  h-[55px]" />
            </a>
            <div
              className={` ${
                show ? "navhide" : "navshow"
              } menulist flex xl:gap-5 lg:gap-3 max-lg:absolute items-center max-lg:bg-gray-700 max-lg:w-full max-lg:h-[100vh]  max-lg:duration-300   max-lg:left-0 max-lg:flex-col  max-lg:items-start  max-lg:z-40`}
            >
              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full">
                <a
                  href=""
                  className="text-[##273044] font-normal text-[16px] max-lg:text-white    font-roboto "
                >
                  Home
                </a>
              </ul>
              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full hover:text-[#f2184f]">
                <a
                  href=""
                  className="text-[##273044] font-normal text-[16px] max-lg:text-white    font-roboto hover:text-[#f2184f]"
                >
                  About Us
                </a>
              </ul>

              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full">
                <div className="relative group">
                  <a to="/" className="hover:text-[#f2184f] max-lg:justify-between   flex items-center gap-2 max-lg:text-white">
                    Courses
                    <FaChevronDown className="text-[#273044] text-[14px] max-lg:text-white"/>
                  </a>

                  <div className="lg:absolute left-0 mt-2  lg:bg-white text-[##273044] rounded shadow-lg hidden group-hover:block transition-opacity duration-300 z-20 pointer-events-auto">
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px]   max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Web Designing
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Web Development
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px]  max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Digital Marketing
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Salesforce
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Graphic Designing And
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Video Editing
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Computer Network
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:text-white max-lg:px-[5%] text-nowrap leading-[45px] text-white bg-[#f2184f] cursor-pointer"
                    >
                      View All Category
                    </a>
                  </div>
                </div>
              </ul>
              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full hover:text-[#f2184f]">
                <a
                  href=""
                  className="text-[##273044] font-normal text-[16px] max-lg:text-white    font-roboto"
                >
                  Master IT Courses
                </a>
              </ul>
              <ul className="max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full ">
                <div className="relative group">
                  <a to="/" className="hover:text-[#f2184f] max-lg:justify-between  max-lg:py-[10px] flex items-center gap-2  max-lg:text-white border-b-[1px] border-solid border-white">
                    Blog
                    <FaChevronDown className="text-[#273044] text-[14px] max-lg:text-white"/>
                  </a>

                  <div className="lg:absolute left-0 mt-2  lg:bg-white text-[##273044] rounded lg:shadow-lg hidden  group-hover:block transition-opacity duration-300 z-20 pointer-events-auto">
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Web Designing
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Web Development
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white  text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Digital Marketing
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white  text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Salesforce
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white  text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Graphic Designing And
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white  text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Video Editing
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white  text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      Computer Network
                    </a>
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white  text-nowrap leading-[45px] text-white bg-[#f2184f] cursor-pointer"
                    >
                      View All Category
                    </a>
                  </div>
                </div>
              </ul>
              <ul className="lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full">
                {" "}
                <div className="relative group">
                  <a to="/" className="hover:text-[#f2184f] flex   max-lg:justify-between  max-lg:py-[10px]  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white  items-center gap-2 max-lg:text-white">
                    Industrial Traing
                    <FaChevronDown className="text-[#273044] text-[14px] max-lg:text-white"/>
                  </a>

                  <div className="lg:absolute left-0 mt-2  lg:bg-white text-[##273044]  rounded shadow-lg hidden  group-hover:block transition-opacity  z-20 pointer-events-auto duration-300 ease-linear">
                    <a
                      to="/"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      BCA Students
                    </a>
                    <a
                      to="/services/mobile"
                      className="block max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      MCA Students
                    </a>
                    <a
                      to="/services/design"
                      className="block max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer"
                    >
                      B.Tech (CS) Students
                    </a>
                    <a
                      to="/services/design"
                      className="block max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer "
                    >
                      B.Tech Electrical Students
                    </a>
                    <a
                      to="/services/design"
                      className="block  max-lg:border-b-[1px] max-lg:border-solid max-lg:border-white lg:ps-[25px] lg:pe-[10px] max-lg:px-[5%] max-lg:text-white text-nowrap leading-[45px] hover:text-[#f2184f] cursor-pointer "
                    >
                      BSC(IT) Students
                    </a>
                  </div>
                </div>
              </ul>
              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full hover:text-[#f2184f]">
                <a
                  href=""
                  className="text-[##273044] font-normal text-[16px] max-lg:text-white    font-roboto"
                >
                  Gallery
                </a>
              </ul>
              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full hover:text-[#f2184f]">
                <a
                  href=""
                  className="text-[##273044] font-normal text-[16px] max-lg:text-white    font-roboto"
                >
                  Projects
                </a>
              </ul>
              <ul className="max-lg:py-[10px] max-lg:px-[5%] max-lg:border-b-[1px] border-solid border-white max-lg:w-full hover:text-[#f2184f]">
                <a
                  href=""
                  className="text-[##273044] font-normal text-[16px] max-lg:text-white    font-roboto"
                >
                  Contact
                </a>
              </ul>
            </div>
            <div
              className="menuicon hidden max-lg:block z-30"
              onClick={(e) => setShow(!show)}
            >
              <span className="h-[3px] w-[22px] bg-[#273044] block"></span>
              <span className="h-[3px] w-[22px] bg-[#273044] block my-[3px]"></span>
              <span className="h-[3px] w-[22px] bg-[#273044] block"></span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
