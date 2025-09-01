document.getElementById("calcular").onclick = function() {
    horas = Number(document.getElementById("horas").value);
    pago = Number(document.getElementById("pago").value);
    let resultado = horas * pago;
    document.getElementById("resultado").innerText = resultado+"$";
}