import LinkButton from '../../ui/LinkButton';
import Button from '../../ui/Button';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from './cartSlice';
import EmptyCart from './EmptyCart';

function Cart() {
  const userneme = useSelector(store => store.user.username)
  const cart = useSelector(store => store.cart.cart)
  const dispatch = useDispatch()
  function handleClearCart(){
    dispatch(clearCart())
  }
  if (!cart.length) return <EmptyCart />
  console.log({cart})
  return (
    <div className='px-4 py-3'>
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className='mt-7 text-xl font-semibold'>Your cart, {userneme}</h2>

      <ul className='divide-y divide-stone-400 border-b border-stone-400 mt-3'>
        {cart.map(item=> <CartItem item={item} key={item.pizzaId}/>)}
      </ul>
      <div className='mt-6 space-x-2'>
        {(cart.length > 0) && <Button type="primary" to="/order/new">Order pizzas</Button>}
        <Button onClick={handleClearCart} type="secondary">Clear cart</Button>
      </div>
    </div>
  );
}

export default Cart;
