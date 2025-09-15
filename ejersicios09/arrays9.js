 // Practica 2

 console.log(" ejersicio 1.Sistema de Inventario de Tienda")
 console.log('')

 // 1. Agregar un nuevo producto 'webcam' con precio 1200
    let productos = ['laptop', 'mouse', 'teclado', 'monitor'];
    let precios = [15000, 500, 800, 3000];

    productos.push("webcam");
    precios.push(1200);
    console.log("productos:",productos)

//2. Encontrar si existe el producto 'mouse' en el inventario
    let buscar= productos.includes('mouse')
    console.log("tenemos mouse en el inventario?",buscar)

// 3.Obtener todos los productos que cuestan menos de 1000 pesos
    let productosM = productos.filter((_, i) => precios[i] < 1000);
    console.log("productos menores a 1000:", productosM);

// 4.Calcular el precio total de todos los productos
    const total= precios.reduce((suma,valor)=> suma + valor ,0)
    console.log("total:",total)
    console.log('')




 console.log(" ejersicio 2. Lista de Reproducción Musical")
 console.log('')

// 1.Agregar ‘Stairway to Heaven’ al inicio de la playlist
    let playlist = ['Bohemian Rhapsody', 'Hotel California', 'Imagine', 'Yesterday'];
    playlist.unshift('Stairway to Heaven')
    console.log("agregar Stairway to Heaven al principio",playlist)

//2.Eliminar la última canción de la lista
    playlist.pop()
    console.log("eliminar ultima cancion",playlist)

//3. Verificar si ‘Imagine’ está en la playlist
    let Buscar= playlist.includes('Imagine')
    console.log("esta imagine?",Buscar)

//4.Crear una nueva playlist solo con las canciones que tienen más de 8 caracteres
    const newplay = playlist.filter(cancion => cancion.length > 8);
    console.log("canciones con más de 8 caracteres:", newplay);




 console.log('')
 console.log(" ejersicio 3. calificaciones")
 console.log('')



    let calificaciones = [85, 92, 78, 96, 88, 73, 90, 87];

// 1.Encontrar la calificación más alta
    const caliM = Math.max(...Object.values(calificaciones));
    console.log(`puntaje mas alto: ${caliM}`)  

// 2.Verificar si todos los estudiantes aprobaron (calificación >= 70)
    let aprobaron = calificaciones.every(x => x >= 70);
    console.log("todos aprobaron mayor de 70?:",aprobaron)

// 3.Obtener solo las calificaciones sobresalientes (>= 90)
    let sobresalientes = calificaciones.filter(x => x >= 90);
    console.log("calificaciones mayor a 90:",sobresalientes)

// 4.Calcular el promedio de todas las calificaciones
    let promedio = calificaciones.reduce(( total,valor) => total + valor,0);
    let promediof = promedio / calificaciones.length;
    console.log("promedio final: ",promediof)




 console.log('')
 console.log(" ejersicio 4. organizador de tareas")
 console.log('')

    let tareas = ['comprar víveres', 'llamar al dentista', 'terminar proyecto', 'hacer ejercicio'];
    let completadas = [false, true, false, false];

// 1.Agregar una nueva tarea ‘revisar emails’
    tareas.push('revisar emails')
    console.log("agregar  revisar emails",tareas)

// 2.Marcar la primera tarea como completada
    completadas[0] = true;
    console.log("marcar como completado la primera", completadas)

// 3.Obtener solo las tareas que NO están completadas

    let pendientes = tareas.filter((_, i) => !completadas[i]);
    console.log("pendientes:", pendientes);

// 4.Contar cuántas tareas faltan por completar
    let faltan = completadas.filter(x => !x).length;
    console.log("faltantes:", faltan);




 console.log('')
 console.log(" ejersicio 5.Catálogo de Libros")
 console.log('')

    let libros = [
    {titulo: 'Cien años de soledad', autor: 'García Márquez', año: 1967},
    {titulo: '1984', autor: 'George Orwell', año: 1949},
    {titulo: 'Don Quijote', autor: 'Cervantes', año: 1605},
    {titulo: 'El principito', autor: 'Saint-Exupéry', año: 1943}]



// 1.Agregar un nuevo libro: {titulo: ‘Rayuela’, autor: ‘Cortázar’, año: 1963}
    const nuevoLibro = {titulo: 'Rayuela', autor: 'Cortázar', año: 1963};
    libros.push(nuevoLibro);
    console.log('Libro agregado:', nuevoLibro);

// 2.Encontrar el libro más antiguo
    const antiguo = libros.find(x=> x.año === Math.min(...libros.map(x => x.año)));
        console.log('Libro antiguo:',antiguo);

// 3.Obtener todos los libros publicados después de 1950
    const Ldespues1950 = libros.filter(x => x.año > 1950).map(x => x.titulo);
    console.log('libros despues de 1950:',Ldespues1950);

// 4.Crear un array solo con los títulos de todos los libros
    const titulos = libros.map(x => x.titulo);
    console.log('titulos:',titulos);