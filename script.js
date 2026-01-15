const input = document.querySelector('input');
const buttons = document.querySelectorAll('button');

// Función para buscar en Google
function buscar() {
  const query = input.value.trim();

  if (query !== "") {
    window.location.href = `https://www.google.com/search?q=hybridge+education&safe=active&ssui=on`;
  }
}

// Click en botones
buttons.forEach(button => {
  button.addEventListener('click', buscar);
});

// Presionar Enter
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    buscar();
  }
});
