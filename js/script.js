const concierto = new Date("2026-07-06T21:00:00"); // cambia a túa data/hora´

let dia= document.querySelector(".main__countdown--days")
let hour= document.querySelector(".main__countdown--hours")
let min= document.querySelector(".main__countdown--minutes")
let sec= document.querySelector(".main__countdown--seconds")
const button = document.querySelector(".countdown__button--notification");

function actualizarContaAtras() {
  const agora = new Date();
  const comezaConcerto = concierto - agora; // milisegundos que faltan
  if (comezaConcerto <= 0) {
    console.log("¡El concierto ha comenzado!");
    clearInterval(id);
    return;
  }
  // Dividir entre 1000, 60, 60, 24 converte milisegundos → segundos → minutos → horas → días
  const segundos = Math.floor(comezaConcerto / 1000) % 60;
  const minutos = Math.floor(comezaConcerto / 1000 / 60) % 60;
  const horas = Math.floor(comezaConcerto / 1000 / 60 / 60) % 24;
  const dias = Math.floor(comezaConcerto / 1000 / 60 / 60 / 24);
  console.log(
    `Faltan ${dias}d ${horas}h ${minutos}m ${segundos}s para o concerto`
  );
  dia.innerText = dias + " D"
  hour.innerText = horas  +" H"
  min.innerText = minutos+ " M"
  sec.innerText = segundos+" S"

  if (segundos ==0&& minutos==0&& horas==0&& dias==0){
    button.ariaDisabled = false;
    button.innerText = "El concierteto ha comenzado";
  }
}
actualizarContaAtras(); // unha vez ao inicio
const id = setInterval(actualizarContaAtras, 1000); // logo cada segundo
