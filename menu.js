
// RIVALS BOOST
// CODIGO 02 - MENU PRINCIPAL

const menuStyle = document.createElement("style");

menuStyle.textContent = `
.rb-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.65);
  z-index: 99;
  opacity: 0;
  visibility: hidden;
  transition: .25s;
}

.rb-overlay.active {
  opacity: 1;
  visibility: visible;
}

.rb-sidebar {
  position: fixed;
  top: 0;
  left: -290px;
  width: 275px;
  max-width: 85vw;
  height: 100%;
  background: #101426;
  border-right: 1px solid #7435d9;
  z-index: 100;
  padding: 25px 17px;
  transition: left .3s ease;
  overflow-y: auto;
}

.rb-sidebar.active {
  left: 0;
}

.rb-sidebar h2 {
  font-size: 21px;
  margin-bottom: 8px;
}

.rb-sidebar h2 span {
  color: #a34aff;
}

.rb-sidebar .rb-subtitle {
  color: #8995b2;
  font-size: 12px;
  margin-bottom: 28px;
}

.rb-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  margin-bottom: 9px;
  color: white;
  background: #1a2036;
  border: 1px solid #2c3653;
  border-radius: 12px;
  text-align: left;
  font-size: 14px;
}

.rb-menu-item:active {
  background: #49218a;
}

.rb-menu-item span {
  font-size: 20px;
}

.rb-close {
  position: absolute;
  right: 18px;
  top: 18px;
  background: #252c44;
  color: white;
  border: none;
  border-radius: 9px;
  padding: 8px 12px;
  font-size: 17px;
}

.rb-version {
  margin-top: 30px;
  text-align: center;
  color: #75819e;
  font-size: 11px;
}
`;

document.head.appendChild(menuStyle);

const overlay = document.createElement("div");
overlay.className = "rb-overlay";

const sidebar = document.createElement("aside");
sidebar.className = "rb-sidebar";

sidebar.innerHTML = `
<button class="rb-close" id="rbClose">✕</button>

<h2>RIVALS <span>BOOST</span></h2>
<p class="rb-subtitle">CENTRO DE CONTROL</p>

<button class="rb-menu-item" data-section="home">
<span>⌂</span> Inicio
</button>

<button class="rb-menu-item" data-section="graphics">
<span>💎</span> Gráficos
</button>

<button class="rb-menu-item" data-section="performance">
<span>⚡</span> Rendimiento
</button>

<button class="rb-menu-item" data-section="display">
<span>▣</span> Resolución
</button>

<button class="rb-menu-item" data-section="tutorials">
<span>▶</span> Tutoriales
</button>

<button class="rb-menu-item" data-section="security">
<span>🛡</span> Seguridad
</button>

<button class="rb-menu-item" data-section="settings">
<span>⚙</span> Ajustes
</button>

<div class="rb-version">
RIVALS BOOST · VERSION 1.0.0
</div>
`;

document.body.appendChild(overlay);
document.body.appendChild(sidebar);

function rbOpenMenu() {
  sidebar.classList.add("active");
  overlay.classList.add("active");
}

function rbCloseMenu() {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
}

overlay.addEventListener("click", rbCloseMenu);

document.getElementById("rbClose")
.addEventListener("click", rbCloseMenu);

document.querySelectorAll(".menu").forEach(button => {
  button.onclick = rbOpenMenu;
});

sidebar.querySelectorAll("[data-section]")
.forEach(button => {
  button.addEventListener("click", () => {
    const section = button.dataset.section;

    rbCloseMenu();

    if (section === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } else {
      alert(
        "Sección " + button.textContent.trim() +
        ": se desarrollará en los siguientes códigos."
      );
    }
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    rbCloseMenu();
  }
});
