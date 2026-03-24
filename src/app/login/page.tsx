"use client"

import { signIn} from "next-auth/react";
import Image from "next/image";

export default function LoginPage() {


  

  return (
    <div className="min-h-screen flex items-center justify-center from-pink-100 to-pink-50">
      <div className="bg-white 
                border border-black
                items-center flex flex-col rounded-2xl  p-8 w-full max-w-sm text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Bem-vinda
        </h1>
        <Image
            src="/Logo.png"
            alt="logo"
            width={70}
            height={70}
        />
        <p className="text-gray-500 mb-8">
          Faça login para acessar o sistema
        </p>
        
        <button
          onClick={() => signIn("google")}
          className="flex items-center justify-center gap-3
                border border-black
                shadow-neo
                hover:translate-x-0.5 hover:translate-y-0.5 
                hover:shadow-none bg-pink-600 hover:bg-pink-700 transition text-white font-medium py-2.5 px-4 rounded-xl 
                w-full "
        >
          
          Entrar com Google
        </button>

        <p className="text-sm text-gray-400 mt-8">
          © {new Date().getFullYear()} Clínica - Todos os direitos reservados
        </p>
      </div>
    </div>
  );
}
