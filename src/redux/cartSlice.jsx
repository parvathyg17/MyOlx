
import { createSlice } from "@reduxjs/toolkit";
import { db } from "../firebase/firebase";
import { doc, setDoc } from "firebase/firestore";

const initialState = {
  items: [],
  userId: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    
    setCart: (state, action) => {
      
      const filteredItems = (action.payload.items || []).filter(item => !item.sold);
      state.items = filteredItems;
      state.userId = action.payload.userId;

      
      if (state.userId) {
        localStorage.setItem(`cart_${state.userId}`, JSON.stringify(filteredItems));
      }
    },

    
    addToCart: (state, action) => {
      state.items.push(action.payload);

      if (state.userId) {
        const filtered = state.items.filter(item => !item.sold);
        localStorage.setItem(`cart_${state.userId}`, JSON.stringify(filtered));
        setDoc(doc(db, "carts", state.userId), { items: filtered });
      }
    },

    
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);

      if (state.userId) {
        const filtered = state.items.filter(item => !item.sold);
        localStorage.setItem(`cart_${state.userId}`, JSON.stringify(filtered));
        setDoc(doc(db, "carts", state.userId), { items: filtered });
      }
    },

    
   clearCart: (state, { payload }) => {
  if (state.userId && payload?.clearLocalStorage) {
    localStorage.removeItem(`cart_${state.userId}`);
    setDoc(doc(db, "carts", state.userId), { items: [] });
  }

  state.items = [];
  state.userId = null;
},

  },
});


export const { addToCart, removeFromCart, clearCart, setCart } = cartSlice.actions;
export default cartSlice.reducer;