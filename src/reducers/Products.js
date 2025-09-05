import { createSlice } from "@reduxjs/toolkit";
import news1 from "../images/news1.png";
import news2 from "../images/news2.png";
import news3 from "../images/news3.png";
import news4 from "../images/news4.png";
import news5 from "../images/news5.png";
import news6 from "../images/news6.png";
import kedi from "../images/kedi.png";
import img1 from "../images/img1.png";
import img3 from "../images/img3.png";
import img4 from "../images/img4.png";
import img6 from "../images/img6.png";
import img7 from "../images/img7.png";
import img8 from "../images/img8.png";


const slice = createSlice({
    name : 'data',
    initialState : {
        products : [
            {
                id : 1,
                img: news1,
                name: "Распашонка",
                price: 150,
                isFavourite : false,
                isAdded : false,
                category : 'kids',
                amount : 1
              },
              {
                id : 2,
                img: news2,
                name: "Жилет флисовый",
                price: 250,
                isFavourite : false,
                isAdded : false,
                category : 'kids',
                amount : 1
              },
              {
                id : 3,
                img: news3,
                name: "Жилет флисовый black",
                price: 250,
                isFavourite : false,
                isAdded : false,
                category : 'kids',
                amount : 1
              },
              {
                id : 4,
                img: news4,
                name: "Комплект для девочки",
                price: 220,
                isFavourite : false,
                isAdded : false,
                category : 'kids',
                amount : 1
              },
              {
                id : 5,
                img: news5,
                name: "Костюм детский",
                price: 290,
                isFavourite : false,
                isAdded : false,
                category : 'kids',
                amount : 1
              },
              {
                id : 6,
                img: news6,
                name: "Спортивный костюм",
                price: 340,
                isFavourite : false,
                isAdded : false,
                category : 'kids',
                amount : 1
              },
              {
                id : 7,
                img: img1,
                name: "Платье-жилет",
                price: 780,
                isFavourite : false,
                isAdded : false,
                category : 'news',
                amount : 1
              },
              {
                id : 8,
                img: kedi,
                name: "Кеды для детей",
                price: 120,
                isFavourite : false,
                isAdded : false,
                category : 'news',
                amount : 1
              },
              {
                id : 9,
                img: img3,
                name: "Джинсовая юбка",
                price: 540,
                isFavourite : false,
                isAdded : false,
                category : 'news',
                amount : 1
              },
              {
                id : 10,
                img: img4,
                name: "Футболка с принтом",
                price: 250,
                isFavourite : false,
                isAdded : false,
                category : 'news',
                amount : 1
              },
              {
                id : 11,
                img: news6,
                name: "Спортивный костюм",
                price: 340,
                isFavourite : false,
                isAdded : false,
                category : 'news',
                amount : 1
              },
              {
                id : 12,
                img: img6,
                name: "Футболка из хлопка",
                price: 350,
                isFavourite : false,
                isAdded : false,
                category : 'news',
                amount : 1
              },
              {
                id : 13,
                img: img4,
                name: "Футболка с принтом",
                price: 250,
                isFavourite : false,
                isAdded : false,
                category : 'women',
                amount : 1
              },
              {
                id : 14,
                img: img6,
                name: "Футболка из хлопка",
                price: 350,
                isFavourite : false,
                isAdded : false,
                category : 'women',
                amount : 1
              },
              {
                id : 15,
                img: img8,
                name: "Футболка с принтом",
                price: 240,
                isFavourite : false,
                isAdded : false,
                category : 'women',
                amount : 1
              },
              {
                id : 16,
                img: img7,
                name: "Платье с разрезом",
                price: 550,
                isFavourite : false,
                isAdded : false,
                category : 'women',
                amount : 1
              },
              {
                id : 17,
                img: img1,
                name: "Платье-жилет",
                price: 780,
                isFavourite : false,
                isAdded : false,
                category : 'women',
                amount : 1
              },
              {
                id : 18,
                img: img3,
                name: "Джинсовая юбка",
                price: 540,
                isFavourite : false,
                isAdded : false,
                category : 'women',
                amount : 1
              },
        ]
    },

    reducers : {
        addToBasket : (state, action) => {
            const { payload } = action
            state.products.map((e) => {
                if(e.id === payload.id){
                    e.isAdded = !e.isAdded
                }
            })
        },

        addToFavourites : (state, action) => {
            const { payload } = action
            state.products.map((e) => {
                if(e.id === payload.id){
                    e.isFavourite = !e.isFavourite
                }
            })
        },

        increment : (state, action) => {
          const { payload } = action
          state.products.map((e) => {
              if(e.id === payload.id){
                  e.amount = e.amount + 1
              }
          })
        },


        decrement : (state, action) => {
          const { payload } = action
          state.products.map((e) => {
              if(e.id === payload.id && payload.amount > 1){
                  e.amount = e.amount - 1
              }
          })
        },
    }
})

export const { addToBasket, addToFavourites, increment, decrement } = slice.actions
export default slice.reducer