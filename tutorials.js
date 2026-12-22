// RIVALS BOOST
// CODIGO 03 - CENTRO DE TUTORIALES

const tutorialCSS = document.createElement("style");

tutorialCSS.textContent = `
.rb-tutorials {
  margin-top: 25px;
}

.rb-tutorials h2 {
  font-size: 21px;
  margin-bottom: 14px;
}

.rb-tutorial-card {
  background: linear-gradient(145deg,#171d32,#101525);
  border: 1px solid #343d60;
  border-radius: 16px;
  padding: 17px;
  margin-bottom: 12px;
}

.rb-tutorial-card .rb-t-icon {
  font-size: 27px;
  margin-bottom: 10px;
}

.rb-tutorial-card h3 {
  font-size: 16px;
  margin-bottom: 7px;
}

.rb-tutorial-card p {
  color: #aeb9d0;
  font-size: 13px;
  line-height: 1.5;
}

.rb-tutorial-card button {
  background: linear-gradient(100deg,#7626e9,#087de9);
  border: none;
  border-radius: 9px;
  color: white;
  padding: 11px 15px;
  margin-top: 13px;
  font-weight: bold;
}

.rb-warning {
  border-left: 3px solid #ffbd40;
}

.rb-tutorial-content {
  display: none;
  margin-top: 13px;
  padding: 13px;
  border-radius: 10px;
  background: #0b1020;
  color: #d0d8ea;
  font-size: 13px;
  line-height: 1.7;
}

.rb-tutorial-content.active {
  display: block;
}
`;

document.head.appendChild(tutorialCSS);

const tutorialSection = document.createElement("section");

tutorialSection.className = "rb-tutorials";

tutorialSection.innerHTML = `
<h2>Centro de aprendizaje</h2>

<div class="rb-tutorial-card">
  <div class="rb-t-icon">🎮</div>
  <h3>Cómo preparar Roblox Rivals</h3>
  <p>Conoce las configuraciones básicas antes de optimizar.</p>
  <button data-tutorial="one">VER TUTORIAL</button>
  <div class="rb-tutorial-content" id="rb-tut-one">
    <strong>Guía básica</strong><br>
    1. Abre Roblox.<br>
    2. Entra a Rivals.<br>
    3. Revisa las opciones gráficas disponibles.<br>
    4. Comprueba que el juego funcione correctamente.
  </div>
</div>

<div class="rb-tutorial-card">
  <div class="rb-t-icon">⚡</div>
  <h3>Aprende sobre rendimiento</h3>
  <p>Conoce los perfiles de optimización y sus diferencias.</p>
  <button data-tutorial="two">VER TUTORIAL</button>
  <div class="rb-tutorial-content" id="rb-tut-two">
    <strong>Información de rendimiento</strong><br>
    Los ajustes de calidad pueden afectar
    al rendimiento y al aspecto visual.
    Los resultados dependen del dispositivo
    y de las opciones disponibles en Roblox.
  </div>
</div>

<div class="rb-tutorial-card">
  <div class="rb-t-icon">📱</div>
  <h3>Resolución de pantalla</h3>
  <p>Aprende cómo funcionan las relaciones de aspecto.</p>
  <button data-tutorial="three">VER TUTORIAL</button>
  <div class="rb-tutorial-content" id="rb-tut-three">
    <strong>Información de pantalla</strong><br>
    La resolución determina la cantidad de
    píxeles mostrados. La escala de pantalla
    puede cambiar la proporción visual.
    Siempre conserva una configuración
    original para poder restaurarla.
  </div>
</div>

<div class="rb-tutorial-card rb-warning">
  <div class="rb-t-icon">⚠️</div>
  <h3>Advertencias importantes</h3>
  <p>Consulta las precauciones antes de utilizar ajustes avanzados.</p>
  <button data-tutorial="four">LEER ADVERTENCIAS</button>
  <div class="rb-tutorial-content" id="rb-tut-four">
    • No cambies ajustes sin conocer su función.<br>
    • Conserva la resolución original.<br>
    • No instales archivos desconocidos.<br>
    • No compartas permisos innecesarios.<br>
    • Comprueba la compatibilidad de tu dispositivo.
  </div>
</div>
`;

const mainContainer = document.querySelector("main");

if (mainContainer) {
  mainContainer.appendChild(tutorialSection);
}

tutorialSection.querySelectorAll("[data-tutorial]")
.forEach(button => {
  button.addEventListener("click", () => {
    const content = document.getElementById(
      "rb-tut-" + button.dataset.tutorial
    );

    content.classList.toggle("active");

    button.textContent = content.classList.contains("active")
      ? "CERRAR"
      : "VER TUTORIAL";
  });
});

