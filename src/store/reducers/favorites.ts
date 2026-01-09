import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Produto } from '../../types'

type FavoritesState = {
  items: Produto[]
}

const initialState: FavoritesState = {
  items: []
}

const favoritesSlice = createSlice({
  name: 'favoritos',
  initialState,
  reducers: {
    favoritar: (state, action: PayloadAction<Produto>) => {
      const produto = action.payload

      if (state.items.find((p) => p.id === produto.id)) {
        state.items = state.items.filter((p) => p.id !== produto.id)
      } else {
        state.items.push(produto)
      }
    }
  }
})

export const { favoritar } = favoritesSlice.actions
export default favoritesSlice.reducer
