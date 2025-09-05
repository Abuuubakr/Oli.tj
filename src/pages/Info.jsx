import React from "react";
import { Link } from "react-router-dom";
import add from "../images/addphoto.png";
import subtract2 from "../images/Subtract (4).png";
import photo from '../images/Group 354.png'
function Info() {
  return (
    <div>
      <div className="mb-[46px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to="/personal">Личный кабинет</Link>
          /<Link to="/info">Личная информация </Link>
        </p>
      </div>
      <div className="zakaz flex w-full rounded-[20px] max-[1100px]:hidden">
        <div className="p-[40px]  w-[50%]">
          <div className="mb-[33px]">
            <p className="text-[32px]">Личная информация</p>
          </div>
          <div className="mb-[30px]">
            <input
              type="text"
              placeholder="Имя Фамилия"
              className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div className="mb-[30px]">
            <input
              type="text"
              placeholder="Номер телефона"
              className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div className="mb-[40px]">
            <input
              type="text"
              placeholder="Адрес"
              className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div>
            <button className="bg-black w-full max-w-[400px] py-[15px] rounded-[50px] text-white hover:bg-[#EBAB29] transition-[1s]">
              Сохранить
            </button>
          </div>
        </div>
        {/* /-/-/-/-/-/-/-/-/- */}
        <div className="w-[50%] cursor-pointer">
          <img src={add} alt="img" className="w-full" />
        </div>
      </div>
      <div className="mx-auto rounded-[20px] max-w-[360px] w-full min-[1100px]:hidden">
        <div>
          <div className=" bg-[#f9f9f9]  px-[20px] pt-[20px] pb-[93px] mb-[-48px] rounded-[20px]">
            <div className="mb-[33px]">
              <p className="text-[32px]">Личная информация</p>
            </div>
            <div className="mb-[30px]">
              <input
                type="text"
                placeholder="Имя Фамилия"
                className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
              />
            </div>
            <div className="mb-[30px]">
              <input
                type="text"
                placeholder="Номер телефона"
                className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
              />
            </div>
            <div className="mb-[40px]">
              <input
                type="text"
                placeholder="Адрес"
                className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
              />
            </div>
            <div>
              <button className="bg-black w-full max-w-[400px] py-[15px] rounded-[50px] text-white  hover:bg-[#EBAB29] transition-[1s]">
                Сохранить
              </button>
            </div>
          </div>
        </div>
        <div>
          <img src={subtract2} alt="img" className="w-full"/>
        </div>
        <div>
          <img src={photo} alt="img" className="w-full"/>
        </div>
      </div>
    </div>
  );
}

export default Info;
