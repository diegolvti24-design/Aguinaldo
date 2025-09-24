function calculo(sueldo, meses) {
  const años = Math.floor(meses / 12);      
  const mesesExtra = meses % 12;             
  let aguinaldo = (años * 2000) + (mesesExtra * 100);
  aguinaldo = Math.min(aguinaldo, 10000);
  const total = sueldo + aguinaldo;
  return { aguinaldo, total };
}
document.getElementById('aguinaldo').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre = document.getElementById('empleado').value;
  const sueldo = parseFloat(document.getElementById('sueldo').value);
  const meses = parseInt(document.getElementById('meses').value);
  const resultado = calculo(sueldo, meses);
  document.getElementById('resultado').innerHTML = `
    <div class="alert alert-primary">
      <h4>Resultado</h4>
      <p><strong>Empleado:</strong> ${nombre}</p>
      <p><strong>Aguinaldo:</strong> $${resultado.aguinaldo.toLocaleString()}</p>
      <p><strong>Total a pagar:</strong> $${resultado.total.toLocaleString()}</p>
    </div>
  `;
});