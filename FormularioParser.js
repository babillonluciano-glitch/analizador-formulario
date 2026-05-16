// Generated from Formulario.g4 by ANTLR 4.13.1
// jshint ignore: start
import antlr4 from 'antlr4';
import FormularioListener from './FormularioListener.js';
import FormularioVisitor from './FormularioVisitor.js';

const serializedATN = [4,1,15,43,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,1,0,1,0,1,0,1,0,5,0,17,8,0,10,0,12,0,20,9,0,1,0,1,0,1,0,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,3,1,3,1,3,3,3,37,8,3,1,4,1,4,1,5,1,5,1,5,0,
0,6,0,2,4,6,8,10,0,2,1,0,2,4,1,0,5,6,39,0,12,1,0,0,0,2,24,1,0,0,0,4,31,1,
0,0,0,6,36,1,0,0,0,8,38,1,0,0,0,10,40,1,0,0,0,12,13,5,1,0,0,13,14,3,10,5,
0,14,18,5,7,0,0,15,17,3,2,1,0,16,15,1,0,0,0,17,20,1,0,0,0,18,16,1,0,0,0,
18,19,1,0,0,0,19,21,1,0,0,0,20,18,1,0,0,0,21,22,5,8,0,0,22,23,5,0,0,1,23,
1,1,0,0,0,24,25,3,10,5,0,25,26,5,9,0,0,26,27,3,4,2,0,27,28,5,10,0,0,28,29,
3,6,3,0,29,30,5,11,0,0,30,3,1,0,0,0,31,32,7,0,0,0,32,5,1,0,0,0,33,37,5,12,
0,0,34,37,5,13,0,0,35,37,3,8,4,0,36,33,1,0,0,0,36,34,1,0,0,0,36,35,1,0,0,
0,37,7,1,0,0,0,38,39,7,1,0,0,39,9,1,0,0,0,40,41,5,14,0,0,41,11,1,0,0,0,2,
18,36];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class FormularioParser extends antlr4.Parser {

    static grammarFileName = "Formulario.g4";
    static literalNames = [ null, "'formulario'", "'texto'", "'numero'", 
                            "'booleano'", "'verdadero'", "'falso'", "'{'", 
                            "'}'", "':'", "'='", "';'" ];
    static symbolicNames = [ null, "FORMULARIO", "TEXTO", "NUMERO_T", "BOOLEANO", 
                             "VERDADERO", "FALSO", "LLAVE_IZQ", "LLAVE_DER", 
                             "DOS_PUNTOS", "IGUAL", "PUNTO_COMA", "CADENA", 
                             "NUMERO", "ID", "WS" ];
    static ruleNames = [ "formulario", "campo", "tipo", "valor", "booleano", 
                         "id" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = FormularioParser.ruleNames;
        this.literalNames = FormularioParser.literalNames;
        this.symbolicNames = FormularioParser.symbolicNames;
    }



	formulario() {
	    let localctx = new FormularioContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, FormularioParser.RULE_formulario);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 12;
	        this.match(FormularioParser.FORMULARIO);
	        this.state = 13;
	        this.id();
	        this.state = 14;
	        this.match(FormularioParser.LLAVE_IZQ);
	        this.state = 18;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===14) {
	            this.state = 15;
	            this.campo();
	            this.state = 20;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 21;
	        this.match(FormularioParser.LLAVE_DER);
	        this.state = 22;
	        this.match(FormularioParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	campo() {
	    let localctx = new CampoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, FormularioParser.RULE_campo);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 24;
	        this.id();
	        this.state = 25;
	        this.match(FormularioParser.DOS_PUNTOS);
	        this.state = 26;
	        this.tipo();
	        this.state = 27;
	        this.match(FormularioParser.IGUAL);
	        this.state = 28;
	        this.valor();
	        this.state = 29;
	        this.match(FormularioParser.PUNTO_COMA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo() {
	    let localctx = new TipoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, FormularioParser.RULE_tipo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 31;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 28) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	valor() {
	    let localctx = new ValorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, FormularioParser.RULE_valor);
	    try {
	        this.state = 36;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 12:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 33;
	            this.match(FormularioParser.CADENA);
	            break;
	        case 13:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 34;
	            this.match(FormularioParser.NUMERO);
	            break;
	        case 5:
	        case 6:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 35;
	            this.booleano();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	booleano() {
	    let localctx = new BooleanoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, FormularioParser.RULE_booleano);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 38;
	        _la = this._input.LA(1);
	        if(!(_la===5 || _la===6)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	id() {
	    let localctx = new IdContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, FormularioParser.RULE_id);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 40;
	        this.match(FormularioParser.ID);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

FormularioParser.EOF = antlr4.Token.EOF;
FormularioParser.FORMULARIO = 1;
FormularioParser.TEXTO = 2;
FormularioParser.NUMERO_T = 3;
FormularioParser.BOOLEANO = 4;
FormularioParser.VERDADERO = 5;
FormularioParser.FALSO = 6;
FormularioParser.LLAVE_IZQ = 7;
FormularioParser.LLAVE_DER = 8;
FormularioParser.DOS_PUNTOS = 9;
FormularioParser.IGUAL = 10;
FormularioParser.PUNTO_COMA = 11;
FormularioParser.CADENA = 12;
FormularioParser.NUMERO = 13;
FormularioParser.ID = 14;
FormularioParser.WS = 15;

FormularioParser.RULE_formulario = 0;
FormularioParser.RULE_campo = 1;
FormularioParser.RULE_tipo = 2;
FormularioParser.RULE_valor = 3;
FormularioParser.RULE_booleano = 4;
FormularioParser.RULE_id = 5;

class FormularioContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_formulario;
    }

	FORMULARIO() {
	    return this.getToken(FormularioParser.FORMULARIO, 0);
	};

	id() {
	    return this.getTypedRuleContext(IdContext,0);
	};

	LLAVE_IZQ() {
	    return this.getToken(FormularioParser.LLAVE_IZQ, 0);
	};

	LLAVE_DER() {
	    return this.getToken(FormularioParser.LLAVE_DER, 0);
	};

	EOF() {
	    return this.getToken(FormularioParser.EOF, 0);
	};

	campo = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(CampoContext);
	    } else {
	        return this.getTypedRuleContext(CampoContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterFormulario(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitFormulario(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitFormulario(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CampoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_campo;
    }

	id() {
	    return this.getTypedRuleContext(IdContext,0);
	};

	DOS_PUNTOS() {
	    return this.getToken(FormularioParser.DOS_PUNTOS, 0);
	};

	tipo() {
	    return this.getTypedRuleContext(TipoContext,0);
	};

	IGUAL() {
	    return this.getToken(FormularioParser.IGUAL, 0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	PUNTO_COMA() {
	    return this.getToken(FormularioParser.PUNTO_COMA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterCampo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitCampo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitCampo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TipoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_tipo;
    }

	TEXTO() {
	    return this.getToken(FormularioParser.TEXTO, 0);
	};

	NUMERO_T() {
	    return this.getToken(FormularioParser.NUMERO_T, 0);
	};

	BOOLEANO() {
	    return this.getToken(FormularioParser.BOOLEANO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterTipo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitTipo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitTipo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ValorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_valor;
    }

	CADENA() {
	    return this.getToken(FormularioParser.CADENA, 0);
	};

	NUMERO() {
	    return this.getToken(FormularioParser.NUMERO, 0);
	};

	booleano() {
	    return this.getTypedRuleContext(BooleanoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterValor(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitValor(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitValor(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BooleanoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_booleano;
    }

	VERDADERO() {
	    return this.getToken(FormularioParser.VERDADERO, 0);
	};

	FALSO() {
	    return this.getToken(FormularioParser.FALSO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterBooleano(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitBooleano(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitBooleano(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class IdContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = FormularioParser.RULE_id;
    }

	ID() {
	    return this.getToken(FormularioParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.enterId(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof FormularioListener ) {
	        listener.exitId(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof FormularioVisitor ) {
	        return visitor.visitId(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




FormularioParser.FormularioContext = FormularioContext; 
FormularioParser.CampoContext = CampoContext; 
FormularioParser.TipoContext = TipoContext; 
FormularioParser.ValorContext = ValorContext; 
FormularioParser.BooleanoContext = BooleanoContext; 
FormularioParser.IdContext = IdContext; 
