const { useState, useEffect } = React;

const Card = (props) => {
  const chave = "curtidas-" + props.titulo;
  const [curtidas, setCurtidas] = useState(Number(localStorage.getItem(chave)));

  useEffect(() => {
    localStorage.setItem(chave, curtidas);
  }, [curtidas]);

  return (
    <section className="card">
      <h2>{props.titulo}</h2>
      <p>{props.descricao}</p>
      <button onClick={() => setCurtidas(curtidas + 1)}>
        ❤ {curtidas}
      </button>
    </section>
  );
};

const App = () => {
  const [projetos, setProjetos] = useState([]);
  const [filtro, setFiltro] = useState("Todos");

  useEffect(() => {
    fetch("projeto.json")
      .then((resposta) => resposta.json())
      .then((dados) => setProjetos(dados));
  }, []);

  if (projetos.length === 0) {
    return <main><p>Carregando projetos...</p></main>;
  }

  let visiveis = projetos;
  if (filtro !== "Todos") {
    visiveis = projetos.filter((p) => p.categoria === filtro);
  }

  return (
    <main>
      <section class="introducao-react">
        <h1>Bem-vindo à versão em React da minha página de projetos!</h1>
        <p>Aqui você encontra meus principais trabalhos e projetos secundários, com uma experiência interativa. Explore as opções disponíveis e não esqueça de deixar um ❤️ naqueles que mais gostar!</p>
      </section>
      <button onClick={() => setFiltro("Todos")}>Todos</button>
      <button onClick={() => setFiltro("Projetos Principais")}>Projetos Principais</button>
      <button onClick={() => setFiltro("Projetos Secundários")}>Projetos Secundários</button>
      <p>{visiveis.length} projetos</p>
      {visiveis.map((projeto) => (
        <Card
          key={projeto.titulo}
          titulo={projeto.titulo}
          descricao={projeto.descricao}
        />
      ))}
    </main>
  );
};

const raiz = ReactDOM.createRoot(document.querySelector("#raiz"));
raiz.render(<App />);