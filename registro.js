const formulario = document.getElementById("formRegistro");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const password = document.getElementById("password").value.trim();

    const regexNombre = /^[a-zA-ZÀ-ÿ\s]{3,40}$/;
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelefono = /^3\d{9}$/;
    const regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

    if (!regexNombre.test(nombre)) {
        alert("Nombre inválido");
        return;
    }

    if (!regexCorreo.test(correo)) {
        alert("Correo inválido");
        return;
    }

    if (!regexTelefono.test(telefono)) {
        alert("Teléfono inválido");
        return;
    }

    if (!regexPassword.test(password)) {
        alert("La contraseña debe tener mínimo 8 caracteres y un número");
        return;
    }

    const usuario = {
        nombre,
        correo,
        telefono
    };

    let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.push(usuario);

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    alert("Registro exitoso");

    window.location.href = "usuarios.html";

});