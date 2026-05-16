// Generated from c:/Users/juanp/Desktop/analizador/Formulario.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.Lexer;
import org.antlr.v4.runtime.CharStream;
import org.antlr.v4.runtime.Token;
import org.antlr.v4.runtime.TokenStream;
import org.antlr.v4.runtime.*;
import org.antlr.v4.runtime.atn.*;
import org.antlr.v4.runtime.dfa.DFA;
import org.antlr.v4.runtime.misc.*;

@SuppressWarnings({"all", "warnings", "unchecked", "unused", "cast", "CheckReturnValue", "this-escape"})
public class FormularioLexer extends Lexer {
	static { RuntimeMetaData.checkVersion("4.13.1", RuntimeMetaData.VERSION); }

	protected static final DFA[] _decisionToDFA;
	protected static final PredictionContextCache _sharedContextCache =
		new PredictionContextCache();
	public static final int
		FORMULARIO=1, TEXTO=2, NUMERO_T=3, BOOLEANO=4, VERDADERO=5, FALSO=6, LLAVE_IZQ=7, 
		LLAVE_DER=8, DOS_PUNTOS=9, IGUAL=10, PUNTO_COMA=11, CADENA=12, NUMERO=13, 
		ID=14, WS=15;
	public static String[] channelNames = {
		"DEFAULT_TOKEN_CHANNEL", "HIDDEN"
	};

	public static String[] modeNames = {
		"DEFAULT_MODE"
	};

	private static String[] makeRuleNames() {
		return new String[] {
			"FORMULARIO", "TEXTO", "NUMERO_T", "BOOLEANO", "VERDADERO", "FALSO", 
			"LLAVE_IZQ", "LLAVE_DER", "DOS_PUNTOS", "IGUAL", "PUNTO_COMA", "CADENA", 
			"NUMERO", "ID", "WS"
		};
	}
	public static final String[] ruleNames = makeRuleNames();

	private static String[] makeLiteralNames() {
		return new String[] {
			null, "'formulario'", "'texto'", "'numero'", "'booleano'", "'verdadero'", 
			"'falso'", "'{'", "'}'", "':'", "'='", "';'"
		};
	}
	private static final String[] _LITERAL_NAMES = makeLiteralNames();
	private static String[] makeSymbolicNames() {
		return new String[] {
			null, "FORMULARIO", "TEXTO", "NUMERO_T", "BOOLEANO", "VERDADERO", "FALSO", 
			"LLAVE_IZQ", "LLAVE_DER", "DOS_PUNTOS", "IGUAL", "PUNTO_COMA", "CADENA", 
			"NUMERO", "ID", "WS"
		};
	}
	private static final String[] _SYMBOLIC_NAMES = makeSymbolicNames();
	public static final Vocabulary VOCABULARY = new VocabularyImpl(_LITERAL_NAMES, _SYMBOLIC_NAMES);

	/**
	 * @deprecated Use {@link #VOCABULARY} instead.
	 */
	@Deprecated
	public static final String[] tokenNames;
	static {
		tokenNames = new String[_SYMBOLIC_NAMES.length];
		for (int i = 0; i < tokenNames.length; i++) {
			tokenNames[i] = VOCABULARY.getLiteralName(i);
			if (tokenNames[i] == null) {
				tokenNames[i] = VOCABULARY.getSymbolicName(i);
			}

			if (tokenNames[i] == null) {
				tokenNames[i] = "<INVALID>";
			}
		}
	}

	@Override
	@Deprecated
	public String[] getTokenNames() {
		return tokenNames;
	}

	@Override

	public Vocabulary getVocabulary() {
		return VOCABULARY;
	}


	public FormularioLexer(CharStream input) {
		super(input);
		_interp = new LexerATNSimulator(this,_ATN,_decisionToDFA,_sharedContextCache);
	}

	@Override
	public String getGrammarFileName() { return "Formulario.g4"; }

	@Override
	public String[] getRuleNames() { return ruleNames; }

	@Override
	public String getSerializedATN() { return _serializedATN; }

	@Override
	public String[] getChannelNames() { return channelNames; }

	@Override
	public String[] getModeNames() { return modeNames; }

	@Override
	public ATN getATN() { return _ATN; }

