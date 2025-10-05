import yargs from 'yargs'; // Import the default export (the yargs function)


// Then, access argv by calling yargs with process.argv
export const { argv } = yargs(process.argv.slice(2))
  .option('b', {
    alias: 'base',
    type: 'number',
    demandOption: true,
    describe:'Es la base de la tabla de multiplicar'
  })
  .option('l', {
    alias: 'listar',
    type: "boolean",
    default: false,
    demandOption: false,
    describe: 'mostar la tabla en consola'
  })
  .option('h', {
    alias: 'hasta',
    type: "number",
    default: 10,
    demandOption: false,
    describe: 'definir hasta que número se haran las multiplicaciones'
  })
.check((argv, options) => {
    if(isNaN(argv.b)) {
        throw 'La base debe de ser un numero';
    }
    return true;
  });