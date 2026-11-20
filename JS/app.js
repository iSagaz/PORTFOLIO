const { useState } = React;

const projetos = [
   
    {
        "titulo": "Portfólio",
        "descricao": "Site pessoal desenvolvido com HTML, CSS e JavaScript para apresentar projetos, habilidades e certificados, com layout responsivo e alternância entre temas claro e escuro.",
        "categoria": "Projetos Principais"
    },
    {
        "titulo": "Nexum",
        "descricao": "Plataforma educacional que conecta estudantes a mentores voluntários, oferecendo um ambiente de aprendizado e compartilhamento de conhecimentos.",
        "categoria": "Projetos Principais"
    },
    {
        "titulo": "Nexora AI",
        "descricao": "Aplicação web que gera landing pages a partir de comandos do usuário, utilizando HTML, CSS, JavaScript, Node.js, Express e API da Groq.",
        "categoria": "Projetos Principais"
    },
    {
        "titulo": "GTA 6",
        "descricao": "Página temática inspirada em GTA VI, desenvolvida com HTML, CSS e JavaScript, contendo elementos interativos e personalização dinâmica do plano de fundo.",
        "categoria": "Projetos Principais"
    },
    {
        "titulo": "CodeFix",
        "descricao": "Aplicação web desenvolvida com HTML, CSS, JavaScript e inteligência artificial, explorando recursos de programação assistida por IA.",
        "categoria": "Projetos Principais"
    },
    {
        "titulo": "JavaFundations",
        "descricao": "Coleção de exercícios desenvolvidos em Java durante o curso Java Foundations do SENAI, abordando lógica de programação, estruturas condicionais, variáveis e orientação a objetos.",
        "categoria": "Projetos Secundários"
    },
    {
        "titulo": "Quiz - Python",
        "descricao": "Jogo de perguntas e respostas desenvolvido em Python, aplicando conceitos básicos de lógica e programação.",
        "categoria": "Projetos Secundários"
    },
    {
        "titulo": "Calculadora - Simples",
        "descricao": "Programa desenvolvido em python para realizar operações matemáticas básicas, aplicando conceitos fundamentais de programação.",
        "categoria": "Projetos Secundários"
    },
    {
        "titulo": "Meu Primeiro Bot",
        "descricao": "Primeiro projeto desenvolvido na Mimo:  um bot interativo em python que faz 4 perguntas ao usuário e fornece respostas personalizadas.",
        "categoria": "Projetos Secundários"
    },
    {
        "titulo": "Calculadora - JS",
        "descricao": "Calculadora web desenvolvida com HTML, CSS e JavaScript para realizar operações matemáticas por meio de uma interface interativa.",
        "categoria": "Projetos Secundários"
    },
    {
        "titulo": "Lâmpada",
        "descricao": "Projeto interativo desenvolvido com HTML, CSS e JavaScript que permite controlar os estados de uma lâmpada virtual.",
        "categoria": "Projetos Secundários"
    }

];

const Card = (props) => {
    const [curtidas, setCurtidas] = useState(0);
    return (
        <section className="card">
            <h2>{props.titulo}</h2>
            <p>{props.descricao}</p>
            <button onClick={() => setCurtidas(curtidas + 1)}>
                ❤️ ({curtidas})
            </button>
        </section>
    );
};

const App = () => {

    const [Filtro, setFiltro] = useState("todos");

    let visiveis = projetos
    if (Filtro !== "todos") {
        visiveis = projetos.filter((p) => p.categoria === Filtro);
    }
    return (
        <main>
            <h1>Meus projetos em React</h1>
            <button onClick={() => setFiltro("todos")}>Todos</button>

            <button onClick={() => setFiltro("Projetos Principais")}>
                Projetos Principais
            </button>

            <button onClick={() => setFiltro("Projetos Secundários")}>
                Projetos Secundários
            </button>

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