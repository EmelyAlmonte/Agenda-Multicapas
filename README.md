# Agenda Multicapa

## Descripción

Aplicación web para la gestión de contactos desarrollada con **HTML5**, **CSS3** y **JavaScript (ES6+)** bajo un enfoque de arquitectura multicapa. La aplicación permite registrar nuevos contactos de manera eficiente y visualizarlos en tiempo real.

El sistema consume de forma asíncrona una API REST externa utilizando **Fetch API** para centralizar la información, superando las limitaciones del almacenamiento local tradicional y permitiendo la persistencia de los datos de manera global en un servidor remoto.

## Características

- Registro de nuevos contactos (Nombre, Apellido y Teléfono).
- Visualización de la lista de contactos en tiempo real.
- Interfaz gráfica moderna, responsiva y estilizada con CSS3.
- Consumo asíncrono de servicios web externos mediante Fetch API.
- Optimización del DOM para el renderizado eficiente de grandes volúmenes de datos.
- Validación de campos requeridos en el cliente antes del envío.

## Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API (Consumo de API REST)

## Funcionamiento

1. La aplicación carga y renderiza automáticamente la lista de contactos existentes desde el servidor al abrir la página.
2. El usuario introduce los datos del nuevo contacto en el formulario.
3. Al enviar el formulario, los datos se empaquetan en formato JSON y se envían de forma asíncrona mediante una petición HTTP POST.
4. Tras recibir la confirmación del servidor, la aplicación actualiza el DOM de forma optimizada en un solo ciclo de renderizado.
5. El sistema muestra un mensaje de éxito o error en la interfaz según el resultado de la operación.

## Autor

**Emely Nicole Almonte Solano**

## Licencia

Proyecto académico desarrollado con fines educativos.
