 console.log(" 1. Sistema de E-commerce: Carrito de Compras")
 console.log('')


let productos = [
{id: 1, nombre: "Laptop Gaming", precio: 25000, categoria: "tecnologia", stock: 5},
{id: 2, nombre: "Auriculares", precio: 1500, categoria: "tecnologia", stock: 15},
{id: 3, nombre: "Cafetera", precio: 2500, categoria: "hogar", stock: 8},
{id: 4, nombre: "Libro JavaScript", precio: 450, categoria: "libros", stock: 20},
{id: 5, nombre: "Silla Ergonómica", precio: 3500, categoria: "oficina", stock: 3}
];


let carrito = [
{productoId: 1, cantidad: 1},
{productoId: 2, cantidad: 2},
{productoId: 4, cantidad: 3}
];



// 1. Calcular el total del carrito incluyendo todos los productos
    function calcularTotalProductos(productos, carrito) {return carrito.reduce((total, item) => {
    const producto = productos.find(p => p.id === item.productoId); return total + (producto.precio * item.cantidad);}, 0);}

    let total = calcularTotalProductos(productos, carrito);
    console.log("Total del carrito:", total);

// 2. Aplicar un descuento del 15% si el total supera los $5000
    let totalConDescuento = total > 5000 ? total * 0.85 : total;
    console.log("Total con descuento:", totalConDescuento);

// 3. Verificar si hay suficiente stock para todos los productos del carrito
    let stockSufic= carrito.every(item => {
    let producto = productos.find(p => p.id === item.productoId);
    return item.cantidad <= producto.stock;
    });

    console.log("¿Hay suficiente stock?", stockSufic);

// 4. Generar un resumen detallado de la compra
    let resumen = carrito.map(item => {
    let producto = productos.find(p => p.id === item.productoId);
    return {
        nombre: producto.nombre,
        cantidad: item.cantidad,
        precio: producto.precio,
        subtotal: producto.precio * item.cantidad
    };
    });

    console.table(resumen);

// 5. Encontrar el producto más caro en el carrito
    let productoMasCaro = carrito.reduce((maxItem, item) => {
    let producto = productos.find(p => p.id === item.productoId);
    return (!maxItem || producto.precio > maxItem.precio) ? producto : maxItem;
    }, null);
    console.log("Producto más caro en el carrito:", productoMasCaro.nombre, "con precio:", productoMasCaro.precio);




//----------------------------------------------------------------------------------------------------------------------------

 console.log('')
 console.log(" 2. Análisis de Rendimiento Académico")
 console.log('')


let estudiantes = [
     {id: 1, nombre: "Ana García", edad: 20, carrera: "Ingeniería", semestre: 6, calificaciones: [95, 87, 92, 89, 94], asistencia: 95, beca: false}, 
     {id: 2, nombre: "Carlos López", edad: 22, carrera: "Medicina", semestre: 8, calificaciones: [78, 82, 75, 80, 77], asistencia: 88, beca: true}, 
     {id: 3, nombre: "María Rodríguez", edad: 19, carrera: "Derecho", semestre: 4, calificaciones: [92, 95, 88, 91, 93], asistencia: 97, beca: false}, 
     {id: 4, nombre: "Diego Hernández", edad: 21, carrera: "Ingeniería", semestre: 6, calificaciones: [85, 79, 88, 82, 86], asistencia: 92, beca: false}, 
     {id: 5, nombre: "Laura Martín", edad: 23, carrera: "Medicina", semestre: 10, calificaciones: [88, 92, 86, 90, 89], asistencia: 94, beca: true} 
    ];


    // 1. Calcular el promedio general de cada estudiante
    estudiantes.forEach(est => {let suma = est.calificaciones.reduce((a, b) => a + b, 0);
    est.promedio = suma / est.calificaciones.length; });
    estudiantes.forEach(est => {console.log("promedio de",`${est.nombre}: ${est.promedio.toFixed(2)}`);});

    // 2. Identificar estudiantes candidatos a beca (promedio >= 90 y asistencia >= 95)
    let candidatosBeca = estudiantes.filter(est => est.promedio >= 90 && est.asistencia >= 95);
    candidatosBeca.forEach(est => console.log("candidato a beca:",est.nombre));

    // 3. Agrupar estudiantes por carrera y calcular el promedio por carrera

    

    // 4. Encontrar al estudiante con mejor rendimiento general
    let mejor= estudiantes.reduce((best, est) => est.promedio > best.promedio ? est : best);
    console.log("Mejor estudiante:",`${mejor.nombre} con promedio de ${mejor.promedio.toFixed(2)}`);

    // 5. Generar una lista de estudiantes en riesgo académico (promedio < 80)
    let riesgo = estudiantes.filter(est => est.promedio < 80);
    riesgo.forEach(est => console.log("Riesgo academico:",est.nombre));

