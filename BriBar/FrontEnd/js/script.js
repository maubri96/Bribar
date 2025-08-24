const loginForm = document.getElementById('loginForm');
const mensaje = document.getElementById('mensaje');

// Datos de ejemplo
const usuarioValido = "admin";
const passwordValido = "12345";

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // evita que el formulario se recargue
    
    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;

    if (usuario === usuarioValido && password === passwordValido) {
        mensaje.style.color = "green";
        mensaje.textContent = "¡Ingreso exitoso! Redirigiendo...";
        
        // Redirige a index.html después de 1 segundo
        setTimeout(() => {
            window.location.href = "../pages/index.html";
        }, 1000);
    } else {
        mensaje.style.color = "red";
        mensaje.textContent = "Usuario o contraseña incorrectos";
    }
});