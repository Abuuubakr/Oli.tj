import React from "react";
import "./order.css";
import { Link } from "react-router-dom";
import subtract2 from "../images/Subtract (4).png";
import subtract3 from "../images/Subtract (3).png";

function Order() {
  return (
    <div>
      <div className="mb-[46px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to="/korzina">Корзина</Link>/
          <Link to="/order">Оформить заказ</Link>
        </p>
      </div>
      {/* ............ */}
      <div className="zakaz flex w-full rounded-[20px] max-[960px]:hidden">
        <div className="p-[40px]  w-[50%]">
          <div className="mb-[33px]">
            <p className="text-[32px]">Оформить заказ</p>
          </div>
          <div className="mb-[30px]">
            <input
              type="text"
              placeholder="Имя Фамилия"
              className="bg-inherit w-[400px] border-b border-[#C1C1C1] text-[#7C7C7C] outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div className="mb-[30px]">
            <input
              type="text"
              placeholder="Номер телефона"
              className="bg-inherit w-[400px] border-b border-[#C1C1C1] text-[#7C7C7C] outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div className="mb-[40px]">
            <input
              type="text"
              placeholder="Адрес"
              className="bg-inherit w-[400px] border-b border-[#C1C1C1] text-[#7C7C7C] outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div>
            <button className="bg-black w-[400px] py-[15px] rounded-[50px] text-white hover:bg-[#EBAB29] transition-[1s]">
              Подтвердить заказ
            </button>
          </div>
        </div>
        {/* /-/-/-/-/-/-/-/-/- */}
        <div className="py-[100px] pr-[40px] pl-[80px] w-[50%]">
          <div className="mb-[40px] flex justify-between">
            <div>
              <p className="text-[24px]">Товары на сумму:</p>
            </div>
            <div>
              <p className="text-[32px] text-[#EBAB29]">480 С.</p>
            </div>
          </div>
          <div className="mb-[40px] flex justify-between">
            <div>
              <p className="text-[24px]">Доставка:</p>
            </div>
            <div>
              <p className="text-[32px] text-[#EBAB29]">20 С.</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div>
              <p className="text-[24px]">Итого:</p>
            </div>
            <div>
              <p className="text-[32px] text-[#EBAB29]">500 С.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[340px] w-full mx-auto min-[960px]:hidden">
        <div className=" bg-[#f9f9f9]  px-[20px] pt-[20px] pb-[93px] mb-[-48px] rounded-[20px]">
          <div className="mb-[50px]">
            <p className="text-[24px] text-center">Оформить заказ</p>
          </div>
          <div className="mb-[70px]">
            <input
              type="text"
              placeholder="Имя Фамилия"
              className="bg-inherit w-full max-w-[400px] border-b border-[#C1C1C1] text-black outline-none  placeholder:text-[#7C7C7C] pb-[10px] focus:border-[#EBAB29] focus:border-b-2"
            />
          </div>
          <div className="mb-[70px]">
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
              Подтвердить заказ
            </button>
          </div>
        </div>
        <div>
          <img src={subtract2} alt="img" className="w-full" />
        </div>
        <div>
          <img src={subtract3} alt="img" className="w-full" />
        </div>
        <div className="bg-[#f9f9f9]  px-[20px] py-[100px] rounded-[20px] mt-[-45px]">
          <div className="mb-[40px] flex justify-between">
            <div>
              <p className="text-[14px]">Товары на сумму:</p>
            </div>
            <div>
              <p className="text-[22px] text-[#EBAB29]">480 С.</p>
            </div>
          </div>
          <div className="mb-[40px] flex justify-between">
            <div>
              <p className="text-[14px]">Доставка:</p>
            </div>
            <div>
              <p className="text-[22px] text-[#EBAB29]">20 С.</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div>
              <p className="text-[14px]">Итого:</p>
            </div>
            <div>
              <p className="text-[22px] text-[#EBAB29]">500 С.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Order;
