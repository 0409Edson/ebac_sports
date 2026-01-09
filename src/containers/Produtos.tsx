import { Produto as ProdutoType } from '../types'
import Produto from '../components/Produto'
import { useGetProdutosQuery } from '../services/api'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store'
import { add } from '../store/reducers/cart'
import { favoritar } from '../store/reducers/favorites'

import * as S from './styles'

const ProdutosComponent = () => {
  const { data: produtos, isLoading } = useGetProdutosQuery()
  const favoritos = useSelector((state: RootState) => state.favoritos.items)
  const carrinho = useSelector((state: RootState) => state.carrinho.items)
  const dispatch = useDispatch()

  const produtoEstaNosFavoritos = (produto: ProdutoType) => {
    const produtoId = produto.id
    const IdsDosFavoritos = favoritos.map((f) => f.id)

    return IdsDosFavoritos.includes(produtoId)
  }

  const adicionarAoCarrinho = (produto: ProdutoType) => {
    if (carrinho.find((p) => p.id === produto.id)) {
      alert('Item já adicionado')
    } else {
      dispatch(add(produto))
    }
  }

  const favoritarProduto = (produto: ProdutoType) => {
    dispatch(favoritar(produto))
  }

  if (isLoading) return <h2>Carregando...</h2>

  return (
    <>
      <S.Produtos>
        {produtos?.map((produto) => (
          <Produto
            estaNosFavoritos={produtoEstaNosFavoritos(produto)}
            key={produto.id}
            produto={produto}
            favoritar={favoritarProduto}
            aoComprar={adicionarAoCarrinho}
          />
        ))}
      </S.Produtos>
    </>
  )
}

export default ProdutosComponent
