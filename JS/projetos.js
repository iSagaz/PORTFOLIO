const listaProjetos = document.querySelector("#lista-projetos")
const criarCard = (projeto) => {
    const card = document.createElement("section");
    card.classList.add("card");
    const titulo = document.createElement("h2");
    titulo.textContent = projeto.titulo;
    const texto = document.createElement("p");
    texto.textContent = projeto.descricao;
    card.appendChild(titulo);
    card.appendChild(texto);
    listaProjetos.appendChild(card);
}

const mostrar = (lista) => {
    listaProjetos.innerHTML = "";
    for (const projeto of lista) {
        criarCard(projeto);
    }

    const titulo = lista.map((projeto) => projeto.titulo);
    contagem.textContent = `${lista.length} projetos: ${titulo.join(", ")}`;

};

const filtrar = (categoria) => {
    const listaFiltrada = todos.filter((projeto) => projeto.categoria === categoria);
    mostrar(listaFiltrada);
}

let todos = [];
fetch("projeto.json")
    .then((resposta) => resposta.json())
    .then((projetos) => {
        todos = projetos;
        mostrar(todos);


    });

const botaoTodos = document.querySelector("#filtro-todos");
const botaoPrincipais = document.querySelector("#filtro-principais");
const botaoSecundarios = document.querySelector("#filtro-secundarios");
const contagem = document.querySelector("#contagem");


botaoTodos.addEventListener("click", () => mostrar(todos));
botaoPrincipais.addEventListener("click", () => filtrar("Projetos Principais"));
botaoSecundarios.addEventListener("click", () => filtrar("Projetos Secundários"));

