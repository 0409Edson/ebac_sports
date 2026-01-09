import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Produto } from '../../types'

type CartState = {
  items: Produto[]
}

const initialState: CartState = {
  items: []
}

const cartSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Produto>) => {
      const produto = action.payload
      if (!state.items.find((p) => p.id === produto.id)) {
        state.items.push(produto)
      }
    }
  }
})

export const { add } = cartSlice.actions
export default cartSlice.reducer
