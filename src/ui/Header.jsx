import { Link } from "react-router-dom"
import SearchOrder from "../features/order/SearchOrder"
import Username from "../features/user/username"

function Header(){
    return <header className="flex items-center justify-between border-b bg-yellow-400 border-stone-200 uppercase py-3 px-4 sm:px-6">
     <Link to="./" className="tracking-widest" >Fast React Pizza Co.</Link>  
     <SearchOrder />
     <Username /> 

    </header>
}

export default Header