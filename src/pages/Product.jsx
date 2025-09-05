import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faMinus,
  faPlus,
  faHeart
} from "@fortawesome/free-solid-svg-icons";
import Grid from "./Grid";
import { useDispatch, useSelector } from "react-redux";
import { addToBasket, addToFavourites, decrement, increment } from "../reducers/Products";
import { Toaster, toast } from "react-hot-toast";

function Product() {
  const data = useSelector((state) => state.data.products);
  const news = data.filter((e) => e.category === 'kids')

  const { id } = useParams();
  const product = data[id - 1];

  const [text, setText] = useState("Добавить в корзину");
  

  const decrease = (e) => {
    dispatch(decrement(e));
  };

  const dispatch = useDispatch();

  // let news = [
  //   {
  //     img: news1,
  //     name: "Распашонка",
  //     price: 150,
  //   },
  //   {
  //     img: news2,
  //     name: "Жилет флисовый",
  //     price: 250,
  //   },
  //   {
  //     img: news3,
  //     name: "Жилет флисовый black",
  //     price: 250,
  //   },
  //   {
  //     img: news4,
  //     name: "Комплект для девочки",
  //     price: 220,
  //   },
  //   {
  //     img: news5,
  //     name: "Костюм детский",
  //     price: 290,
  //   },
  //   {
  //     img: news6,
  //     name: "Спортивный костюм",
  //     price: 340,
  //   },
  // ];

  const handleClick = (e) => {
    dispatch(addToBasket(e));
    if (e.isAdded === false) {
      toast(`добавлено в корзину!`, {
        icon: "✅",
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      setText("Убрать из корзины");
    } else {
      toast("убрано из корзины", {
        icon: "✅",
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      setText("Добавить в корзину");
    }
  };

  const handleSelect = (e) => {
    dispatch(addToFavourites(e));
    if (e.isFavourite === false) {
      toast("добавлено в избранное!", {
        icon: "❤️",
        style: {
          borderRadius: "10px",
          background: "#EBAB29",
          color: "#fff",
        },
      });
    }
    else{
      toast("убрано из избранного!", {
        icon: "🖤",
        style: {
          borderRadius: "10px",
          background: "#EBAB29",
          color: "#fff",
        },
      });
    }
  };

  const getCategory = (e) => {
    if (e.category === "kids") {
      return "Для детей";
    } else if (e.category === "women") {
      return "Для женщин";
    } else if (
      (e.category === "news" && e.id === 8) ||
      (e.category === "news" && e.id === 11)
    ) {
      return "Для детей";
    } else {
      return "Для женщин";
    }
  };

  const getLink = (c) => {
    if(c === 'Для детей'){
      return '/forkids'
    }
    else{
      return '/forwomen'
    }
  }

  const category = getCategory(product)
  const link = getLink(category)

  const style3 =
    "border-2 p-3 text-[20px] rounded-[30px] border-black hover:text-[#EBAB29]";
  const style4 =
    "border-2 p-3 text-[20px] rounded-[30px] border-black text-[#EBAB29]";

  return (
    <div>
      <div>
        <Toaster position="bottom-center" reverseOrder={true} />
      </div>
      <div className="mb-[50px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to={link}>{category}</Link>
          <Link to="">/{product.name}</Link>
        </p>
      </div>
      <div className="flex max-[1000px]:flex-col max-[1000px]:items-center mx-auto">
        <div className="flex flex-col w-[100px] max-[1000px]:hidden mr-[30px]">
          <div className="mb-[30px] border-2 border-black rounded-[20px]">
            <img
              src={product.img}
              alt="img"
              className="w-[100px] h-[100px] rounded-[20px]"
            />
          </div>
          <div className="mb-[30px]">
            <img
              src={product.img}
              alt="img"
              className="w-[100px] h-[100px] rounded-[20px]"
            />
          </div>
          <div className="mb-[30px]">
            <img
              src={product.img}
              alt="img"
              className="w-[100px] h-[100px] rounded-[20px]"
            />
          </div>
          <div className="mb-[30px]">
            <img
              src={product.img}
              alt="img"
              className="w-[100px] h-[100px] rounded-[20px]"
            />
          </div>
        </div>
        {/* /./././/././././././. */}
        <div className="rounded-[20px]">
          <img
            src={product.img}
            alt="img"
            className="w-[550px] h-[550px] rounded-[20px]"
          />
        </div>
        {/* ././././././././././. */}
        <div className="flex flex-row items-center  w-full max-w-[550px]  justify-between min-[1000px]:hidden my-[20px] ">
          <div className="mb-[30px] mr-[5px] border-2 border-black rounded-[10px]">
            <img
              src={product.img}
              alt="img"
              className="w-[60px] h-[60px] rounded-[10px]"
            />
          </div>
          <div className="mb-[30px] mr-[5px]">
            <img
              src={product.img}
              alt="img"
              className="w-[60px] h-[60px] rounded-[10px]"
            />
          </div>
          <div className="mb-[30px] mr-[5px]">
            <img
              src={product.img}
              alt="img"
              className="w-[60px] h-[60px] rounded-[10px]"
            />
          </div>
          <div className="mb-[30px] mr-[5px]">
            <img
              src={product.img}
              alt="img"
              className="w-[60px] h-[60px] rounded-[10px]"
            />
          </div>
        </div>
        <div className="min-[1000px]:ml-[30px] w-full max-w-[480px] max-[1000px]:max-w-[550px] ml-[20px]   p-[40px] border-2 border-black rounded-[20px]">
          <p className="text-[34px] mb-[20px] max-[350px]:text-[24px]">
            {product.name}
          </p>
          <p className="text-[24px] mb-[45px]">{product.price} С.</p>
          <p className="text-[18px] mb-[15px]">Размер:</p>
          <div className="flex mb-[50px] flex-wrap">
            <div className="mb-[10px]">
              <p className="text-[14px] w-[45px] text-center mr-[10px] text-[#999999] p-[10px] border-2 border-[#999999] rounded-[40px]">
                31
              </p>
            </div>
            <div className="mb-[10px]">
              <p className="text-[14px] w-[45px] text-center mr-[10px] text-black p-[10px] border-2 border-black rounded-[40px]">
                31
              </p>
            </div>
            <div className="mb-[10px]">
              <p className="text-[14px] w-[45px] text-center mr-[10px] text-[#999999] p-[10px] border-2 border-[#999999] rounded-[40px]">
                32
              </p>
            </div>
            <div className="mb-[10px]">
              <p className="text-[14px] w-[45px] text-center mr-[10px] text-[#999999] p-[10px] border-2 border-[#999999] rounded-[40px]">
                33
              </p>
            </div>
            <div className="mb-[10px]">
              <p className="text-[14px] w-[45px] text-center mr-[10px] text-[#999999] p-[10px] border-2 border-[#999999] rounded-[40px]">
                34
              </p>
            </div>
          </div>
          <p className="text-[18px] mb-[15px]">Количество:</p>
          <div className="text-center flex w-[160px] ml-[-25px] mb-[40px]">
            <div className="relative left-[20px]">
              <button>
                <FontAwesomeIcon
                  className="text-[18px]  border-2 p-3 rounded-[50%] w-[20px] border-black"
                  icon={faMinus}
                  onClick={() => decrease(product)}
                />
              </button>
            </div>
            <div>
              <p className="w-[100px]  text-[18px] text-[#777777] py-[8px] border border-x-0 border-[#999999]">
                <span className="text-black">{product.amount}</span>
              </p>
            </div>
            <div className="relative right-[20px]">
              <button>
                <FontAwesomeIcon
                  className="text-[18px] border-2 p-3 rounded-[50%] w-[20px] border-black"
                  icon={faPlus}
                  onClick={() => dispatch(increment(product))}
                />
              </button>
            </div>
          </div>
          <div className="flex items-center">
            <div className="mr-[20px]">
              <button
                onClick={() => handleClick(product)}
                className="max-w-[400px] w-full px-12 py-[15px] text-white rounded-[50px] bg-black max-[400px]:hidden hover:bg-[#EBAB29] transition-[1s]"
              >
                {text}
              </button>
              <FontAwesomeIcon
                icon={faBagShopping}
                className="border-2 p-3 text-[20px] rounded-[30px] border-black bg-white text-black hover:bg-black hover:text-white min-[400px]:hidden"
              />
            </div>
            <div className="cursor-pointer ">
              <FontAwesomeIcon
                icon={faHeart}
                onClick={() => handleSelect(product)}
                className={product.isFavourite ? style4 : style3}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-[50px] mb-[170px]">
        <p className="text-[32px] mb-[20px]">Описание</p>
        <hr className="h-[2px] mb-[20px]" />
        <p className="text-[#666666] ">
          Универсальные кеды унисекс. Материал верха и подкладки – 100% хлопок.
          Удобные и повседневные кеды помогут создать современный городской
          образ, они имеют классическую шнуровку, которая надежно фиксирует
          обувь на ноге и широкую подошву из износостойкой термопластичной
          резины, что добавляет вашему образу стиля.
        </p>
      </div>
      <div>
        <p className="text-[32px] max-[760px]:text-center">
          Рекомендуемые товары{" "}
        </p>
        <hr className="mt-[10px] bg-[#EBAB29] w-[68px] h-[3px] rounded-[6px] max-[760px]:mx-auto" />
      </div>
      <Grid arr={news} />
    </div>
  );
}

export default Product;
