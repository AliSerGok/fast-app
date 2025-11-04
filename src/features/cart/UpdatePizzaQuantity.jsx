import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";

function UpdatePizzaQuantity({children, pizzaId, quantity}) {
    const dispatch = useDispatch()
    return <div className="flex gap-2 items-center md:gap-3">
        <Button onClick={() => dispatch(decreaseItemQuantity(pizzaId))} type={"round"}>-</Button>
        <span className="text-sm font-medium">
        {quantity}
        </span>
        <Button onClick={() => dispatch(increaseItemQuantity(pizzaId))} type={"round"}>+</Button>
    </div>
        
}
export {UpdatePizzaQuantity}