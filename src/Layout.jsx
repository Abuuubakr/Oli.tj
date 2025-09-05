import React, { useEffect } from "react";
import Call from "./images/Call.png";
import logo from "./images/logo.png";
// import Favourites from "./images/Favourites.png";
import logoGray from "./images/logoGray.png";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { faHeart, faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Badge } from "@mui/material";
import { useSelector } from "react-redux";
import {  faFacebookF, faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.location.href = "#top";
  }, [pathname]);

  const badgeStyle = {
    "& .MuiBadge-badge": {
      backgroundColor: '#EBAB29',
      mt: "-7px",
      color : '#fff'
    }
  }

  const data = useSelector((state) => state.data.products);
  const badge = data.filter((e) => e.isAdded === true).length;

  return (
    <div>
      <div className="max-w-[1200px] max-[600px]:px-[20px] mx-auto" id="top">
        <div className="mb-[50px]">
          <div className="flex items-center justify-between py-10">
            <div className="flex items-center max-[440px]:hidden">
              <div>
                <img src={Call} alt="img" />
              </div>
              <div>
                <p className="text-[14px] ml-[10px] font-normal">
                  +99211075555
                </p>
              </div>
            </div>
            <div>
              <Link to="/">
                <img src={logo} alt="img" />
              </Link>
            </div>
            <div className="flex items-center">
              <NavLink
                to="/personal"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#EBAB29] text-[24px]"
                    : "text-[24px] hover:text-[#EBAB29]"
                }
              >
                <div className="cursor-pointer">
                  <FontAwesomeIcon icon={faUser} />
                </div>
              </NavLink>
              <div className="cursor-pointer mx-[20px]">
                <NavLink
                  to="/favourites"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#EBAB29] text-[24px]"
                      : "text-[24px] hover:text-[#EBAB29]"
                  }
                >
                  <div className="cursor-pointer">
                    <FontAwesomeIcon icon={faHeart} />
                  </div>
                </NavLink>
              </div>
              <div className="cursor-pointer">
                <NavLink to="/korzina">
                  {({ isActive }) => (
                    <>
                      <Badge
                        // color="error"
                        sx={badgeStyle}
                        badgeContent={badge}
                        // sx={{ mt: "-7px" }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="26"
                          height="26"
                          viewBox="0 0 26 26"
                          fill="none"
                        >
                          <path
                            d="M19.444 24.0211H6.55689C3.67432 24.0211 1.47692 21.4404 1.93643 18.5947L3.25978 10.3992C3.62593 8.13175 5.58337 6.46503 7.88024 6.46503H18.5969C20.9955 6.46503 23.0058 8.27829 23.2524 10.6641L24.0995 18.8596C24.3848 21.6201 22.2192 24.0211 19.444 24.0211Z"
                            stroke={isActive ? "#EBAB29" : "#000"}
                            stroke-width="2.5"
                          />
                          <path
                            d="M8.09619 7.31062V6.37242C8.09619 3.56631 10.371 1.2915 13.1771 1.2915C15.9832 1.2915 18.258 3.56631 18.258 6.37242V7.31062"
                            stroke={isActive ? "#EBAB29" : "#000"}
                            stroke-width="2.5"
                          />
                        </svg>
                      </Badge>
                    </>
                  )}
                </NavLink>
              </div>
            </div>
          </div>
          <div className="border-t border-[#404040]"></div>
        </div>
        <Outlet />
        <div className="mt-[100px] w-full">
          <hr className="w-full bg-[#404040] h-[2px]" />
          <div className="my-[40px] w-[40%] max-[500px]:mx-auto">
            <div>
              <img src={logoGray} alt="img" className="max-[500px]:mx-auto" />
            </div>
            <div className="mt-[50px] flex justify-between max-w-[300px] min-w-[180px]">
              <div className="cursor-pointer py-3 px-4 bg-[#666666] text-white  border rounded-[30px] hover:bg-[#EBAB29]">
                <FontAwesomeIcon  icon={faTiktok} />
              </div>
              <div className="cursor-pointer py-3 px-[19px] bg-[#666666] text-white  border rounded-[30px] hover:bg-[#EBAB29]">
                <FontAwesomeIcon icon={faFacebookF} />
              </div>
              <div className="cursor-pointer py-3 px-4 bg-[#666666] text-white  border rounded-[30px] hover:bg-[#EBAB29]">
                <FontAwesomeIcon icon={faPaperPlane} />
              </div>
              <div className="cursor-pointer py-3 px-4 bg-[#666666] text-white  border rounded-[30px] hover:bg-[#EBAB29]">
                <FontAwesomeIcon icon={faInstagram} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
