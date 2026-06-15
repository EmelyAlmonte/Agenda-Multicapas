const url = "http://www.raydelto.org/agenda.php";

function cargarContactos() {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById("listaContactos");
            let contenido = "";

            data.forEach(contacto => {
                contenido += `
                    <tr>
                        <td>${contacto.nombre}</td>
                        <td>${contacto.apellido}</td>
                        <td>${contacto.telefono}</td>
                    </tr>
                `;
            });

            lista.innerHTML = contenido;
        })
        .catch(error => {
            console.error("Error al cargar contactos:", error);
        });
}

document.getElementById("formContacto")
    .addEventListener("submit", function (e) {
        e.preventDefault();

        const contacto = {
            nombre: document.getElementById("nombre").value,
            apellido: document.getElementById("apellido").value,
            telefono: document.getElementById("telefono").value
        };

        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contacto)
        })
        .then(response => response.text())
        .then(() => {
            document.getElementById("mensaje").textContent = "Contacto agregado correctamente.";
            document.getElementById("formContacto").reset();
            cargarContactos();
        })
        .catch(error => {
            document.getElementById("mensaje").textContent = "Error al guardar el contacto.";
            console.error(error);
        });
    });

cargarContactos();