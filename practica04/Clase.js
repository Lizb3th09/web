
const fruta = { 
    nombre:"manzana" , 
    color: "rojo", 
    precio:"25",
    quimicos: false,

nutrientes:{
    vitaminaC:false,
    vitaminaE:false,
    biotina:false

}}

"entrar a las propiedades de un objeto"

for(let propiedad in fruta){
console.log(`${propiedad} : ${fruta[propiedad]}`);
}


"entrar a las propiedades de un objeto dentro de otro objeto"
for(let nutriente in fruta.nutrientes){
    console.log(`${nutriente}: ${fruta.nutrientes[nutriente]}`);
}


const computadora = {

tipo:"laptob",
modelo:"asus",
ram: 16,
procesador:"intel i5"


}


//acceso a propiedades



// notacion de punto
console.log(computadora.procesador);

//notacion de corchete
console.log(computadora['16']);


//accseso dinamico este tambien me salio mal
const prop = 'tipo'
console.log(computadora[prop]);


//modificar propiedaes

//cambiar el valor
computadora.ram = 32  
computadora.color='rojo'



// //copiar    este me salio mal
// const computadora2 = computadora
// console.log(computadora2);



//operaciones de copia y clonacion

// copia superficial

//object.assing
const computadoraCopia = Object.assign({},computadora)
console.log(computadoraCopia);



// eliminar un valor
delete computadora.color
delete computadoraCopia.tipo
console.log(computadora);


//spred operator....
const computadoraCopiaSpred = {... computadora}
console.log(computadoraCopiaSpred);



 const estudiante = {
    nombre: "Ana",
    edad: 20,
    carrera: "Programación"
 };
 const claves = Object.keys(estudiante);
 console.log(claves);



 const videojuego = {
    titulo: "Zelda",
    plataforma: "Nintendo Switch",
    precio: 59.99,
    año: 2023
 };

  console.log(Object.keys(videojuego));



 const estudiantes = {
    nombre: "Ana",
    edad: 20,
    carrera: "Programación"
 };


 const valores = Object.values(estudiantes);
    console.log(valores);





const ventas = {
    enero: 1500,
    febrero: 2300,
    marzo: 1800
 };

 const numeros = Object.values(ventas);
 console.log(numeros); // [1500, 2300, 1800]

  const total = numeros.reduce((suma, valor) => suma + valor, 0);
 console.log(total); 





  const estudiantess = {
    nombre: "Ana",
    edad: 20,
    carrera: "Programación"
 };
 const entradas = Object.entries(estudiantess);
 console.log(entradas);




  const restaurante = {
    pizza: 12.99,
    hamburguesa: 8.50,
    ensalada: 6.75
 };


 Object.entries(restaurante).forEach(([plato, precio]) => {
    console.log(`${plato}: $${precio}`);
 });