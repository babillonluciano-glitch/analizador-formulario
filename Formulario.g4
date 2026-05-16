grammar Formulario;

// ================= PARSER =================

formulario
    : FORMULARIO id LLAVE_IZQ campo* LLAVE_DER EOF
    ;

campo
    : id DOS_PUNTOS tipo IGUAL valor PUNTO_COMA
    ;

tipo
    : TEXTO
    | NUMERO_T
    | BOOLEANO
    ;

valor
    : CADENA
    | NUMERO
    | booleano
    ;

booleano
    : VERDADERO
    | FALSO
    ;

id
    : ID
    ;

// ================= LEXER =================

FORMULARIO : 'formulario' ;

TEXTO      : 'texto' ;
NUMERO_T   : 'numero' ;
BOOLEANO   : 'booleano' ;

VERDADERO  : 'verdadero' ;
FALSO      : 'falso' ;

LLAVE_IZQ  : '{' ;
LLAVE_DER  : '}' ;
DOS_PUNTOS : ':' ;
IGUAL      : '=' ;
PUNTO_COMA : ';' ;

CADENA     : '"' (~["\r\n])* '"' ;

NUMERO     : [0-9]+ ;

ID         : [a-zA-Z]+ ;

WS         : [ \t\r\n]+ -> skip ;