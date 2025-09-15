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


// Ejercicio 2: Inventario de tienda   ESTA MAL

console.log("Ejersicio 2")
console.log('')

const tienda = {
    camisetas: 25,
    pantalones: 15,
    zapatos: 8,
    gorras: 12,
    chaquetas: 3
 };

 // 1. Mostrar productos con stock bajo (< 10)   

 const bajo = Object.values(tienda).filter(x => x < 10);
console.log("estock bajo:",bajo);



 // 2. Calcular el total de productos en inventario
 const product = Object.values(tienda).reduce((suma,valor)=> suma + valor ,0)
 console.log("productos inventario:",product);

// 3. Mostrar cada producto con su estado de stock (alto/
// medio/bajo)

const Alto = Object.values(tienda).filter(x => x > 10);
console.log("estock alto:",Alto);



 // 4. Crear un resumen del inventario
// console.log('')











// // Ejercicio 3: Sistema de usuarios
// console.log("Ejersicio 3")
// console.log('')



const usuarios = {
admin: { rol: "administrador", activo: true, 
ultimoAcceso: "2024-01-15" },
juan: { rol: "usuario", activo: true, ultimoAcceso: 
"2024-01-10" },
 maria: { rol: "moderador", activo: false, ultimoAcceso: 
"2023-12-20" },
    carlos: { rol: "usuario", activo: true, ultimoAcceso: 
"2024-01-12" }
 };



 // 1. Listar todos los nombres de usuario
 // 2. Contar usuarios activos
 // 3. Mostrar usuarios por rol
 // 4. Encontrar el usuario con acceso más reciente



