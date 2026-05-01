import {  MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import {  useNavigate } from "react-router-dom";
import logo from "/assets/logo.svg";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { button, div } from "motion/react-client";
export default function Navbar() {
    const {isLoggedIn,user,logout} = useAuth();

    const [isOpen, setIsOpen] = useState(false);
     const navigate = useNavigate();
    return (
        <>
            <motion.nav className="fixed top-0 z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-32 backdrop-blur"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
               <Link to="/" className="flex items-center gap-2.5">
              <img src='/genthumb-logo.png' alt="GenThumb" className="h-9 w-9 rounded-full object-cover shadow-lg shadow-violet-500/20"/>
              <span className="text-xl font-bold tracking-tight hidden sm:inline">Gen<span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Thumb</span></span>
               </Link>

                <div className="hidden md:flex items-center gap-8 transition duration-500">
                    <Link to='/' className="hover:text-cyan-300 transition">
                    Home
                    </Link>
                      <Link to='/generate' className="hover:text-cyan-300 transition">
                    Generate
                    </Link>

                    {
                        isLoggedIn ? <Link to='/my-generation' className="hover:text-cyan-300 transition">
                    My generations

                    </Link>
                    :  <Link to='#' className="hover:text-cyan-300 transition">
                           about
                    </Link>
                    }
                      
                      <Link to='#' className="hover:text-cyan-300 transition">
                    contact us
                    </Link>
                </div>
<div className="flex items-center gap-2">
{isLoggedIn ? (
<div className="relative group">
<button className="rounded-full size-9 bg-linear-to-r from-violet-500 to-cyan-500 font-semibold text-sm shadow-lg shadow-violet-500/20">
   {user?.name.charAt(0).toUpperCase()} 
</button>
<div className="absolute hidden group-hover:block top-full right-0 pt-2">
<button  onClick={()=> logout()} className="bg-[#0a0a1f] border border-violet-500/30 px-6 py-2 rounded-lg text-sm hover:bg-violet-600 transition-all shadow-xl whitespace-nowrap">
    Logout
</button>
</div>
</div>
): (
    <button onClick={()=>navigate('/login')}className="hidden md:block px-6 py-2.5 bg-linear-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 active:scale-95 transition-all rounded-full shadow-lg shadow-violet-500/25">
                   Get started.
    </button>  
)}
  <button onClick={() => setIsOpen(true)} className="md:hidden">
                    <MenuIcon size={26} className="active:scale-90 transition" />
                </button>
</div>
                {/* <button onClick={()=>navigate('/login')}className="hidden md:block px-6 py-2.5 bg-pink-600 hover:bg-pink-700 active:scale-95 transition-all rounded-full">
                   Get started.
                </button> */}
              
            </motion.nav>

            <div className={`fixed inset-0 z-100 bg-black/40 backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-400 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
               <Link to='/' onClick={() => setIsOpen(false)}>
               home
               
               </Link>
               <Link to='/generate' onClick={() => setIsOpen(false)}>
                    Generate
             </Link>

             {isLoggedIn?  <Link to='/my-generation' onClick={() => setIsOpen(false)} >
                    My generations
                    </Link>:
                     <Link to='#' onClick={() => setIsOpen(false)} >
                   about
                    </Link>
                    }
                     
                      <Link to='#' onClick={() => setIsOpen(false)} >
                    contact us
                    </Link>


            {isLoggedIn ? <button onClick={()=>{setIsOpen(false);logout()}}>
                logout
            </button>:  <Link to='/login' onClick={() => setIsOpen(false)} >
                    login
                    </Link>
            }
                     
                <button onClick={() => setIsOpen(false)} className="active:ring-3 active:ring-violet-400 aspect-square size-10 p-1 items-center justify-center bg-violet-600 hover:bg-violet-700 transition text-white rounded-md flex">
                    <XIcon />
                </button>
            </div>
        </>
    );
}