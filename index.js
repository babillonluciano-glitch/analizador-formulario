import fs from 'fs';
import antlr4 from 'antlr4';

import FormularioLexer from './FormularioLexer.js';
import FormularioParser from './FormularioParser.js';

const input = fs.readFileSync('input.txt', 'utf8');

const chars = new antlr4.InputStream(input);

const lexer = new FormularioLexer(chars);

const tokens = new antlr4.CommonTokenStream(lexer);

const parser = new FormularioParser(tokens);

parser.buildParseTrees = true;

const erroresLexicos = [];
const erroresSintacticos = [];

// ================= LEXER =================

lexer.removeErrorListeners();

lexer.addErrorListener({
    syntaxError: (recognizer, offendingSymbol, line, column, msg) => {

        erroresLexicos.push({
            linea: line,
            columna: column,
            mensaje: msg
        });
    }
});

// ================= PARSER =================

parser.removeErrorListeners();

parser.addErrorListener({

    syntaxError: (recognizer, offendingSymbol, line, column, msg) => {

        erroresSintacticos.push({
            linea: line,
            columna: column,
            mensaje: msg
        });
    },

    reportAmbiguity: () => {},
    reportAttemptingFullContext: () => {},
    reportContextSensitivity: () => {}
});

// ================= ANALISIS =================

const tree = parser.formulario();

console.log('══════════════════════════════');
console.log(' ANALISIS DEL FORMULARIO');
console.log('══════════════════════════════\n');

const totalErrores =
    erroresLexicos.length +
    erroresSintacticos.length;

if (totalErrores === 0) {

    console.log('✅ FORMULARIO CORRECTO\n');

    console.log(tree.toStringTree(parser.ruleNames, parser));

} else {

    console.log(`❌ Se encontraron ${totalErrores} errores\n`);

    if (erroresLexicos.length > 0) {

        console.log('ERRORES LEXICOS\n');

        erroresLexicos.forEach((e, i) => {

            console.log(
                `${i + 1}. Línea ${e.linea}, columna ${e.columna}`
            );

            console.log(e.mensaje);
        });
    }

    if (erroresSintacticos.length > 0) {

        console.log('\nERRORES SINTACTICOS\n');

        erroresSintacticos.forEach((e, i) => {

            console.log(
                `${i + 1}. Línea ${e.linea}, columna ${e.columna}`
            );

            console.log(e.mensaje);
        });
    }
}