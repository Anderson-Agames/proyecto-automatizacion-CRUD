let sesion = false;

document.getElementById('btnLogin').onclick = async () => {
    const usuario = document.getElementById('txtUsuario').value;
    const clave = document.getElementById('txtClave').value;
    
    const resp = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, clave })
    });
    
    if (resp.ok) {
        sesion = true;
        document.getElementById('panelLogin').style.display = 'none';
        document.getElementById('panelApp').style.display = 'block';
        cargarMedicamentos();
    } else {
        const error = await resp.json();
        document.getElementById('errorLogin').innerText = error.mensaje;
    }
};

document.getElementById('btnCerrar').onclick = () => {
    sesion = false;
    document.getElementById('panelLogin').style.display = 'block';
    document.getElementById('panelApp').style.display = 'none';
    document.getElementById('txtUsuario').value = '';
    document.getElementById('txtClave').value = '';
    document.getElementById('errorLogin').innerText = '';
};

async function cargarMedicamentos() {
    const resp = await fetch('/api/medicamentos');
    const medicamentos = await resp.json();
    
    const tbody = document.getElementById('cuerpoTabla');
    tbody.innerHTML = '';
    
    medicamentos.forEach(m => {
        const fila = tbody.insertRow();
        fila.insertCell(0).innerText = m.nombre;
        fila.insertCell(1).innerText = '$' + m.precio;
        fila.insertCell(2).innerText = m.stock;
        
        const celdaAcciones = fila.insertCell(3);
        
        const btnEditar = document.createElement('button');
        btnEditar.innerText = 'Editar';
        btnEditar.onclick = () => editarMed(m.id, m.nombre, m.precio, m.stock);
        
        const btnEliminar = document.createElement('button');
        btnEliminar.innerText = 'Eliminar';
        btnEliminar.onclick = () => eliminarMed(m.id);
        
        celdaAcciones.appendChild(btnEditar);
        celdaAcciones.appendChild(btnEliminar);
    });
}

document.getElementById('btnAgregar').onclick = async () => {
    const nombre = document.getElementById('nombreMed').value;
    const precio = parseInt(document.getElementById('precioMed').value);
    const stock = parseInt(document.getElementById('stockMed').value);
    
    const resp = await fetch('/api/medicamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, precio, stock })
    });
    
    if (resp.ok) {
        document.getElementById('nombreMed').value = '';
        document.getElementById('precioMed').value = '';
        document.getElementById('stockMed').value = '';
        document.getElementById('errorForm').innerText = '';
        cargarMedicamentos();
    } else {
        const error = await resp.json();
        document.getElementById('errorForm').innerText = error.error;
    }
};

window.editarMed = async (id, nombreActual, precioActual, stockActual) => {
    const nuevoNombre = prompt('Nuevo nombre:', nombreActual);
    if (!nuevoNombre) return;
    const nuevoPrecio = parseInt(prompt('Nuevo precio:', precioActual));
    if (isNaN(nuevoPrecio)) return;
    const nuevoStock = parseInt(prompt('Nuevo stock:', stockActual));
    if (isNaN(nuevoStock)) return;
    
    const resp = await fetch(`/api/medicamentos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nuevoNombre, precio: nuevoPrecio, stock: nuevoStock })
    });
    
    if (resp.ok) {
        cargarMedicamentos();
    } else {
        const error = await resp.json();
        alert(error.error);
    }
};

window.eliminarMed = async (id) => {
    if (confirm('Eliminar este medicamento?')) {
        await fetch(`/api/medicamentos/${id}`, { method: 'DELETE' });
        cargarMedicamentos();
    }
};