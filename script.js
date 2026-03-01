let imagenBase64 = "";
document.getElementById("foto").addEventListener("change", function(event) {

    const archivo = event.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = function(e) {
        imagenBase64 = e.target.result;
        actualizarVista();
    };

    reader.readAsDataURL(archivo);
});

// 🔹 Modo oscuro
const toggleBtn = document.getElementById("toggleMode");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        document.body.classList.toggle("light");
    });
}

// 🔹 Vista previa
function actualizarVista() {

    const nombre = document.getElementById("nombre")?.value || "";
    const correo = document.getElementById("correo")?.value || "";
    const telefono = document.getElementById("telefono")?.value || "";
    const perfil = document.getElementById("perfil")?.value || "";
    const educacion = document.getElementById("educacion")?.value || "";
    const experiencia = document.getElementById("experiencia")?.value || "";
    const habilidades = document.getElementById("habilidades")?.value || "";

    const preview = document.getElementById("previewCV");

    if (!preview) return;

    preview.innerHTML = `
        ${imagenBase64 ? `<img src="${imagenBase64}" width="120" style="border-radius: 50%;">` : ""}
        <h2>${nombre}</h2>
        <p><strong>Correo:</strong> ${correo}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>

        <h3>Perfil Profesional</h3>
        <p>${perfil}</p>

        <h3>Educación</h3>
        <p>${educacion}</p>

        <h3>Experiencia</h3>
        <p>${experiencia}</p>

        <h3>Habilidades</h3>
        <p>${habilidades}</p>
    `;
}

// 🔹 PDF
function generarPDF() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const nombre = document.getElementById("nombre")?.value || "";
    const correo = document.getElementById("correo")?.value || "";
    const telefono = document.getElementById("telefono")?.value || "";
    const perfil = document.getElementById("perfil")?.value || "";
    const educacion = document.getElementById("educacion")?.value || "";
    const experiencia = document.getElementById("experiencia")?.value || "";
    const habilidades = document.getElementById("habilidades")?.value || "";
    
    if (imagenBase64) {
    doc.addImage(imagenBase64, 'JPEG', 150, 15, 40, 40);
}
    doc.setFontSize(18);
    doc.text(nombre, 20, 20);

    doc.setFontSize(12);
    doc.text(`Correo: ${correo}`, 20, 30);
    doc.text(`Teléfono: ${telefono}`, 20, 37);

    doc.text("Perfil Profesional:", 20, 50);
    doc.text(perfil, 20, 58, { maxWidth: 170 });

    doc.text("Educación:", 20, 80);
    doc.text(educacion, 20, 88, { maxWidth: 170 });

    doc.text("Experiencia:", 20, 110);
    doc.text(experiencia, 20, 118, { maxWidth: 170 });

    doc.text("Habilidades:", 20, 140);
    doc.text(habilidades, 20, 148, { maxWidth: 170 });

    doc.save("Curriculum_Pro.pdf");
}