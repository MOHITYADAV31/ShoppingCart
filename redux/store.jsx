import { configureStore } from "@reduxjs/toolkit";
import { CartSlice } from "./slices/CartSlice.jsx";
// import CardReducer from './slices/CartSlice.jsx'



export const store = configureStore({
  reducer:{
    cart: CartSlice.reducer,
  },
});