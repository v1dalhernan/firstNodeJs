

import { crearArchivo } from './helpers/multiplicar.js';

import { argv } from './config/yargs.js';

import * as color from 'colors';

crearArchivo(argv.b, argv.h, argv.l)
    .then(nombreDelArchivo => console.log(nombreDelArchivo.green, 'creado'.green))
    .catch(error => console.log(error));