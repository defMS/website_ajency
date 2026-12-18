/*DALLA DISPENSA + AGGIUNTA ALLA FINE DI UN ELSE IF */

var nodoNumeroDomanda;
var nodoTestoDomanda;
var nodoRisposta0;
var nodoTestoRisposta0;
var nodoRisposta1;
var nodoTestoRisposta1;
var nodoRisposta2;
var nodoTestoRisposta2;
var nodoAvanti;
var nodoIndietro;
var nodoRisultato;
var nodoInizia;
var numeroDomande;
var numeroDomandaCorrente;
var risposteDate;
function gestoreLoad () {
   try {
		nodoNumeroDomanda = document.getElementById("numeroDomanda");
		nodoTestoDomanda = document.getElementById("testoDomanda");
		nodoRisposta0 = document.getElementById("risposta0");
		nodoTestoRisposta0 = document.getElementById("testoRisposta0");
		nodoRisposta1 = document.getElementById("risposta1");
		nodoTestoRisposta1 = document.getElementById("testoRisposta1");
		nodoRisposta2 = document.getElementById("risposta2");
		nodoTestoRisposta2 = document.getElementById("testoRisposta2");
		nodoAvanti = document.getElementById("avanti");
		nodoIndietro = document.getElementById("indietro");
		nodoRisultato = document.getElementById("risultato");
		nodoInizia = document.getElementById("inizia");
		nodoAvanti.onclick = gestoreClickAvanti;
		nodoIndietro.onclick = gestoreClickIndietro;
		nodoInizia.onclick = gestoreClickInizia;
		numeroDomande = quiz.length;
		nuovoQuiz();
   } catch ( e ) {
      alert("gestoreLoad " + e);
   }
}
window.onload = gestoreLoad;

function nuovoQuiz () { 
	numeroDomandaCorrente = 0; 
	aggiornaDomanda(numeroDomandaCorrente); 
	scriviMessaggio(nodoRisultato, "");
	risposteDate = [];
}

function aggiornaDomanda (i) {
	scriviMessaggio(nodoNumeroDomanda, "Domanda " + (i + 1) + " di " + numeroDomande);
	var parte = quiz[i];
	scriviMessaggio(nodoTestoDomanda, parte.domanda)
	scriviMessaggio(nodoTestoRisposta0, parte.risposte[0]);
	scriviMessaggio(nodoTestoRisposta1, parte.risposte[1]);
	scriviMessaggio(nodoTestoRisposta2, parte.risposte[2]);
	nodoRisposta0.checked = false;
	nodoRisposta1.checked = false;
	nodoRisposta2.checked = false;
}
var quiz = [
	{	// domanda 1
		domanda : "Dove vorrebbe svolgere l'evento?",
		risposte : [
					"Italia",
					"Paesi Extra Europei",
					"Europa"
					],
		rispostaEsatta : 0
	},
	{	// domanda 2
		domanda : "Quale è la durata dell'evento?",
		risposte : [
					"Un solo giorno",
					"Una settimana",
					"un mese o più"
					],

		rispostaEsatta : 1 
	},
	{	// domanda 3
		domanda : "Quanto tempo abbiamo a disposizione per la programmazione dell'evento?",
		risposte : [
					"Pochi giorni",
					"Una settimana",
					"Più di un mese"
					],
		rispostaEsatta : 2
	},
	{	// domanda 4
		domanda : "A che tipo di evento è interessato? ",
		risposte : [
			         "Eventi bancari",
			         "Eventi fieristici",
			         "Altri tipi di eventi"
					],
		rispostaEsatta : 1
	},

	{	// domanda 5
		domanda : "Di Quanti Hostess o Steward avrà bisogno? ",
		risposte : [
			         "5 o meno",
			         "10 o meno",
			         "20 o meno"
					],
		rispostaEsatta : 2
	},
	{	// domanda 6
		domanda : "Crede di aver bisogno di altri servizi oltre a quelli elencati nel sito? ",
		risposte : [
			         "Sicuramente no",
			         "Non saprei",
			         "Assolutamente sì"
					],
		rispostaEsatta : 0
	}
];
function scriviMessaggio (nodo, messaggio) {
	var nodoTesto = document.createTextNode(messaggio);
	if (nodo.childNodes.length == 0) {
		nodo.appendChild(nodoTesto);
	} else {
		nodo.replaceChild(nodoTesto, nodo.firstChild);
	}
}
function gestoreClickAvanti () { 
	try {
		if (numeroDomandaCorrente == numeroDomande) {
			return;
		}
		if (nodoRisposta0.checked) {
			risposteDate[numeroDomandaCorrente] = 0;
		} else if (nodoRisposta1.checked) {
			risposteDate[numeroDomandaCorrente] = 1;
		} else if (nodoRisposta2.checked) {
			risposteDate[numeroDomandaCorrente] = 2;
		} else {
			return;
		}
		numeroDomandaCorrente++;
		if (numeroDomandaCorrente == numeroDomande) {
			var esito = calcolaEsito();
			var s;
			if (esito == 1) {
				s = " 1 sola risposta esatta su "+ numeroDomande + " siamo desolati ma non facciamo al caso suo";
			} else if(esito ==2){
				s = esito+ " sole risposte coerenti con il nostro servizio su "+ numeroDomande + " siamo desolati ma non facciamo al caso suo";
			} else {
				s = esito+ " risposte coerenti con il nostro servizio! Contatti la nostra agenzia per concordare il suo evento!";
			}
			scriviMessaggio(nodoRisultato, s);
		} else {
			aggiornaDomanda(numeroDomandaCorrente);
		}
	} catch ( e ) {
		alert("gestoreClickAvanti " + e );
	}
}
function gestoreClickIndietro () {
	try {
		if (numeroDomandaCorrente == 0) {
			return;
		} else {
			numeroDomandaCorrente--;
			aggiornaDomanda(numeroDomandaCorrente);
		}
	} catch ( e ) {
		alert ("gestoreClickIndietro " + e);
	}
}

function calcolaEsito () {
	var numeroRisposteEsatte = 0;
	for (var i = 0; i < quiz.length; i++) {
		var parte = quiz[i];
		if (parte.rispostaEsatta == risposteDate[i]) {
			numeroRisposteEsatte++;
		}
	}
	return numeroRisposteEsatte;
}
function gestoreClickInizia () {
	try {
		nuovoQuiz();
	} catch ( e ) {
		alert("gestoreClickInizia " + e);
	}
}