	public static final String _serializedATN =
		"\u0004\u0000\u000ft\u0006\uffff\uffff\u0002\u0000\u0007\u0000\u0002\u0001"+
		"\u0007\u0001\u0002\u0002\u0007\u0002\u0002\u0003\u0007\u0003\u0002\u0004"+
		"\u0007\u0004\u0002\u0005\u0007\u0005\u0002\u0006\u0007\u0006\u0002\u0007"+
		"\u0007\u0007\u0002\b\u0007\b\u0002\t\u0007\t\u0002\n\u0007\n\u0002\u000b"+
		"\u0007\u000b\u0002\f\u0007\f\u0002\r\u0007\r\u0002\u000e\u0007\u000e\u0001"+
		"\u0000\u0001\u0000\u0001\u0000\u0001\u0000\u0001\u0000\u0001\u0000\u0001"+
		"\u0000\u0001\u0000\u0001\u0000\u0001\u0000\u0001\u0000\u0001\u0001\u0001"+
		"\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0001\u0002\u0001"+
		"\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001\u0002\u0001"+
		"\u0003\u0001\u0003\u0001\u0003\u0001\u0003\u0001\u0003\u0001\u0003\u0001"+
		"\u0003\u0001\u0003\u0001\u0003\u0001\u0004\u0001\u0004\u0001\u0004\u0001"+
		"\u0004\u0001\u0004\u0001\u0004\u0001\u0004\u0001\u0004\u0001\u0004\u0001"+
		"\u0004\u0001\u0005\u0001\u0005\u0001\u0005\u0001\u0005\u0001\u0005\u0001"+
		"\u0005\u0001\u0006\u0001\u0006\u0001\u0007\u0001\u0007\u0001\b\u0001\b"+
		"\u0001\t\u0001\t\u0001\n\u0001\n\u0001\u000b\u0001\u000b\u0005\u000b]"+
		"\b\u000b\n\u000b\f\u000b`\t\u000b\u0001\u000b\u0001\u000b\u0001\f\u0004"+
		"\fe\b\f\u000b\f\f\ff\u0001\r\u0004\rj\b\r\u000b\r\f\rk\u0001\u000e\u0004"+
		"\u000eo\b\u000e\u000b\u000e\f\u000ep\u0001\u000e\u0001\u000e\u0000\u0000"+
		"\u000f\u0001\u0001\u0003\u0002\u0005\u0003\u0007\u0004\t\u0005\u000b\u0006"+
		"\r\u0007\u000f\b\u0011\t\u0013\n\u0015\u000b\u0017\f\u0019\r\u001b\u000e"+
		"\u001d\u000f\u0001\u0000\u0004\u0003\u0000\n\n\r\r\"\"\u0001\u000009\u0002"+
		"\u0000AZaz\u0003\u0000\t\n\r\r  w\u0000\u0001\u0001\u0000\u0000\u0000"+
		"\u0000\u0003\u0001\u0000\u0000\u0000\u0000\u0005\u0001\u0000\u0000\u0000"+
		"\u0000\u0007\u0001\u0000\u0000\u0000\u0000\t\u0001\u0000\u0000\u0000\u0000"+
		"\u000b\u0001\u0000\u0000\u0000\u0000\r\u0001\u0000\u0000\u0000\u0000\u000f"+
		"\u0001\u0000\u0000\u0000\u0000\u0011\u0001\u0000\u0000\u0000\u0000\u0013"+
		"\u0001\u0000\u0000\u0000\u0000\u0015\u0001\u0000\u0000\u0000\u0000\u0017"+
		"\u0001\u0000\u0000\u0000\u0000\u0019\u0001\u0000\u0000\u0000\u0000\u001b"+
		"\u0001\u0000\u0000\u0000\u0000\u001d\u0001\u0000\u0000\u0000\u0001\u001f"+
		"\u0001\u0000\u0000\u0000\u0003*\u0001\u0000\u0000\u0000\u00050\u0001\u0000"+
		"\u0000\u0000\u00077\u0001\u0000\u0000\u0000\t@\u0001\u0000\u0000\u0000"+
		"\u000bJ\u0001\u0000\u0000\u0000\rP\u0001\u0000\u0000\u0000\u000fR\u0001"+
		"\u0000\u0000\u0000\u0011T\u0001\u0000\u0000\u0000\u0013V\u0001\u0000\u0000"+
		"\u0000\u0015X\u0001\u0000\u0000\u0000\u0017Z\u0001\u0000\u0000\u0000\u0019"+
		"d\u0001\u0000\u0000\u0000\u001bi\u0001\u0000\u0000\u0000\u001dn\u0001"+
		"\u0000\u0000\u0000\u001f \u0005f\u0000\u0000 !\u0005o\u0000\u0000!\"\u0005"+
		"r\u0000\u0000\"#\u0005m\u0000\u0000#$\u0005u\u0000\u0000$%\u0005l\u0000"+
		"\u0000%&\u0005a\u0000\u0000&\'\u0005r\u0000\u0000\'(\u0005i\u0000\u0000"+
		"()\u0005o\u0000\u0000)\u0002\u0001\u0000\u0000\u0000*+\u0005t\u0000\u0000"+
		"+,\u0005e\u0000\u0000,-\u0005x\u0000\u0000-.\u0005t\u0000\u0000./\u0005"+
		"o\u0000\u0000/\u0004\u0001\u0000\u0000\u000001\u0005n\u0000\u000012\u0005"+
		"u\u0000\u000023\u0005m\u0000\u000034\u0005e\u0000\u000045\u0005r\u0000"+
		"\u000056\u0005o\u0000\u00006\u0006\u0001\u0000\u0000\u000078\u0005b\u0000"+
		"\u000089\u0005o\u0000\u00009:\u0005o\u0000\u0000:;\u0005l\u0000\u0000"+
		";<\u0005e\u0000\u0000<=\u0005a\u0000\u0000=>\u0005n\u0000\u0000>?\u0005"+
		"o\u0000\u0000?\b\u0001\u0000\u0000\u0000@A\u0005v\u0000\u0000AB\u0005"+
		"e\u0000\u0000BC\u0005r\u0000\u0000CD\u0005d\u0000\u0000DE\u0005a\u0000"+
		"\u0000EF\u0005d\u0000\u0000FG\u0005e\u0000\u0000GH\u0005r\u0000\u0000"+
		"HI\u0005o\u0000\u0000I\n\u0001\u0000\u0000\u0000JK\u0005f\u0000\u0000"+
		"KL\u0005a\u0000\u0000LM\u0005l\u0000\u0000MN\u0005s\u0000\u0000NO\u0005"+
		"o\u0000\u0000O\f\u0001\u0000\u0000\u0000PQ\u0005{\u0000\u0000Q\u000e\u0001"+
		"\u0000\u0000\u0000RS\u0005}\u0000\u0000S\u0010\u0001\u0000\u0000\u0000"+
		"TU\u0005:\u0000\u0000U\u0012\u0001\u0000\u0000\u0000VW\u0005=\u0000\u0000"+
		"W\u0014\u0001\u0000\u0000\u0000XY\u0005;\u0000\u0000Y\u0016\u0001\u0000"+
		"\u0000\u0000Z^\u0005\"\u0000\u0000[]\b\u0000\u0000\u0000\\[\u0001\u0000"+
		"\u0000\u0000]`\u0001\u0000\u0000\u0000^\\\u0001\u0000\u0000\u0000^_\u0001"+
		"\u0000\u0000\u0000_a\u0001\u0000\u0000\u0000`^\u0001\u0000\u0000\u0000"+
		"ab\u0005\"\u0000\u0000b\u0018\u0001\u0000\u0000\u0000ce\u0007\u0001\u0000"+
		"\u0000dc\u0001\u0000\u0000\u0000ef\u0001\u0000\u0000\u0000fd\u0001\u0000"+
		"\u0000\u0000fg\u0001\u0000\u0000\u0000g\u001a\u0001\u0000\u0000\u0000"+
		"hj\u0007\u0002\u0000\u0000ih\u0001\u0000\u0000\u0000jk\u0001\u0000\u0000"+
		"\u0000ki\u0001\u0000\u0000\u0000kl\u0001\u0000\u0000\u0000l\u001c\u0001"+
		"\u0000\u0000\u0000mo\u0007\u0003\u0000\u0000nm\u0001\u0000\u0000\u0000"+
		"op\u0001\u0000\u0000\u0000pn\u0001\u0000\u0000\u0000pq\u0001\u0000\u0000"+
		"\u0000qr\u0001\u0000\u0000\u0000rs\u0006\u000e\u0000\u0000s\u001e\u0001"+
		"\u0000\u0000\u0000\u0005\u0000^fkp\u0001\u0006\u0000\u0000";
	public static final ATN _ATN =
		new ATNDeserializer().deserialize(_serializedATN.toCharArray());
	static {
		_decisionToDFA = new DFA[_ATN.getNumberOfDecisions()];
		for (int i = 0; i < _ATN.getNumberOfDecisions(); i++) {
			_decisionToDFA[i] = new DFA(_ATN.getDecisionState(i), i);
		}
	}
}