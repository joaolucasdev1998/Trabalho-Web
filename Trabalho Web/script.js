// ===============================
// VALIDAÇÃO DO FORMULÁRIO
// ===============================

const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (nome === "" || email === "" || mensagem === "") {
            alert("Preencha todos os campos!");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Digite um e-mail válido!");
            return;
        }

        alert("Mensagem enviada com sucesso!");

        formulario.reset();

    });

}

// ===============================
// BOTÃO VOLTAR AO TOPO
// ===============================

// Cria o botão
const botaoTopo = document.createElement("button");
botaoTopo.innerHTML = "↑";
botaoTopo.id = "topo";
document.body.appendChild(botaoTopo);

// Esconde inicialmente
botaoTopo.style.display = "none";

// Mostra quando rolar a página
window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }

});

// Volta ao topo
botaoTopo.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});