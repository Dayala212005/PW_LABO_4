function problemasDias() {
  let etq = document.getElementById("etiqueta");
  let dia = etq.value.trim().toLowerCase();
  let p = document.getElementById("p");
  var msg;
  switch (dia) {
    case "lunes":
      msg = "Los Lunes debo atender un cliente especifico";
      break;
    case "martes":
      msg = "Los Martes visito una agencia fuera de la ciudad";
      break;
    case "miercoles":
      msg = "Los miercoles dobo llevar a mi hija al ballet";
      break;
    case "jueves":
      msg = "En jueves debo priorizar entregas de desarrollo";
      break;
    case "viernes":
      msg = "En viernes debo atender problemas de manera remota";
      break;
    case "sabado":
      msg = "En Sabado debo hacer lo que mi esposa quiera";
    default:
      msg = "Valor no valido";
  }

  p.innerText = msg
}
