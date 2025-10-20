import Tela from "./components/Tela"


function App() {
  
  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <Tela/>
    </div>
      
    </>
  )
}

export default App




const Quadrado = ({valor,onCliqueQuadrado}) => {
  return (
    <button onClick={onCliqueQuadrado}
      className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white border-gray-400 text-3xl 
      font-bold flex items-center justify-center 
      transition-colors duration-300 text-black hover:bg-green-400 ">
        {valor}
    </button>
  )
}

export default Quadrado


import { useState } from "react"
import Quadrado from './Quadrado'


// FUNÇÃO CALCULAR VENCEDOR 

function calcularVencedor(quadrados){

  const linhas=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];
  //LÓGICA DO JOGO  
  for(let i=0; i<linhas.length;i++){
    const [a,b,c] = linhas[i];
    //verifica se as 3 casas (a,b,c) estão ocupadas e se estão ocupadas pelo mesmo simbolo, 
    // se sim retorna o vencedor
    if(quadrados[a] && quadrados[a] === quadrados[b] && quadrados[a] === quadrados[c]){
      return quadrados[a];
    }
  }
  return null

}

const Tela = () => {
//cria um array com 9 posições vazias e preenche cada uma dela com o valor nulo
  const [quadrados,setQuadrados]= useState(Array(9).fill(null))
  const [proximo,setProximo] =useState(true);

  //Função handleClick

  const handleClick=(i)=>{
    if(quadrados[i] || calcularVencedor(quadrados)){
      return;
    }
    const proximoQuadrado = quadrados.slice();
      if(proximo){
        proximoQuadrado[i] ="X";
      }else{
        proximoQuadrado[i] ="O";
      }

      setQuadrados(proximoQuadrado);
      setProximo(!proximo);
  }

  const vencedor = calcularVencedor(quadrados)
  let status;

  if(vencedor){
    status="Você Ganhou" +  vencedor;
  }else if(quadrados.every(Boolean)){ //metodo que verifica se todos do array for verdadeiro
    status="Deu Velha"
  }else{
    status="Próximo a jogar: " + (proximo ? " X" : " O");
  }

  return (
    <div className="bg-gray-800 text-green-400 uppercase p-6 rounded-2xl shadow-2xl flex flex-col items-center">
      <h1 className="text-white text-3xl">Jogo da Velha</h1>
      <div className="text-xl sm:text-2xl font-bold mb-4">{status}</div>
      <div className="grid grid-cols-3 gap-2">
        {quadrados.map((valor,i)=>(
          <Quadrado key={i} valor={valor} onCliqueQuadrado={()=>handleClick(i)}/>
        ))}
      </div>
      <button onClick={()=>{
        setQuadrados(Array(9).fill(null));
        setProximo(true)
      }} className="mt-6 mb-6 px-4 py-3 bg-green-600 text-white rounded-2xl hover:bg-green-800">Jogar Novamente
      </button>
      <h6 className="text-[10px] mt-4">&copy; todos os direitos reservados</h6>
    </div>
  )
}

export default Tela
















































































































const menu=[
    {
        id:1,
        titulo:"Jogo 1",
        categoria:"acao",
        preco:200.00,
        img:"/src/assets/img1.jpg",
        descricao:"Jogo de ação 1"
    },
       {
        id:2,
        titulo:"Jogo 2",
        categoria:"acao",
        preco:20.00,
        img:"/src/assets/img1.jpg",
        descricao:"Jogo de ação 2"
    },
     {
        id:3,
        titulo:"Jogo 3",
        categoria:"acao",
        preco:70.00,
        img:"/src/assets/img2.jpg",
        descricao:"Jogo de ação 3"
    },
     {
        id:4,
        titulo:"Jogo 4",
        categoria:"aventura",
        preco:600.00,
        img:"/src/assets/img2.jpg",
        descricao:"Jogo de aventura 1"
    },
    {
        id:5,
        titulo:"Jogo 5",
        categoria:"aventura",
        preco:600.00,
        img:"/src/assets/img3.jpg",
        descricao:"Jogo de aventura 5"
    },
    {
        id:6,
        titulo:"Jogo 6",
        categoria:"terror",
        preco:250.00,
        img:"/src/assets/img3.jpg",
        descricao:"Jogo de terror 1"
    },
]

export default menu








