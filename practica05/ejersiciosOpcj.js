// Practica 1
console.log("Practica 1")
console.log('')

// Ejercicio 1: Análisis de calificaciones

console.log("Ejersicio 1")

const calificaciones = {
    matematicas: 85,
    historia: 92,
    ciencias: 78,
    arte: 95,
    educacionFisica: 88
 }


 // 1. mostrar todas las materias

 const materias = Object.keys(calificaciones);   
 console.log("materias: ",materias);

 // 2. calcular promedio final

const calif= Object.values(calificaciones);
const promedio = calif.reduce((suma,valor)=> suma + valor ,0)
const promfinal= promedio/5 
console.log("promedio final: ",promfinal)  


// 3. calificacion mas alta

const caliM = Math.max(...Object.values(calificaciones));
console.log(`puntaje mas alto: ${caliM}`)   

// 4. Contar cuántas materias tienen calificación >= 90

const alta = Object.values(calificaciones).filter(x => x > 90);
console.log("Materias mayor a 90:",alta);
console.log('')


// Ejercicio 2: Inventario de tienda

console.log("Ejercicio 2")
console.log('')

const tienda = {
    camisetas: 25,
    pantalones: 15,
    zapatos: 8,
    gorras: 12,
    chaquetas: 3
};

// 1. Mostrar productos con stock bajo (< 10)
console.log("Productos con stock bajo:");
for (const [producto, cantidad] of Object.entries(tienda)) {
    if (cantidad < 10) {
        console.log(`${producto}: ${cantidad}`);
    }
}

// 2. Calcular el total de productos en inventario
const total = Object.values(tienda).reduce((suma, valor) => suma + valor, 0);
console.log("Total en inventario:", total);

// 3. Mostrar cada producto con su estado de stock (alto/medio/bajo)
// alto: > 20, medio: 10–20, bajo: < 10
console.log("Estado de stock:");
for (const [producto, cantidad] of Object.entries(tienda)) {
    let estado = "";
    if (cantidad > 20) estado = "alto";
    else if (cantidad >= 10) estado = "medio";
    else estado = "bajo";
    console.log(`${producto}: ${cantidad} (${estado})`);
}

// 4. Crear un resumen del inventario
const resumen = {
    totalProductos: total,
    productosBajo: Object.entries(tienda).filter(([_, c]) => c < 10).length,
    productosMedio: Object.entries(tienda).filter(([_, c]) => c >= 10 && c <= 20).length,
    productosAlto: Object.entries(tienda).filter(([_, c]) => c > 20).length
};

console.log("Resumen del inventario:", resumen);
