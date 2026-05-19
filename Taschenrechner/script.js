const anzeige = document.querySelector('.anzeige');
const modusBtn = document.getElementById('modusBtn');
let ausdruck = '';
let gradModus = true;

modusBtn.addEventListener('click', () => {
  gradModus = !gradModus;
  modusBtn.textContent = gradModus ? 'DEG' : 'RAD';
  modusBtn.classList.toggle('rad', !gradModus);
});

function runden(wert) {
  return parseFloat(parseFloat(wert).toPrecision(10));
}

function zuRadiant(wert) {
  return gradModus ? wert * Math.PI / 180 : wert;
}

document.querySelectorAll('.tasten button').forEach(taste => {
  taste.addEventListener('click', () => {
    const wert = taste.textContent;

    if (wert === 'C') {
      ausdruck = '';
      anzeige.textContent = '0';

    } else if (wert === 'CE') {
      ausdruck = ausdruck.slice(0, -1);
      anzeige.textContent = ausdruck || '0';

    } else if (wert === '=') {
      try {
        ausdruck = String(runden(eval(ausdruck)));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }

    } else if (['sin', 'cos', 'tan', 'cot'].includes(wert)) {
      try {
        const zahl = eval(ausdruck);
        let ergebnis;
        if (wert === 'sin') ergebnis = Math.sin(zuRadiant(zahl));
        else if (wert === 'cos') ergebnis = Math.cos(zuRadiant(zahl));
        else if (wert === 'tan') ergebnis = Math.tan(zuRadiant(zahl));
        else if (wert === 'cot') ergebnis = 1 / Math.tan(zuRadiant(zahl));
        ausdruck = String(runden(ergebnis));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }

    } else if (['log', 'ln', '√'].includes(wert)) {
      try {
        const zahl = eval(ausdruck);
        let ergebnis;
        if (wert === 'log') ergebnis = Math.log10(zahl);
        else if (wert === 'ln') ergebnis = Math.log(zahl);
        else if (wert === '√') ergebnis = Math.sqrt(zahl);
        ausdruck = String(runden(ergebnis));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }

    } else if (wert === 'x²') {
      try {
        ausdruck = String(runden(eval(ausdruck) ** 2));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }
    } else if (wert === 'xⁿ') {
      ausdruck += '**';
      anzeige.textContent = ausdruck;
    } else if (wert === 'π') {
      ausdruck += 'Math.PI';
      anzeige.textContent = ausdruck;
    } else if (wert === 'e') {
      ausdruck += 'Math.E';
      anzeige.textContent = ausdruck;
    } else if (wert === '1/x') {
      try {
        ausdruck = String(runden(1 / eval(ausdruck)));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }
    } else if (wert === '+/-') {
      try {
        ausdruck = String(runden(-eval(ausdruck)));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }
    } else if (wert === '%') {
      try {
        ausdruck = String(runden(eval(ausdruck) / 100));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }
    } else if (wert === 'rad→°') {
      try {
        ausdruck = String(runden(eval(ausdruck) * 180 / Math.PI));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }
    } else if (wert === '°→rad') {
      try {
        ausdruck = String(runden(eval(ausdruck) * Math.PI / 180));
        anzeige.textContent = ausdruck;
      } catch {
        anzeige.textContent = 'Fehler';
        ausdruck = '';
      }
    } else {
      ausdruck += wert;
      anzeige.textContent = ausdruck;
    }
  });
});