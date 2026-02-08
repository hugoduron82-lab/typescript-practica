// PRÁCTICA DE TYPESCRIPT - UNIÓN, TUPLAS Y DESESTRUCTURACIÓN

// 1. TIPOS DE UNIÓN
type Identificador = string | number;


// 2. INTERFACES
interface Usuario {
    id: Identificador;           
    nombre: string;              
    edad: number;                
    fechaNacimiento?: string;   
    ciudad?: string;           // Propiedad adicional para ciudad

}

// 3. TUPLAS


function obtenerUbicacionTegucigalpa(): [number, number] {
  
    const latitud: number = 14.0818;
    const longitud: number = -87.2068;
    
    return [latitud, longitud];
}

function obtenerInfoCiudad(): [string, number, number] {
    return ["Tegucigalpa", 14.0818, -87.2068];
}

// 4. OBJETOS

const usuarioHondureno1: Usuario = {
    id: "HN-777",
    nombre: "Hugo Duron",
    edad: 45,
    fechaNacimiento: "1982-06-14",
    ciudad: "Tegucigalpa"
};

console.log("========== USUARIO HONDUREÑO 1 ==========");
console.log(`ID: ${usuarioHondureno1.id}`);
console.log(`Nombre: ${usuarioHondureno1.nombre}`);
console.log(`Edad: ${usuarioHondureno1.edad}`);
console.log(`Fecha Nacimiento: ${usuarioHondureno1.fechaNacimiento}`);
console.log(`Ciudad: ${usuarioHondureno1.ciudad}`);

const usuarioHondureno2: Usuario = {
    id: 2026,
    nombre: "Fabiola Meza",
    edad: 40,
    fechaNacimiento: "1990-07-13",
    ciudad: "Tegucigalpa"
};

console.log("\n========== USUARIO HONDUREÑO 2 ==========");
console.log(`ID: ${usuarioHondureno2.id} (tipo: ${typeof usuarioHondureno2.id})`);
console.log(`Nombre: ${usuarioHondureno2.nombre}`);
console.log(`Edad: ${usuarioHondureno2.edad}`);
console.log(`Fecha Nacimiento: ${usuarioHondureno2.fechaNacimiento || 'No especificada'}`);
console.log(`Ciudad: ${usuarioHondureno2.ciudad}`);

// 5. DESESTRUCTURACIÓN

const [latitudTegucigalpa, longitudTegucigalpa] = obtenerUbicacionTegucigalpa();

console.log(`Latitud: ${latitudTegucigalpa}° N`);
console.log(`Longitud: ${longitudTegucigalpa}° W`);
console.log(`Coordenadas completas: [${latitudTegucigalpa}, ${longitudTegucigalpa}]`);

console.log("\n========== INFORMACIÓN COMPLETA DE LA CIUDAD ==========");
const [nombreCiudad, lat, lon] = obtenerInfoCiudad();
console.log(`Ciudad: ${nombreCiudad}`);
console.log(`Latitud: ${lat}° N`);
console.log(`Longitud: ${lon}° W`);
