import { createSlice } from "@reduxjs/toolkit";
import { data } from "react-router-dom";


const initialState = {

    cartItem: [],
    cartTotalAmout: 0,
    cartItemCount: 0
}

let CartSlice = createSlice({

    name: "cart",
    initialState,
    reducers: {
        addItem: (state, actions) => {


            if (state.cartItem.some((itm) => itm.id === actions.payload.id)) {
                alert("Already Adde")
            } else {
                let newItem2 = { ...actions.payload, qty: 1 }
                state.cartItem = [...state.cartItem, newItem2]
                state.cartItemCount = state.cartItem.length
            }




        },
        incrementQty: (state, actions) => {
            let prod = state.cartItem.find((item) => item.id == actions.payload.pId)
            prod.qty += 1


        },
        decrementQty: (state, actions) => {

            let prod = state.cartItem.find((item) => item.id == actions.payload.pId)
            prod.qty -= 1
            if (prod.qty <= 0) {
                state.cartItem = state.cartItem.filter((item) => item.id != actions.payload.pId)

            }

        },
        removeItem: (state, actions) => {
            state.cartItem = state.cartItem.filter((item) => item.id != actions.payload.pId)
            
        },
        calculateTotal: (state) => {
            let totalAmt = 0
            state.cartItem.forEach((item) => {
                totalAmt += item.price * item.qty
            })
            state.cartTotalAmout = totalAmt
        }

    }
})
export const { addItem, incrementQty, decrementQty, removeItem, calculateTotal } = CartSlice.actions
export default CartSlice.reducer