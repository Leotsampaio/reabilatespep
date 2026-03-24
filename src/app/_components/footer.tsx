export default function Footer() {
  return (
    <footer className="w-full py-6 bg-gray-800 border-t border-pink-200 ">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-2 text-center text-sm text-gray-600">
        
        <p className="font-medium text-white">
          © {new Date().getFullYear()} Reabilates — Todos os direitos reservados.
        </p>

        <a
          href="https://www.linkedin.com/in/leonardo-tomé-sampaio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-500 hover:text-pink-700 transition font-semibold"
        >
          Feito por Leonardo T.S
        </a>
      </div>
    </footer>
  );
}
