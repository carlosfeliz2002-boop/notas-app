const API = '/api/notas';
const formulario = document.getElementById('formulario');
const inputTitulo = document.getElementById('titulo');
const inputContenido = document.getElementById('contenido');
const lista = document.getElementById('lista');

// 1. Pedir las notas a la API y mostrarlas
async function cargarNotas() {
  const respuesta = await fetch(API);
  const notas = await respuesta.json();

  lista.innerHTML = '';
  if (notas.length === 0) {
    lista.textContent = 'No hay notas todavía.';
    return;
  }

  for (const nota of notas) {
    const div = document.createElement('div');
    div.className = 'nota';

    const h3 = document.createElement('h3');
    h3.textContent = nota.titulo;

    const p = document.createElement('p');
    p.textContent = nota.contenido;

    const botonEditar = document.createElement('button');
    botonEditar.textContent = 'Editar';
    botonEditar.className = 'editar';
    botonEditar.onclick = () => editarNota(nota);

    const botonBorrar = document.createElement('button');
    botonBorrar.textContent = 'Borrar';
    botonBorrar.onclick = () => borrarNota(nota._id);

    div.append(h3, p, botonEditar, botonBorrar);
    lista.append(div);
  }
}

// 2. Crear una nota nueva al enviar el formulario
formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      titulo: inputTitulo.value,
      contenido: inputContenido.value,
    }),
  });
  formulario.reset();
  cargarNotas();
});

// 3. Editar una nota
async function editarNota(nota) {
  const nuevoTitulo = prompt('Nuevo título:', nota.titulo);
  if (nuevoTitulo === null) return;
  const nuevoContenido = prompt('Nuevo contenido:', nota.contenido);
  if (nuevoContenido === null) return;

  await fetch(`${API}/${nota._id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo: nuevoTitulo, contenido: nuevoContenido }),
  });
  cargarNotas();
}

// 4. Borrar una nota
async function borrarNota(id) {
  if (!confirm('¿Seguro que quieres borrar esta nota?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  cargarNotas();
}

// Al abrir la página, cargamos las notas
cargarNotas();