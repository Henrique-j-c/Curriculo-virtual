function adicionarCurso() {
    let container = document.getElementById("cursosContainer");

    let input = document.createElement("input");
    input.type = "text";
    input.name = "cursos[]";
    input.placeholder = "Novo curso";

    container.appendChild(input);
}

function adicionarExperiencia() {
    let container = document.getElementById("experienciaContainer");

    let input = document.createElement("input");
    input.type = "text";
    input.name = "experiencia[]";
    input.placeholder = "Nova experiência";

    container.appendChild(input);
}


document.getElementById("formulariocu").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;

    if (nome === "" || email === "" || telefone === "") {
        alert("Preencha os campos obrigatórios!");
        return;
    }

    let cursos = [];
    document.querySelectorAll("input[name='cursos[]']").forEach(input => {
        if (input.value !== "") {
            cursos.push(input.value);
        }
    });


    let experiencias = [];
    document.querySelectorAll("input[name='experiencia[]']").forEach(input => {
        if (input.value !== "") {
            experiencias.push(input.value);
        }
    });

    let dados = {
        nome: nome,
        email: email,
        telefone: telefone,
        formacao: document.getElementById("formacao").value,
        cursos: cursos,
        experiencia: experiencias
    };

    // salvar
    localStorage.setItem("curriculo", JSON.stringify(dados));

    // redirecionar
    window.location.href = "curriculo.html";
});