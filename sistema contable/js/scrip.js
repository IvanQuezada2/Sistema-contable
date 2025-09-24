// Funcionalidad de pestañas
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        // Remover clase active de todas las pestañas y contenidos
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Agregar clase active a la pestaña clickeada
        tab.classList.add('active');
        
        // Mostrar el contenido correspondiente
        const tabId = tab.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Funcionalidad para agregar partidas a asientos
document.getElementById('agregar-partida-apertura').addEventListener('click', () => {
    agregarPartidaApertura();
});

document.getElementById('agregar-partida-diario').addEventListener('click', () => {
    agregarPartidaDiario();
});

// Funcionalidad para agregar productos a facturas
document.getElementById('agregar-producto-venta').addEventListener('click', () => {
    agregarProductoVenta();
});

document.getElementById('agregar-producto-compra').addEventListener('click', () => {
    agregarProductoCompra();
});

// Funciones para agregar elementos dinámicos
function agregarPartidaApertura() {
    const partidasContainer = document.getElementById('partidas-apertura');
    const partidaCount = partidasContainer.children.length + 1;
    
    const partidaHTML = `
        <div class="partida">
            <select style="flex: 1;">
                <option value="">Seleccione cuenta</option>
                <option value="caja">Caja</option>
                <option value="banco">Banco</option>
                <option value="terreno">Terreno</option>
                <option value="edificio">Edificio</option>
                <option value="mobiliario">Mobiliario y equipo</option>
            </select>
            <input type="number" placeholder="Debe" style="width: 120px;">
            <input type="number" placeholder="Haber" style="width: 120px;">
            <button type="button" class="btn-danger" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    partidasContainer.insertAdjacentHTML('beforeend', partidaHTML);
}

function agregarPartidaDiario() {
    const partidasContainer = document.getElementById('partidas-diario');
    const partidaCount = partidasContainer.children.length + 1;
    
    const partidaHTML = `
        <div class="partida">
            <select style="flex: 1;">
                <option value="">Seleccione cuenta</option>
                <option value="caja">Caja</option>
                <option value="banco">Banco</option>
                <option value="terreno">Terreno</option>
                <option value="edificio">Edificio</option>
                <option value="mobiliario">Mobiliario y equipo</option>
            </select>
            <input type="number" placeholder="Debe" style="width: 120px;">
            <input type="number" placeholder="Haber" style="width: 120px;">
            <button type="button" class="btn-danger" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    partidasContainer.insertAdjacentHTML('beforeend', partidaHTML);
}

function agregarProductoVenta() {
    const productosContainer = document.getElementById('productos-venta');
    const productoCount = productosContainer.children.length + 1;
    
    const productoHTML = `
        <div class="producto">
            <input type="text" placeholder="Descripción" style="flex: 2;">
            <input type="number" placeholder="Cantidad" style="width: 100px;">
            <input type="number" placeholder="Precio Unitario" style="width: 120px;">
            <input type="number" placeholder="Total" style="width: 120px;" readonly>
            <button type="button" class="btn-danger" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    productosContainer.insertAdjacentHTML('beforeend', productoHTML);
}

function agregarProductoCompra() {
    const productosContainer = document.getElementById('productos-compra');
    const productoCount = productosContainer.children.length + 1;
    
    const productoHTML = `
        <div class="producto">
            <input type="text" placeholder="Descripción" style="flex: 2;">
            <input type="number" placeholder="Cantidad" style="width: 100px;">
            <input type="number" placeholder="Precio Unitario" style="width: 120px;">
            <input type="number" placeholder="Total" style="width: 120px;" readonly>
            <button type="button" class="btn-danger" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    productosContainer.insertAdjacentHTML('beforeend', productoHTML);
}

// Manejo de envío de formularios
document.getElementById('cuenta-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Cuenta registrada exitosamente');
    this.reset();
});

document.getElementById('asiento-apertura-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Asiento de apertura registrado exitosamente');
    this.reset();
});

document.getElementById('asiento-diario-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Asiento diario registrado exitosamente');
    this.reset();
});

document.getElementById('factura-venta-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Factura de venta generada exitosamente');
    this.reset();
});

document.getElementById('factura-compra-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Factura de compra generada exitosamente');
    this.reset();
});

// Inicializar con algunas partidas y productos de ejemplo
window.addEventListener('DOMContentLoaded', () => {
    agregarPartidaApertura();
    agregarPartidaDiario();
    agregarProductoVenta();
    agregarProductoCompra();
});

// Navegación suave entre secciones
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 20,
            behavior: 'smooth'
        });
    });
});