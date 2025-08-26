import Image from "next/image";

export default function Home() {
  return (
   <div>

      <section className="grandeCorpo">

          <section className="sec">
            <h2 className="sobreTitle">SEJA BEM VINDO AO NOVO RECANTO</h2> <br />
            <p className="texto">Um refúgio de tranquilidade, conforto e hospitalidade

             Seja para descansar, se reconectar com a natureza ou viver momentos inesquecíveis a dois, em família ou entre amigos, o Novo Recanto é o lugar ideal para você. Localizada em meio à beleza natural de Itapetininga, nossa pousada oferece um ambiente acolhedor, tranquilo e com uma vista de tirar o fôlego.

             Aqui, cada detalhe é pensado com carinho para que sua estadia seja única: acomodações confortáveis, café da manhã preparado com ingredientes frescos e regionais, áreas de lazer para todas as idades e um atendimento personalizado que faz você se sentir em casa desde o primeiro momento.

             Seja bem-vindo(a) à sua casa fora de casa. Estamos prontos para receber você com todo o cuidado e atenção que merece.

              Descubra o prazer de se hospedar com charme, conforto e simplicidade. <br /> <br />
              Agende sua hospedagem conosco! <br /> </p>

              <div className="grid grid-cols-3 gap-2 m-2">
    <img src="/pousada2.jpg" alt="foto1" className="w-full h-auto" />
      <img src="/image.png" alt="foto2" className="w-full h-auto" />
        <img src="/pousada3.jpg" alt="foto3" className="w-full h-auto" />
</div>
         </section>
        
      </section>
      
    </div>
  )
}
