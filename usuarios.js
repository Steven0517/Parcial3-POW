const usuarios =
    JSON.parse(localStorage.getItem("usuarios")) || [];

const tabla =
    document.getElementById("tablaUsuarios");

usuarios.forEach(usuario => {

    tabla.innerHTML += `

        <tr>

            <td>${usuario.nombre}</td>

            <td>${usuario.correo}</td>

            <td>${usuario.telefono}</td>

        </tr>

    `;

});