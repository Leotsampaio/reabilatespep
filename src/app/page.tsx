"use client"
import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { api } from "~/trpc/react";

export default function Home() {
  // para buscar paciente
  const [search, setSearch ] = useState("")
  const {data: busca , isLoading} = api.patient.Search.useQuery({search})
  const criar = api.patient.create
  
  
  return (
    <main className="min-h-screen flex flex-col items-center  py-20 px-4">

      {/* título */}
      <h1 className="font-bold text-4xl text-gray-800 mb-6">
        Buscar paciente
      </h1>

      {/* busca */}
      <div>
        <nav className="rounded-sm border-2 border-black flex ">
          <input
        type="text"
        placeholder="Digite o nome do paciente..."
        className="
          z-0
          w-full max-w-xl
          px-7 py-3
          text-gray-700
          bg-white
          outline-none
        "
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        
        />
        <Search className="mt-2.5 scale-125 mr-5"></Search>
        </nav>
        
        {/* aqui boto uma div para motrar se tem ou não paciente */}
        {search.length > 0 ? 
        <div>

          {/* aqui tento buscar um paciente */}
          {busca?.length ? 
            isLoading ? <div> Carregando... </div> : 
            busca?.map((pacientes) => 
              <div className="z-10 border-2 border-black p-2 hover:bg-gray-100 rounded-sm hover:translate-x-0.5 hover:translate-y-0.5" key={pacientes.id}> {pacientes.name} </div>
              )
          :
            "não existe paciente cadastrado"
          }
        </div>
        :
        ""
        }
        
        
        

      </div>
      

      {/* divisor */}
      <div className="my-8 w-full max-w-xl flex items-center gap-4">
        <div className="flex-1 h-0.5 bg-pink-300"></div>
        <p className="text-black text-lg font-bold">ou</p>
        <div className="flex-1 h-0.5 bg-pink-300"></div>
      </div>

      {/* container dos botões */}
      <div className="flex flex-col gap-10 ">

        {/* botão adicionar paciente */}
        <Link
          href="/adicionarPaciente"
          className="
            group 
            p-4 
            border border-black
            shadow-neo
            hover:translate-x-0.5 hover:translate-y-0.5 
            hover:shadow-none
            rounded-xl
            font-semibold
            text-gray-800
            hover:bg-pink-500 hover:text-white
            transition-all
  
            flex items-center justify-center gap-3
            text-2xl
          "
        >
          Adicionar paciente
          <Plus className="text-gray-700 group-hover:text-white transition scale-90" />
        </Link>

        {/* botão declaração */}
        <button
          className="
            group
            border border-black
            shadow-neo
            hover:translate-x-0.5 hover:translate-y-0.5 
            hover:shadow-none
            p-4
            px-16
            rounded-xl
            font-semibold
            text-black
            hover:bg-pink-500 hover:text-white
            transition-all
            flex items-center justify-center
            text-2xl
          "
        >
          Declaração de comparecimento
        </button>
      </div>
      
    </main>
  );
}
