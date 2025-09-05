import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Grid from "./Grid";
import empty from "../images/empty.png";

function Favourites() {
  const data = useSelector((state) => state.data.products);

  let favourites = data.filter((e) => e.isFavourite === true);

  return (
    <div>
      <div className="mb-[26px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to="/favourites">Избранное</Link>
        </p>
      </div>
      {favourites.length === 0 ? (
        <div>
          <div className="mt-[80px]">
            <div className="mb-[30px]">
              <img src={empty} alt="img" className="mx-auto" />
            </div>
            <div>
              <p className="text-[30px] text-center">
                Не было выбрано не одного товара{" "}
              </p>
            </div>
            <div className="mx-auto max-w-[330px] w-full mt-[60px] border-2 border-black rounded-[30px]">
              <Link to='/'>
                <button className="mx-auto max-w-[330px] w-full py-[14px]">
                  Выбрать товар
                </button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <Grid arr={favourites} />
      )}
    </div>
  );
}

export default Favourites;
