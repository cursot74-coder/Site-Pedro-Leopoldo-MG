// validacoes.js
// Validações dos formulários: Cadastro de Destinos, Cadastro de Clientes e Contato

// ---------- Funções auxiliares ----------

function mostrarErro(idSpan, mensagem) {
    const span = document.getElementById(idSpan);
    if (span) span.textContent = mensagem;
}

function limparErro(idSpan) {
    mostrarErro(idSpan, "");
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validarTelefone(telefone) {
    // aceita (31) 99999-9999, (31)99999-9999, 31999999999, etc.
    const regex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
    return regex.test(telefone.trim());
}

function validarCPF(cpf) {
    // valida apenas o formato (000.000.000-00 ou 11 dígitos), não verifica dígito verificador
    const limpo = cpf.replace(/\D/g, "");
    return limpo.length === 11;
}

function validarURL(url) {
    if (url.trim() === "") return true; // campo opcional
    const regex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;
    return regex.test(url.trim());
}

function validarMaiorIdadeOuData(dataString) {
    if (!dataString) return false;
    const data = new Date(dataString);
    const hoje = new Date();
    return data instanceof Date && !isNaN(data) && data < hoje;
}

// ---------- Formulário: Cadastro de Destinos ----------

const formDestino = document.getElementById("formDestino");

if (formDestino) {
    formDestino.addEventListener("submit", function (e) {
        e.preventDefault();
        let valido = true;

        ["erroNomeDestino", "erroCategoria", "erroEndereco", "erroDescricao", "erroTelefone", "erroSite", "erroUrlFoto"]
            .forEach(limparErro);

        const nome = document.getElementById("nomeDestino").value.trim();
        const categoria = document.getElementById("categoria").value;
        const endereco = document.getElementById("endereco").value.trim();
        const descricao = document.getElementById("descricao").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const site = document.getElementById("site").value.trim();
        const urlFoto = document.getElementById("urlFoto").value.trim();

        if (nome === "") {
            mostrarErro("erroNomeDestino", "Informe o nome do destino.");
            valido = false;
        }

        if (categoria === "") {
            mostrarErro("erroCategoria", "Selecione uma categoria.");
            valido = false;
        }

        if (endereco === "") {
            mostrarErro("erroEndereco", "Informe o endereço do local.");
            valido = false;
        }

        if (descricao.length < 20) {
            mostrarErro("erroDescricao", "A descrição deve ter pelo menos 20 caracteres.");
            valido = false;
        }

        if (telefone !== "" && !validarTelefone(telefone)) {
            mostrarErro("erroTelefone", "Telefone inválido. Use o formato (31) 99999-9999.");
            valido = false;
        }

        if (!validarURL(site)) {
            mostrarErro("erroSite", "Informe um link válido.");
            valido = false;
        }

        if (!validarURL(urlFoto)) {
            mostrarErro("erroUrlFoto", "Informe um link de imagem válido.");
            valido = false;
        }

        const msg = document.getElementById("msgSucessoDestino");

        if (valido) {
            msg.textContent = "Destino cadastrado com sucesso! Em breve ele aparecerá no portal.";
            formDestino.reset();
        } else {
            msg.textContent = "";
        }
    });
}

// ---------- Formulário: Cadastro de Clientes ----------

const formCliente = document.getElementById("formCliente");

if (formCliente) {
    formCliente.addEventListener("submit", function (e) {
        e.preventDefault();
        let valido = true;

        ["erroNomeCliente", "erroEmail", "erroTelefoneCliente", "erroNascimento", "erroCpf", "erroSenha", "erroConfirmarSenha"]
            .forEach(limparErro);

        const nome = document.getElementById("nomeCliente").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefoneCliente").value.trim();
        const nascimento = document.getElementById("nascimento").value;
        const cpf = document.getElementById("cpf").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;

        if (nome === "") {
            mostrarErro("erroNomeCliente", "Informe seu nome completo.");
            valido = false;
        }

        if (!validarEmail(email)) {
            mostrarErro("erroEmail", "Informe um e-mail válido.");
            valido = false;
        }

        if (!validarTelefone(telefone)) {
            mostrarErro("erroTelefoneCliente", "Telefone inválido. Use o formato (31) 99999-9999.");
            valido = false;
        }

        if (!validarMaiorIdadeOuData(nascimento)) {
            mostrarErro("erroNascimento", "Informe uma data de nascimento válida.");
            valido = false;
        }

        if (!validarCPF(cpf)) {
            mostrarErro("erroCpf", "Informe um CPF válido (11 dígitos).");
            valido = false;
        }

        if (senha.length < 6) {
            mostrarErro("erroSenha", "A senha deve ter pelo menos 6 caracteres.");
            valido = false;
        }

        if (confirmarSenha !== senha || confirmarSenha === "") {
            mostrarErro("erroConfirmarSenha", "As senhas não coincidem.");
            valido = false;
        }

        const msg = document.getElementById("msgSucessoCliente");

        if (valido) {
            msg.textContent = "Conta criada com sucesso! Seja bem-vindo(a).";
            formCliente.reset();
        } else {
            msg.textContent = "";
        }
    });
}

// ---------- Formulário: Contato ----------

const formContato = document.getElementById("formContato");

if (formContato) {
    formContato.addEventListener("submit", function (e) {
        e.preventDefault();
        let valido = true;

        ["erroNomeContato", "erroEmailContato", "erroMensagem"].forEach(limparErro);

        const nome = document.getElementById("nomeContato").value.trim();
        const email = document.getElementById("emailContato").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (nome === "") {
            mostrarErro("erroNomeContato", "Informe seu nome.");
            valido = false;
        }

        if (!validarEmail(email)) {
            mostrarErro("erroEmailContato", "Informe um e-mail válido.");
            valido = false;
        }

        if (mensagem.length < 10) {
            mostrarErro("erroMensagem", "A mensagem deve ter pelo menos 10 caracteres.");
            valido = false;
        }

        const msg = document.getElementById("msgSucessoContato");

        if (valido) {
            msg.textContent = "Mensagem enviada com sucesso! Responderemos em breve.";
            formContato.reset();
        } else {
            msg.textContent = "";
        }
    });
}
