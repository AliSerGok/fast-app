import { useDispatch, useSelector } from "react-redux";
import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import { addItem, deleteItem, getQuantity } from "../cart/cartSlice";
import { UpdatePizzaQuantity } from "../cart/UpdatePizzaQuantity";

function MenuItem({ pizza }) {
  const dispatch = useDispatch()
  const cart = useSelector(store => store.cart.cart)
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const currentQuantity = useSelector(getQuantity(id))
  const isCartItem = cart.filter(item => item.pizzaId === id)
  const haveItem = isCartItem.length > 0 && true

  function handleAddItem(){
    dispatch(addItem({
        pizzaId: id,
        name,
        quantity: 1,
        unitPrice,
        totalPrice:unitPrice *1
    }))
  }

  return (
    <li className="flex gap-4 py-2">
      <img src={imageUrl} alt={name} className={ `w-24 ${soldOut ? "opacity-70 grayscale": ""}`}/>
      <div className="flex flex-col grow pt-0.5">
        <p className="font-medium">{name}</p>
        <p className="text-sm text-stone-500 italic capitalize">{ingredients.join(', ')}</p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? <p className="text-sm">{formatCurrency(unitPrice)}</p> : <p className="text-sm uppercase font-medium text-stone-500">Sold out</p>}
          <div className="space-x-4">
          {haveItem && <div className="flex items-center gap-3 sm:gap-8">
            <UpdatePizzaQuantity pizzaId={id} quantity={currentQuantity}/>
            <Button onClick={() => dispatch(deleteItem(id))} type="small">Delete</Button>
             </div>}
          {!soldOut && !haveItem && <Button onClick={handleAddItem} type="small">Add to Cart</Button>}
          </div>
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
