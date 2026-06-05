import { createSlice } from "@reduxjs/toolkit";

const intitialState ={
    value:0
}

const addToCart = createSlice({
    name:'cart',
    intitialState,
    reducers:{
         addItem:(state)=>{
            state.value+=1;
         }
    }
})

export const {addItem} = addToCart.actions
export default addToCart.reducers