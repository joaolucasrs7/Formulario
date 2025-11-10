function checar() {
    let nome = document.getElementById('nome')
    let sobrenome = document.getElementById('sobrenome')
    let email = document.getElementById('email')
    let txtidade = document.getElementById('txtidade')
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (nome.value.trim() == '' || nome.value.length < 3 || nome.value.length > 51) {
        window.alert('Campo Nome incorreto, corrija antes de enviar')
    } else if (sobrenome.value.trim() == '' || sobrenome.value.length < 3 || sobrenome.value.length > 51) {
        window.alert('Campo Sobrenome incorreto, corrija antes de enviar')
    } else if (email.value.trim() === '' || !regexEmail.test(email.value)) {
        window.alert('Campo Email incorreto, corrija antes de enviar')
    } else if (txtidade.value.trim() == '' || Number(txtidade.value) < 1 || Number(txtidade.value) > 120) {
        window.alert('Campo Idade incorreto, corrija antes de enviar')
    } else {
        enviar()
    }
}

function enviar() {
    let nome = document.getElementById('nome')
    let sobrenome = document.getElementById('sobrenome')
    let email = document.getElementById('email')
    let txtidade = document.getElementById('txtidade')

    localStorage.setItem('nome', nome.value)
    localStorage.setItem('sobrenome', sobrenome.value)
    localStorage.setItem('email', email.value)
    localStorage.setItem('idade', txtidade.value)
    window.location.href='confirmation.html'
}

function pegardados() {
    document.getElementById('resnome').textContent = localStorage.getItem('nome')
    document.getElementById('ressobrenome').textContent = localStorage.getItem('sobrenome')
    document.getElementById('resemail').textContent = localStorage.getItem('email')
    document.getElementById('residade').textContent = localStorage.getItem('idade')
}

function confirmar() {
    const dados = {
        nome: localStorage.getItem("nome"),
        sobrenome: localStorage.getItem("sobrenome"),
        email: localStorage.getItem("email"),
        idade: localStorage.getItem("idade")
    };
    const json = JSON.stringify(dados, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "data.json";
    link.click();

    window.location.href="index.html"
}