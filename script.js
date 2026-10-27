// Horário de funcionamento, em minutos desde a meia-noite. 0 = domingo.
const HORARIOS = {
  0: [],
  1: [[480, 1140]],
  2: [[480, 1140]],
  3: [[480, 1140]],
  4: [[480, 1140]],
  5: [[480, 1140]],
  6: [[480, 780]],
};

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function agoraEmVicosa() {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const valor = (tipo) => partes.find((p) => p.type === tipo).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(valor('weekday'));
  return { dia, minutos: Number(valor('hour')) * 60 + Number(valor('minute')) };
}

function hora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`;
}

function estadoAtual() {
  const { dia, minutos } = agoraEmVicosa();
  const turno = HORARIOS[dia].find(([abre, fecha]) => minutos >= abre && minutos < fecha);
  if (turno) return { dia, aberta: true, texto: `Aberta agora, fecha às ${hora(turno[1])}` };

  const proximoHoje = HORARIOS[dia].find(([abre]) => abre > minutos);
  if (proximoHoje) return { dia, aberta: false, texto: `Fechada agora, abre hoje às ${hora(proximoHoje[0])}` };

  for (let i = 1; i <= 7; i++) {
    const outro = (dia + i) % 7;
    if (HORARIOS[outro].length) {
      const quando = i === 1 ? 'amanhã' : DIAS[outro];
      return { dia, aberta: false, texto: `Fechada agora, abre ${quando} às ${hora(HORARIOS[outro][0][0])}` };
    }
  }
  return { dia, aberta: false, texto: 'Fechada agora' };
}

function atualizarEstado() {
  const estado = estadoAtual();
  document.querySelectorAll('[data-estado]').forEach((el) => {
    el.classList.toggle('aberta', estado.aberta);
    el.classList.toggle('fechada', !estado.aberta);
    el.querySelector('[data-estado-texto]').textContent = estado.texto;
  });
  document.querySelectorAll('[data-dias]').forEach((linha) => {
    const hoje = linha.dataset.dias.split(' ').includes(String(estado.dia));
    linha.classList.toggle('hoje', hoje);
  });
}

try {
  atualizarEstado();
  setInterval(atualizarEstado, 60000);
} catch (erro) {
  // Sem Intl com fuso horário, a página mantém o texto fixo dos horários.
}

// As fotos se revelam quando entram na tela.
const fotos = document.querySelectorAll('[data-revelar]');
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    });
  }, { rootMargin: '0px' });
  fotos.forEach((foto) => observador.observe(foto));
} else {
  fotos.forEach((foto) => foto.classList.add('visivel'));
}

// O mapa do Google só é carregado quando a pessoa pede, para o navegador
// não se conectar ao Google sem ela saber.
const mapa = document.querySelector('[data-mapa]');
const botaoMapa = document.querySelector('[data-mapa-botao]');
if (mapa && botaoMapa) {
  botaoMapa.addEventListener('click', () => {
    const quadro = document.createElement('iframe');
    quadro.title = 'Mapa: Barbearia Navalha Santa, R. Dr. Milton Bandeira, 353, Viçosa';
    quadro.src = 'https://www.google.com/maps?q=-20.7532712,-42.8775013&z=17&hl=pt-BR&output=embed';
    quadro.referrerPolicy = 'no-referrer';
    mapa.classList.add('carregado');
    mapa.replaceChildren(quadro);
    quadro.focus();
  });
}

// No celular as avaliações rolam para o lado; só nesse caso a lista
// recebe foco do teclado, para poder ser rolada com as setas.
const trilho = document.querySelector('[data-trilho]');
if (trilho) {
  const ajustarTrilho = () => {
    if (trilho.scrollWidth > trilho.clientWidth) trilho.tabIndex = 0;
    else trilho.removeAttribute('tabindex');
  };
  ajustarTrilho();
  window.addEventListener('resize', ajustarTrilho);
}
