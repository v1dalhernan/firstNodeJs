import { writeFileSync } from 'fs';



 export const crearArchivo = async (base = 5, hasta = 10, mostrar = false) =>   {
    try {
        var salida = '';

        function imprimirTabla() {
            for (let i = 1; i <= hasta; i++) {
                salida += `${base} x ${i} = ${i * base}\n`;  
            }
            if(mostrar){
                console.log(salida.red);
            }
            
        }

        imprimirTabla();


        writeFileSync(`salida/tabla-${base}.txt`, salida);

        return `tabla-${base}.txt `;

    }
    catch (err) {
        throw err;
    }
    
}


