import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Grid from "./Grid";
import { useDispatch, useSelector } from "react-redux";
import empty from "../images/empty.png";
import { addToBasket, decrement, increment } from "../reducers/Products";
import { Toaster, toast } from "react-hot-toast";

function Korzina() {
  const data = useSelector((state) => state.data.products);
  const basket = data.filter((e) => e.isAdded === true);

  const dispatch = useDispatch();

  let news = data.filter((e) => e.category === "kids");

  const [ sum, setSum ] = useState(0)

  const decrease = (e) => {
    dispatch(decrement(e));
    if(e.amount > 1){
      setSum(sum - e.price)
    }
  };

  const increase = (e) => {
    dispatch(increment(e));
    setSum(sum + e.price)
  };

  const handleClick = (e) => {
    dispatch(addToBasket(e));
    toast("убрано из корзины", {
      icon: "✅",
      style: {
        borderRadius: "10px",
        background: "#333",
        color: "#fff",
      },
    });
    setSum(sum - (e.price * e.amount))
  };

  const getSum = (arr) => {
    let cnt = 0;
    arr.map((e) => {
      cnt += cnt + ((e.price * e.amount) - cnt)
      console.log(cnt)
      setSum(cnt)
      return null;
    })
  }

  useEffect(() => {
      getSum(basket)
  },[basket])

  return (
    <div>
      <div>
        <Toaster position="bottom-center" reverseOrder={true} />
      </div>
      <div className="mb-[50px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to="/korzina">Корзина</Link>
        </p>
      </div>
      <div className="mb-[30px]">
        <p className="text-[32px]">Корзина</p>
      </div>
      {basket.length === 0 ? (
        <div>
          <div className="mt-[60px] mb-[90px]">
            <div className="mb-[30px]">
              <img src={empty} alt="img" className="mx-auto" />
            </div>
            <div>
              <p className="text-[30px] text-center">
                Не было выбрано не одного товара{" "}
              </p>
            </div>
            <div className="mx-auto max-w-[330px] w-full mt-[60px] border-2 border-black rounded-[30px]">
              <Link to="/">
                <button className="mx-auto max-w-[330px] w-full py-[14px]">
                  Выбрать товар
                </button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="text-[rgb(127,127,127)] flex  mb-[20px] max-[1080px]:hidden">
            <p className="mr-[330px]">Название товара:</p>
            <p className="mr-[175px]">Цена:</p>
            <p className="mr-[160px]">Количество: </p>
            <p>Общая цена:</p>
          </div>
          <div className="mb-[30px] max-[800px]:hidden">
            {basket.map((e, i) => {
              return (
                <div
                  className="p-3 flex items-center justify-between  h-[100px] border-2 border-black mb-[20px] px-[20px] rounded-[20px]"
                  key={i}
                >
                  <Link to={`/${e.id}`} className="max-w-[300px] w-full">
                    <div className="flex items-center max-w-[300px] w-full">
                      <img
                        className="mr-[20px] w-[70px] h-[70px] rounded-[20px]"
                        src={e.img}
                        alt="img"
                      />
                      <p className="text-[24px]">{e.name}</p>
                    </div>
                  </Link>
                  <div>
                    <p className="text-[24px]">{`${e.price} C.`}</p>
                  </div>
                  <div>
                    <div className="text-center flex w-[160px]">
                      <div className="relative left-[20px]">
                        <button>
                          <FontAwesomeIcon
                            className="text-[18px]  border-2 p-3 rounded-[50%] w-[20px] border-black"
                            icon={faMinus}
                            onClick={() => decrease(e)}
                          />
                        </button>
                      </div>
                      <div>
                        <p className="w-[100px]  text-[18px] text-[#777777] py-[8px] border border-x-0 border-[#999999]">
                          <span className="text-black">{e.amount}</span>
                        </p>
                      </div>
                      <div className="relative right-[20px]">
                        <button>
                          <FontAwesomeIcon
                            className="text-[18px] border-2 p-3 rounded-[50%] w-[20px] border-black"
                            icon={faPlus}
                            onClick={() => increase(e)}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-[24px]">{`${e.price * e.amount} C.`}</p>
                  </div>
                  <div
                    onClick={() => handleClick(e)}
                    className="px-[17px] py-3 border-2 border-[#999999] cursor-pointer rounded-[30px] text-[#999999] hover:border-black hover:text-black"
                  >
                    <FontAwesomeIcon icon={faTrashCan} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mb-[30px] min-[800px]:hidden">
            {basket.map((e, i) => {
              return (
                <div
                  className="p-3  border-2 border-black mb-[20px] px-[20px] rounded-[20px] "
                  key={i}
                >
                  <div className="flex items-center justify-between mb-[20px]">
                    <div className="flex items-center max-w-[300px] w-full">
                      <img
                        className="mr-[20px] w-[70px] h-[70px] rounded-[20px]"
                        src={e.img}
                        alt="img"
                      />
                      <p className="text-[14px]">{e.name}</p>
                    </div>
                    <div>
                      <p className="text-[12px]">{`${e.price} C.`}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-center flex w-[160px]">
                        <div className="relative left-[20px]">
                          <button>
                            <FontAwesomeIcon
                              className="text-[18px]  border-2 p-3 rounded-[50%] w-[20px] border-black"
                              icon={faMinus}
                              onClick={() => decrease(e)}
                            />
                          </button>
                        </div>
                        <div>
                          <p className="w-[100px]  text-[18px] text-[#777777] py-[8px] border border-x-0 border-[#999999]">
                            <span className="text-black">{e.amount}</span>
                          </p>
                        </div>
                        <div className="relative right-[20px]">
                          <button>
                            <FontAwesomeIcon
                              className="text-[18px] border-2 p-3 rounded-[50%] w-[20px] border-black"
                              icon={faPlus}
                              onClick={() => increase(e)}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-[24px]">{`${
                        e.price * e.amount
                      } C.`}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="w-full max-w-[420px]  py-5 border-2 border-black mx-auto rounded-[20px]  h-[100px] flex justify-around mb-[40px]">
            <p className="text-[34px] ">Итого:</p>
            <p className="text-[34px]  text-[#EBAB29]">{sum} с.</p>
          </div>
          <div className="w-[330px] mx-auto mb-[80px]">
            <Link to="/order">
              <button className="py-[14px] bg-black text-white w-full  rounded-[50px] hover:bg-[#EBAB29] transition-[1s]">
                Оформить заказ
              </button>
            </Link>
          </div>
        </div>
      )}
      <div>
        <p className="text-[32px]">Рекомендуемые товары </p>
        <hr className="mt-[10px] bg-[#EBAB29] w-[68px] h-[3px] rounded-[6px]" />
      </div>
      <Grid arr={news} />
    </div>
  );
}

export default Korzina;
