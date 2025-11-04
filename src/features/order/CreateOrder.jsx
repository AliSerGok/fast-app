import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import EmptyCart from "../cart/EmptyCart";
import { clearCart, getTotalCartPrice } from "../cart/cartSlice";
import store from "../../store";
import { formatCurrency } from "../../utils/helpers";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );
function CreateOrder() {
  const dispatch = useDispatch()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === "submitting"
  const formErrors = useActionData()
  const user = useSelector(store => store.user)
  // const [withPriority, setWithPriority] = useState(false);
  const cart = useSelector(state => state.cart.cart)
  const totalCartPrice = useSelector(getTotalCartPrice)

  if (cart.length === 0) return <EmptyCart />
  return (
    <div className="py-6 px-4">
      <h2 className="text-xl font-semibold mb-8">Ready to order? Let's go!</h2>      
      <Form method="POST">
        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center" >
          <label className="sm:basis-40">First Name</label>
          <input className="input grow" type="text" name="customer" required defaultValue={user.username}/>
        </div>

        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center">
          <label className="sm:basis-40 ">Phone number</label>
          <div className="grow">
            <input className="input w-full" type="tel" name="phone" required />
            {formErrors?.phone && <p className="mt-2 rounded-md text-red-700 bg-red-100 text-xs  p-2">{formErrors.phone}</p> } 
          </div>
        </div>

        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center relative">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input className="input w-full" type="text" name="address" defaultValue={user.address} required />
            <span className="absolute right-[3px] z-50 pt-1">
              <Button type="small" onClick={(e) => {
                e.preventDefault()
                dispatch(fetchAddress())}}>Get Position</Button>
            </span>
          </div>
        </div>

        <div className="mb-12 flex item-center gap-5">
          <input
          className="h-6 w-6 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label className="font-medium" htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <Button type="primary" disabled={isSubmitting} >
            {isSubmitting ? "Placing Order..." :`${formatCurrency(totalCartPrice)} Order now`}</Button>
        </div>
      </Form>
    </div>
  );
}
export async function action({request}){
  const formData = await request.formData()
  const data = Object.fromEntries(formData)
  
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true"
  }
  
  const errors = {}
  if(!isValidPhone(order.phone)) errors.phone = "Please write your correct phone number"

  if (Object.keys(errors).length > 0) return errors
 
  const newOrder = await createOrder(order)

  store.dispatch(clearCart())

  return redirect(`/order/${newOrder.id}`)

}

export default CreateOrder;
