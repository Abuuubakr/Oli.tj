import { faBagShopping, faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
import "./grid.css";
import { useDispatch } from "react-redux";
import { addToBasket, addToFavourites } from "../reducers/Products";
import { Toaster, toast } from "react-hot-toast";

function Grid(props) {
  const { arr } = props;
  let dispatch = useDispatch();
  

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
    } else {
      toast("убрано из корзины", {
        icon: "✅",
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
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

  const style1 =
    "border-2 p-3 text-[20px] rounded-[30px] border-black bg-white text-black hover:bg-[#EBAB29]";
  const style2 =
    "border-2 p-3 text-[20px] rounded-[30px] border-black bg-[#EBAB29]";
  const style3 =
    "border-2 p-3 text-[20px] rounded-[30px] border-black hover:text-[#EBAB29]";
  const style4 =
    "border-2 p-3 text-[20px] rounded-[30px] border-black text-[#EBAB29]";

  return (
    <div>
      <div>
        <Toaster position="bottom-center" reverseOrder={true} />
      </div>
      <div className="mt-[50px]  grid gap-3 min-[1100px]:grid-cols-3 min-[760px]:grid-cols-2 ">
        {arr.map((e, i) => {
          return (
            <div
              className="grd h-[430px] w-[380px] mx-auto mb-[20px] rounded-[20px]"
              key={i}
            >
              <Link to={`/${e.id}`}>
                <div>
                  <img className="h-[380px]" src={e.img} alt="img" />
                </div>
              </Link>
              <div className="p-3  border-2 border-black rounded-[15px] flex items-center justify-between w-full relative bottom-[30px] bg-white">
                <div>
                  <p className="text-[18px] mb-[10px]">{e.name}</p>
                  <p className="text-[14px]">{`${e.price} C.`}</p>
                </div>
                <div className="flex">
                  <div className="cursor-pointer mr-[10px]">
                    <FontAwesomeIcon
                      icon={faBagShopping}
                      onClick={() => handleClick(e)}
                      // className="border-2 p-3 text-[20px] rounded-[30px] border-black bg-white text-black hover:bg-black hover:text-white"
                      className={e.isAdded ? style2 : style1}
                    />
                  </div>
                  <div className="cursor-pointer ">
                    <FontAwesomeIcon
                      icon={faHeart}
                      onClick={() => handleSelect(e)}
                      className={e.isFavourite ? style4 : style3}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Grid;
