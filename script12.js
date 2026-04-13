const formulario = document.querySelector('#meu-formulario');
const btnTema = document.querySelector('#btn-tema');
const body = document.body;

/*  APLICAR TEMA SALVO */
function carregarTema() {
    const tema = localStorage.getItem("tema");

    if (tema === "dark") {
        body.classList.add("dark-theme");
        btnTema.innerText = "Claro";
    } else {
        btnTema.innerText = "Escuro";
    }
}

/*  TROCAR TEMA */
function alternarTema() {
    body.classList.toggle('dark-theme');

    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = "Claro";
        localStorage.setItem("tema", "dark");
    } else {
        btnTema.innerText = "Escuro";
        localStorage.setItem("tema", "light");
    }
}

btnTema.addEventListener('click', alternarTema);

/* FORM */
function validarFormulario(event) {
    event.preventDefault(); 

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const msg = document.querySelector('#msg').value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos.");
    } else {
        alert(`Obrigado, ${nome}!`);
        formulario.reset(); 
    }
}

formulario.addEventListener('submit', validarFormulario);

/* PROJETOS */
const meusProjetos = [
    {
        titulo: "Projeto 01 - Portfólio",
        descricao: "Meu portfólio de apresentação feito com tecnologias modernas.",
        link: "https://github.com/luzirene-dev/l-portfolio.git"
    }
];

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');
    container.innerHTML = "";

    meusProjetos.forEach(projeto => {
        container.innerHTML += `
            <article class="card-projeto">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
            </article>
        `;
    });
}

/* INICIAR */
carregarTema();
renderizarProjetos();