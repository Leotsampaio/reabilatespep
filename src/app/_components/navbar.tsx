"use client"
import Image from "next/image";
import Link from "next/link";
import {useSession, signOut} from "next-auth/react"

export default function Navbar(){
    const session = useSession();
    return(
        <main className=" shadow-md  shadow-slate-200 flex h-16">
        <Link href="/">
            <Image
                className="ml-6 w-18"
                src="/Logo.png"
                alt="logo"
                width={70}
                height={70}
            />
        </Link>
        {session.data?.user?.name ? 
        <nav className="absolute right-7 flex flex-row gap-5">
            <p className="text-pink-600 mt-5 ">{session.data?.user?.name}</p>
            <button
                onClick={() => signOut()}
                className=" 
                border border-black
                shadow-neo
                hover:translate-x-0.5 hover:translate-y-0.5 
                hover:shadow-none
                 bg-pink-600 hover:bg-pink-600 text-white rounded-md p-3 my-2 w-20 text-center "
                > 
                Sair
            </button>
        </nav>
         :
        <Link
            className="absolute right-7
                border border-black
                shadow-neo
                hover:translate-x-0.5 hover:translate-y-0.5 
                hover:shadow-none bg-pink-600 hover:bg-pink-700 text-white rounded-md p-3 my-2 w-20 text-center"
            href="/login"

        >
            Login
        </Link>
        
        }
        
        </main>
    )
}