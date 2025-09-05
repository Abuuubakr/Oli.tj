import React from "react";
import kids from "../images/kids.png";
import kids2 from "../images/kids2.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Grid from "./Grid";
import { Carousel } from "antd";
import { useSelector } from "react-redux";

function Forkids() {
  // const [ added, setAdded ] = useState(false)

  const data = useSelector((state) => state.data.products)

  let list = data.filter((e) => e.category === 'kids')

  let arr = [
    ...list,
    ...list,
    ...list,
  ]

  return (
    <div>
      <div className="mb-[26px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to="/forkids">Для детей</Link>
        </p>
      </div>
      <div className="mb-[50px] max-[500px]:hidden">
        <Carousel autoplay>
          <div>
            <img src={kids} alt="img" className="w-full" />
          </div>
          <div>
            <img src={kids} alt="img" className="w-full" />
          </div>
          <div>
            <img src={kids} alt="img" className="w-full" />
          </div>
        </Carousel>
      </div>
      <div className="mb-[50px] min-[500px]:hidden">
        <Carousel autoplay>
          <div>
            <img src={kids2} alt="img" className="w-full" />
          </div>
          <div>
            <img src={kids2} alt="img" className="w-full" />
          </div>
          <div>
            <img src={kids2} alt="img" className="w-full" />
          </div>
        </Carousel>
      </div>
      <Grid arr={arr} />
      <div className="mt-[50px]">
        <div className="text-center flex w-[200px] mx-auto">
          <div className="relative left-[20px]">
            <button>
              <FontAwesomeIcon
                className="text-[18px]  border-2 p-3 rounded-[50%] w-[20px] border-black"
                icon={faAngleLeft}
              />
            </button>
          </div>
          <div>
            <p className="w-[160px] mx-auto text-[18px] text-[#777777] py-[8px] border border-x-0 border-[#999999]">
              <span className="text-black">1</span> ... 23
            </p>
          </div>
          <div className="relative right-[20px]">
            <button>
              <FontAwesomeIcon
                className="text-[18px] border-2 p-3 rounded-[50%] w-[20px] border-black"
                icon={faAngleRight}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Forkids;
