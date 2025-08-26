import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="flex px-6 py-4 bg-blue-300 text white">
        <div className="flex items-center justify-between w-full mx-auto maxx-w-7x1">
            <div className="text-black font-famyly:'courier-new',courier,monospace font-bold text-lg">
               <p className="titlee">POUSADA NOVO RECANTO</p>
            </div>
            <nav>
                <ul className="flex text-black items-center justify-center gap-2">

                    <li>
                        <Link href="/">Sobre Nós</Link>
                     </li>

                    <li>
                        <Link href="/suites">Suítes</Link>
                     </li>
                     
                    <li>
                        <Link href="/basicos">Básicos</Link>
                     </li>  
                                             
                </ul>
            </nav>
        </div>
   
      </header>
  )
}