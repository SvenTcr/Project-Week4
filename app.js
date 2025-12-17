let spaarSaldo = 12500;
let algemeenSaldo = 1000;

function updateScherm() {
  document.getElementById("spaarSaldo").innerText = spaarSaldo;
  document.getElementById("algemeenSaldo").innerText = algemeenSaldo;
}

function Newoverschrijving() {
    let bedrag = Number(document.getElementById("bedrag").value);
  if (bedrag > 0 && spaarSaldo >= bedrag) {
    spaarSaldo -= bedrag;
    algemeenSaldo += bedrag;


updateScherm();
    alert("Overschrijving gelukt!");
     } 
     else {
    alert("Onvoldoende saldo op spaarrekening of ongeldig bedrag.");
  }
}


updateScherm();