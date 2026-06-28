
import { useState } from 'react';
import './App.css'
import Card from './components/Card';
import Formulario from './components/Formulario';
import { ICardDetailsProps } from './types';

function App() {

  const defaultAlgorithm = [
    {
      id: 1,
      name: "Arrumar os brinquedos",
      level: "médio",
      algorithm: "Juntar os brinquedos -> colocar numa caixa -> entregar para os pais."
    },
    {
      id: 2,
      name: "Comer maça",
      level: "fácil",
      algorithm: "lavar a maça -> comer a maça."
    },
    {
      id: 3,
      name: "Dormir",
      level: "fácil",
      algorithm: "Colocar roupa de dormir -> deitar na cama"
    },
    {
      id: 4,
      name: "Correr",
      level: "médio",
      algorithm: "Colocar tênis -> colocar roupas leves -> ir para um local seguro."
    }
  ];

  const [itens, setItens] = useState<ICardDetailsProps[]>(defaultAlgorithm);
  const [termoBusca, setTermoBusca] = useState("");
  const [adicionar, setAdicionar] = useState(false);

  function adicionarItem(novo: Omit<ICardDetailsProps, "id">) {
    setItens((anteriores) => [
      ...anteriores,
      { id: Date.now(), ...novo },
    ]);
    setAdicionar(false);
  }

  const itensFiltrados = itens.filter((card) =>
    card.name.toLowerCase().includes(termoBusca.toLowerCase())
  );

  function adicionarNovoCard() {
    setAdicionar(true);
  }

  return (
    <>
      <h1> Bip - ideias algoritmos para o aplicativo. </h1>

      

      <h2> Algoritmos já cadastrados: </h2>

      <nav>
        <p> Busque pelo nome: </p>
        <input
          className="form-control"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Digite o nome do algoritmo..."
        />
      </nav>

      <div id='container-cards'>
        {itensFiltrados.length > 0 ? (
          itensFiltrados.map((card) => (
            <Card key={card.id} card={card} />
          ))
        ) : (
          <p className="text-muted"> Nenhum algoritmo encontrado para "{termoBusca}". </p>
        )}

        <button className='btn btn-primary' onClick={adicionarNovoCard}> + </button>
      </div>

      {adicionar && <Formulario onAdicionar={adicionarItem} />}
    </>
  )
}

export default App
