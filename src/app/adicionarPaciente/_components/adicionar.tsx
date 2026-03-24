export default function FormularioAdicionar(){
    return(
        <form className="flex-col flex my-5">
            <h1 className="mx-auto text-4xl font-semibold text-pink-600 m-10">
                Cadastro de Novo Paciente
            </h1>

            <label className="mx-auto text-black flex flex-col m-5 font-semibold" >
                Nome:
                <input
                className="p-5 border-black border-2 rounded-sm shadow-neo outline-none focus:bg-gray-50"
                type="name"
            />

            </label>
            
            <label className="mx-auto text-black flex flex-col m-5 font-semibold" >
                Data de Nascimento:
                <input
                className="p-5 px-16 border-black border-2 rounded-sm shadow-neo outline-none focus:bg-gray-50"
                type="date"
            />

            </label>

            <label className="mx-auto text-black flex flex-col m-5 font-semibold" >
                Celular:
                <input
                className="p-5 border-black border-2 rounded-sm shadow-neo outline-none focus:bg-gray-50"
                type="text"
            />

            </label>

            <label className="mx-auto text-black flex flex-col m-5 font-semibold mb-10" >
                Cpf:
                <input
                className="p-5 border-black border-2 rounded-sm shadow-neo outline-none focus:bg-gray-50"
                type="text"
            />

            </label>

            <button className="shadow-neo bg-pink-600 text-white border-black border mx-auto p-7 mt-10 rounded-md 
            hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
                Criar paciente
            </button>

        </form>
    )
}