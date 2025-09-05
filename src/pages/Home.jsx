import React from "react";
import bg from "../images/Rectangle 9.png";
import ArrowUp from "../images/ArrowUp.png";
import baby from "../images/baby-boy 1 (Traced).png";
import women from "../images/woman-avatar 1 (Traced).png";
import Contacts from "../Contacts";
import { Link } from "react-router-dom";
import './grid.css'
// import { Carousel } from 'antd';

import Grid from "./Grid";
import { Carousel } from "antd";  
import { useSelector } from "react-redux";

function Home() {

  const data = useSelector((state) => state.data.products)

  let news = data.filter((e) => e.category === 'kids')
  let arr = data.filter((e) => e.category === 'news')
  

  // const style1 = 'border-2 p-3 text-[20px] rounded-[30px] border-black'
  // const style2 = 'border-2 p-3 text-[20px] rounded-[30px] border-black bg-black text-white'

  return (
    <div>
      <div className="min-[1100px]:flex mx-auto items-center">
        <div className="mr-[30px] max-[1100px]:mb-[30px] min-[1100px]:w-[70%] w-full">
          <Carousel autoplay>
            <div>
              <img src={bg} alt="img" className="w-full" />
            </div>
            <div>
              <img src={bg} alt="img" className="w-full" />
            </div>
            <div>
              <img src={bg} alt="img" className="w-full" />
            </div>
          </Carousel>
        </div>
        <div className="flex min-[1100px]:flex-col max-[700px]:flex-col items-center justify-between min-[1100px]:w-[30%]">
          <div className="grd p-5 border border-[#404040] rounded-[20px] min-[1100px]:w-full w-[48%] max-[700px]:w-full max-[700px]:mb-[30px]  h-[190px] flex justify-between items-center">
            <div className="h-full flex flex-col justify-between">
              <div>
                <p className="text-[32px]">
                  Для <span className="text-[#EBAB29]">детей</span>
                </p>
              </div>
              <div>
                <button className="grd border-[1.5px] border-black py-1 px-5 rounded-[30px]">
                  <Link to="forkids">
                    <div className="flex items-center">
                      <img className="mr-[10px]" src={ArrowUp} alt="img" />{" "}
                      <p className="text-[14px]">Посмотреть</p>
                    </div>
                  </Link>
                </button>
              </div>
            </div>
            <div>
              <img src={baby} alt="img" />
            </div>
          </div>
          <div className="grd min-[1100px]:mt-[30px] p-5 border border-[#404040] rounded-[20px] min-[1100px]:w-full w-[48%] max-[700px]:w-full  h-[190px] flex justify-between items-center">
            <div className="h-full flex flex-col justify-between">
              <div>
                <p className="text-[30px]">
                  Для <span className="text-[#EBAB29]">женщин</span>
                </p>
              </div>
              <div>
                <button className="grd border-[1.5px] border-black py-1 px-5 rounded-[30px]">
                  <Link to="/forwomen">
                    <div className="flex items-center">
                      <img className="mr-[10px]" src={ArrowUp} alt="img" />{" "}
                      <p className="text-[14px]">Посмотреть</p>
                    </div>
                  </Link>
                </button>
              </div>
            </div>
            <div>
              <img src={women} alt="img" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-[50px]">
        <p className="text-[32px] max-[760px]:text-center">Новинки</p>
        <hr className="mt-[10px] max-[760px]:mx-auto bg-[#EBAB29] w-[68px] h-[2px] rounded-[6px]" />
      </div>
      <Grid arr={news} />
      <div className="mt-[50px]">
        <p className="text-[32px] max-[760px]:text-center">Хиты</p>
        <hr className="mt-[10px] max-[760px]:mx-auto bg-[#EBAB29] w-[68px] h-[2px] rounded-[6px]" />
      </div>
      <Grid arr={arr} />
      <div className="">
        <Contacts />
      </div>
    </div>
  );
}

export default Home;
