import React from "react";
import baby from "./images/baby.png";
import baby2 from "./images/baby2.png";
import "./Contacts.css";
import subtract from "./images/Subtract (1).png";
import subtract2 from "./images/Subtract (4).png";
import subtract3 from "./images/Subtract (3).png";

function Contacts() {
  return (
    <div className="mt-[100px] max-[900px]:mt-[50px]">
      <div className="flex max-[900px]:hidden w-full h-[376px]">
        <div className="w-[50%] mr-[-51px]">
          <img className="w-full h-full" src={baby} alt="img" />
        </div>
        <div className="z-10">
          <img src={subtract} alt="img" />
        </div>
        <div className="bg-black w-[50%] ml-[-50px] py-[67px] px-[100px] rounded-r-[20px] flex flex-col justify-between">
          <div className=" mb-[30px] text-start">
            <p className="text-white text-[36px] max-[1000px]:text-[28px]">
              Связатся с нами{" "}
            </p>
          </div>
          <div>
            <div className="mb-[30px]">
              <input
                type="number"
                placeholder="Номер телефона"
                className="w-full bg-black border-b border-[#666666] text-[#666666] outline-none  focus:border-[#EBAB29] focus:border-b-2 placeholder:text-[#666666] pb-[10px]"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Ваше сообщение"
                className="w-full bg-black border-b border-[#666666] text-[#666666] outline-none focus:border-[#EBAB29] focus:border-b-2 placeholder:text-[#666666] pb-[10px]"
              />
            </div>
          </div>
          <div className="mt-[35px]">
            <button className="w-full py-[11px] bg-[#666666] rounded-[50px] hover:bg-[#EBAB29] transition-[1s]">
              <p className="text-white text-[14px] ">Связатся с нами </p>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-[310px] mx-auto min-[900px]:hidden">
        <div className="h-[314px] mb-[-42.18px]">
          <img src={baby2} alt="img" className="h-full" />
        </div>
        <div>
          <img src={subtract2} alt="img" />
        </div>
        <div>
          <img src={subtract3} alt="img" />
        </div>
        <div className="bg-black px-[20px] pt-[60px] pb-[35px] mt-[-42.18px] rounded-[16px]">
          <div>
            <p className="text-[29px] text-white mb-[40px]">Связатся с нами </p>
          </div>
          <div className="mb-[30px]">
            <input
              type="number"
              placeholder="Номер телефона"
              className="w-full bg-black border-b border-[#666666] text-[#666666] outline-none  placeholder:text-[#666666] pb-[10px] text-[11px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div className="mb-[30px]">
            <input
              type="text"
              placeholder="Ваше сообщение"
              className="w-full bg-black border-b border-[#666666] text-[#666666] outline-none  placeholder:text-[#666666] pb-[10px] text-[11px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div>
            <button className="w-full py-[16px] bg-[#666666] rounded-[50px] hover:bg-[#EBAB29] transition-[1s]">
              <p className="text-white text-[11px]">Связатся с нами </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
