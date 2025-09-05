import React, { useState } from "react";
import { Link } from "react-router-dom";

function Personal() {

  const  [ number, setNumber ] = useState()

  const handleChange = (event) => {
    let { value } = event.target;
    setNumber(value)
    console.log(number)
  }

  return (
    <div>
      <div className="mb-[40px]">
        <p className="text-[14px] max-[700px]:text-[20px] text-[#666666]">
          <Link to="/">Главная</Link>/<Link to="/personal">Личный кабинет</Link>
        </p>
      </div>
      <div className="mb-[40px]">
        <p className="text-[32px]">Войти или зарегистрироваться </p>
      </div>
      <form>
        <div>
          <input
            type="number"
            required
            placeholder="Номер телефона"
            onChange={handleChange}
            value={number}
            className="w-full max-w-[400px]  border-b border-[#666666] text-[#666666] outline-none focus:border-[#EBAB29] focus:border-b-2 placeholder:text-[#666666] pb-[10px]"
          />
        </div>
        <div className="mt-[50px]">
          <Link to={number ? '/info' : ''}>
            <button className="bg-black max-w-[400px] w-full py-[15px] rounded-[50px] text-white hover:bg-[#EBAB29] transition-[1s]">
              Вход
            </button>
          </Link>
        </div>
      </form>
      <div className="mt-[44px]">
        <p className="text-[14px]">
          Нажимая «Выслать код», я принимаю условия{" "}
          <u>
            соглашения о<br />
            конфиденциальности.
          </u>
        </p>
      </div>
    </div>
  );
}

export default Personal;
