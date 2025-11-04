import { Link } from "react-router-dom"

function Button ({children, disabled, to, type, onClick}){
    const base = "inline-block text-sm text-stone-800 bg-yellow-400 font-semibold uppercase" + 
        " tracking-wide rounded-full transition-colors hover:bg-yellow-300 duration-300" + 
        " focus:outline-none focus:bg-yellow-300 focus:ring focus:ring-yellow-300 focus:ring-offset-2" + 
        " active:bg-slate-400 disabled:cursor-not-allowed "

    const styles = {
        primary : base + " py-3 px-4 md:px-6 md:py-4",
        small: base  + " py-2 px-4 md:px-5 md:py-2.5 text-xs",
        round: base + " py-1 px-2.5 md:px-3.5 md:py-2 text-xs",
        secondary: "inline-block text-sm text-stone-400 border-2 border-stone-300 font-semibold uppercase" + 
        " tracking-wide rounded-full transition-colors hover:bg-stone-300 hover:text-stone-800 duration-300" + 
        " focus:outline-none focus:bg-stone-300 focus:ring focus:ring-stone-300 focus:ring-offset-2" + 
        " active:bg-slate-400 disabled:cursor-not-allowed py-2.5 px-4 md:px-6 md:py-3.5 "

    }
    if (to) return <Link className={styles[type]} to={to}>{children}</Link>
    if (onClick) return <button onClick={onClick} disabled={disabled} className={styles[type]}>
        {children}
    </button>
    return <button disabled={disabled} className={styles[type]}>
        {children}
    </button>
}
export default Button