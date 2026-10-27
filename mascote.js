// Mascote do site. Tudo o que muda de um site para outro fica em CONFIG.
(() => {
  const CONFIG = {
    nome: 'Bigodinho',
    casa: 'Navalha Santa',
    chave: 'navalhasanta-mascote',
    // Por quantas horas o mascote lembra as seções que já comentou e fica quieto nelas.
    // Com 0, ele comenta cada seção a cada visita (toda vez que a página abre).
    lembrarPorHoras: 0,
    // Com true, ele volta a comentar uma seção quando o visitante retorna a ela depois de ver outra.
    repetirAoVoltar: true,
    tempoDoBalao: 5200,
    cores: {
      corpo: 'var(--vinho-forte)',
      claro: 'var(--tinta)',
      escuro: 'var(--placa-tinta)',
      bochecha: 'oklch(0.76 0.13 10)',
      balaoFundo: 'var(--placa)',
      balaoTexto: 'var(--placa-tinta)',
    },
    boasVindas: 'E aí, beleza? Bem-vindo à Navalha Santa! Bora dar um tapa no visual? ✂️',
    secoes: [
      { seletor: '#servicos', fala: 'Corte, barba, platinado... aqui tem de tudo!' },
      { seletor: '#cortes', fala: 'Olha esses degradês! Tudo feito aqui ✂️' },
      { seletor: '#avaliacoes', fala: 'Nota 5,0, hein? Olha o que a galera fala 😎' },
      { seletor: '#loja', fala: 'A gente fica aqui, ó! Passa lá 📍' },
      { seletor: '#duvidas', fala: 'Ficou com dúvida? Tá tudo aqui 👇' },
      { seletor: '.fecho', fala: 'Bora marcar seu horário? Escolhe seu barbeiro!' },
    ],
    frases: [
      'Tamo junto! Qualquer coisa, é só chamar.',
      'Cabelo, barba e uma boa conversa. Chega mais!',
      'Tô de olho no seu visual, hein 👀',
      'Aqui todo mundo é bem recebido.',
      'Já escolheu seu barbeiro? Toca numa placa!',
      'Bigode alinhado, dia resolvido 😄',
    ],
    reacoes: ['rindo', 'tesoura', 'bigode'],
    whatsapp: {
      numero: '5531999417638',
      // {artigo} e {nome} são trocados pelos dados do barbeiro escolhido.
      mensagem: 'Oi! Quero marcar um horário com {artigo} {nome}.',
      seletor: 'a[href*="wa.me"], a[href*="api.whatsapp.com"]',
    },
    barbeiros: {
      // Onde estão os cards no site e onde fica o nome dentro de cada um.
      seletorCard: '.placa',
      seletorNome: '.placa-nome',
      // "frase" é opcional: uma fala só daquele barbeiro, por exemplo "O Osmar é fera no degradê!".
      lista: [
        { nome: 'Osmar', artigo: 'o', frase: '' },
        { nome: 'Wallacy', artigo: 'o', frase: '' },
        { nome: 'Higor', artigo: 'o', frase: '' },
        { nome: 'Rodrigo', artigo: 'o', frase: '' },
        { nome: 'Joel', artigo: 'o', frase: '' },
        { nome: 'Édson', artigo: 'o', frase: '' },
      ],
      variacoes: [
        'Vai cortar com {artigo} {nome}? Boa escolha! 👌',
        'Bora de {nome} hoje?',
        'Ótima pedida: {artigo} {nome}!',
      ],
      comemoracao: 'Fechou! Te vejo na cadeira 💈',
    },
  };

  const SVG = 'http://www.w3.org/2000/svg';

  function svg(tag, atributos, filhos = []) {
    const el = document.createElementNS(SVG, tag);
    Object.entries(atributos).forEach(([nome, valor]) => el.setAttribute(nome, valor));
    filhos.forEach((filho) => el.appendChild(filho));
    return el;
  }

  function desenhar() {
    const olho = (cx) => svg('g', { class: 'm-olho' }, [
      svg('circle', { class: 'm-olho-fundo', cx, cy: 40, r: 7.5 }),
      svg('g', { class: 'm-pupila' }, [
        svg('circle', { class: 'm-pupila-cor', cx, cy: 40.5, r: 4.2 }),
        svg('circle', { class: 'm-brilho', cx: cx + 1.5, cy: 38.6, r: 1.5 }),
      ]),
    ]);
    const dentes = [29, 37.4, 45.8, 54.2, 62.6, 71].map((x) => `M${x} 70 V104`).join(' ');

    return svg('svg', { viewBox: '0 0 100 120', 'aria-hidden': 'true', focusable: 'false' }, [
      svg('g', { class: 'm-figura' }, [
        svg('path', { class: 'm-dente-borda', d: dentes }),
        svg('path', { class: 'm-dente', d: dentes }),
        svg('g', { class: 'm-braco m-braco-esq' }, [
          svg('path', { class: 'm-braco-linha', d: 'M24 54 Q14 58 11 66' }),
          svg('circle', { class: 'm-mao', cx: 11, cy: 67, r: 4.5 }),
        ]),
        svg('g', { class: 'm-braco m-braco-dir' }, [
          svg('path', { class: 'm-braco-linha', d: 'M76 54 Q86 54 89 46' }),
          svg('g', { class: 'm-tesoura' }, [
            svg('path', { class: 'm-lamina', d: 'M84 26 L93 44 M96 26 L87 44' }),
            svg('circle', { class: 'm-argola', cx: 86, cy: 48, r: 3.4 }),
            svg('circle', { class: 'm-argola', cx: 94, cy: 48, r: 3.4 }),
          ]),
        ]),
        svg('rect', { class: 'm-corpo', x: 22, y: 12, width: 56, height: 64, rx: 17 }),
        svg('ellipse', { class: 'm-bochecha', cx: 33, cy: 52, rx: 5.5, ry: 3.4 }),
        svg('ellipse', { class: 'm-bochecha', cx: 67, cy: 52, rx: 5.5, ry: 3.4 }),
        olho(39),
        olho(61),
        svg('path', { class: 'm-boca', d: 'M45 63 Q50 68 55 63' }),
        svg('g', { class: 'm-bigode' }, [
          svg('path', { class: 'm-bigode-fio', d: 'M50 56 C44 51 35 53 33 59 C32 63 37 64 38 60' }),
          svg('path', { class: 'm-bigode-fio', d: 'M50 56 C56 51 65 53 67 59 C68 63 63 64 62 60' }),
        ]),
      ]),
    ]);
  }

  function ler() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CONFIG.chave)) || {};
      const validade = CONFIG.lembrarPorHoras * 3600 * 1000;
      const vencido = !validade || !salvo.em || Date.now() - salvo.em > validade;
      return {
        minimizado: Boolean(salvo.minimizado),
        comentadas: vencido || !Array.isArray(salvo.comentadas) ? [] : salvo.comentadas,
        em: vencido ? Date.now() : salvo.em,
      };
    } catch (erro) {
      return { minimizado: false, comentadas: [], em: Date.now() };
    }
  }

  function gravar(estado) {
    try {
      const salvar = CONFIG.lembrarPorHoras ? estado : { minimizado: estado.minimizado };
      localStorage.setItem(CONFIG.chave, JSON.stringify(salvar));
    } catch (erro) {
      // Sem armazenamento (aba anônima, por exemplo), o mascote só não lembra a escolha.
    }
  }

  const preencher = (texto, barbeiro) => texto
    .replace('{artigo}', barbeiro.artigo || 'o')
    .replace('{nome}', barbeiro.nome);

  function iniciar() {
    if (document.querySelector('.mascote')) return;
    const estado = ler();

    const raiz = document.createElement('div');
    raiz.className = 'mascote';
    Object.entries({
      '--m-corpo': CONFIG.cores.corpo,
      '--m-claro': CONFIG.cores.claro,
      '--m-escuro': CONFIG.cores.escuro,
      '--m-bochecha': CONFIG.cores.bochecha,
      '--m-balao-fundo': CONFIG.cores.balaoFundo,
      '--m-balao-texto': CONFIG.cores.balaoTexto,
    }).forEach(([nome, valor]) => raiz.style.setProperty(nome, valor));

    const balao = document.createElement('p');
    balao.className = 'mascote-balao';
    balao.setAttribute('role', 'status');
    balao.setAttribute('aria-live', 'polite');

    const corpo = document.createElement('button');
    corpo.type = 'button';
    corpo.className = 'mascote-corpo';
    corpo.appendChild(desenhar());

    const fechar = document.createElement('button');
    fechar.type = 'button';
    fechar.className = 'mascote-fechar';
    fechar.setAttribute('aria-label', `Minimizar o ${CONFIG.nome}`);
    fechar.appendChild(svg('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' }, [
      svg('path', { d: 'M4 8h8' }),
    ]));

    raiz.append(balao, corpo, fechar);
    document.body.appendChild(raiz);

    let relogioBalao;
    let relogioReacao;
    let ultimaFrase = -1;
    let ultimaSecao = '';
    const todasReacoes = CONFIG.reacoes.concat(['acenando', 'comemorando']);

    function falar(texto) {
      if (estado.minimizado) return;
      clearTimeout(relogioBalao);
      balao.textContent = texto;
      raiz.classList.add('falando');
      relogioBalao = setTimeout(() => raiz.classList.remove('falando'), CONFIG.tempoDoBalao);
    }

    function reagir(reacao, duracao = 1400) {
      clearTimeout(relogioReacao);
      todasReacoes.forEach((nome) => raiz.classList.remove(nome));
      // Força o navegador a notar a troca, para a mesma reação poder tocar duas vezes seguidas.
      void raiz.offsetWidth;
      raiz.classList.add(reacao);
      relogioReacao = setTimeout(() => raiz.classList.remove(reacao), duracao);
    }

    function aplicarMinimizado() {
      raiz.classList.toggle('minimizado', estado.minimizado);
      corpo.setAttribute('aria-label', estado.minimizado
        ? `Mostrar o ${CONFIG.nome}, mascote da ${CONFIG.casa}`
        : `${CONFIG.nome}, mascote da ${CONFIG.casa}. Clique para ele falar com você`);
      if (estado.minimizado) raiz.classList.remove('falando');
    }

    corpo.addEventListener('click', () => {
      if (estado.minimizado) {
        estado.minimizado = false;
        gravar(estado);
        aplicarMinimizado();
        reagir('acenando', 1800);
        falar('Voltei! ✂️');
        return;
      }
      let sorteio = Math.floor(Math.random() * CONFIG.frases.length);
      if (sorteio === ultimaFrase) sorteio = (sorteio + 1) % CONFIG.frases.length;
      ultimaFrase = sorteio;
      reagir(CONFIG.reacoes[Math.floor(Math.random() * CONFIG.reacoes.length)]);
      falar(CONFIG.frases[sorteio]);
    });

    fechar.addEventListener('click', () => {
      estado.minimizado = true;
      gravar(estado);
      aplicarMinimizado();
      corpo.focus();
    });

    // Comentário de cada seção quando ela cruza o meio da tela.
    if ('IntersectionObserver' in window) {
      const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const secao = CONFIG.secoes.find((item) => entrada.target.matches(item.seletor));
          if (!secao || secao.seletor === ultimaSecao) return;
          const jaComentada = estado.comentadas.includes(secao.seletor);
          if (jaComentada && !CONFIG.repetirAoVoltar) return;
          ultimaSecao = secao.seletor;
          if (!jaComentada) {
            estado.comentadas.push(secao.seletor);
            gravar(estado);
          }
          falar(secao.fala);
        });
      }, { rootMargin: '-45% 0px -45% 0px' });

      CONFIG.secoes.forEach((secao) => {
        const alvo = document.querySelector(secao.seletor);
        if (alvo && (CONFIG.repetirAoVoltar || !estado.comentadas.includes(secao.seletor))) observador.observe(alvo);
      });
    }

    function olharPara(alvo) {
      const origem = corpo.getBoundingClientRect();
      const destino = alvo.getBoundingClientRect();
      const dx = destino.left + destino.width / 2 - (origem.left + origem.width / 2);
      const dy = destino.top + destino.height / 2 - (origem.top + origem.height / 2);
      const distancia = Math.hypot(dx, dy) || 1;
      raiz.style.setProperty('--m-olhar-x', `${((dx / distancia) * 2.6).toFixed(2)}px`);
      raiz.style.setProperty('--m-olhar-y', `${((dy / distancia) * 2.2).toFixed(2)}px`);
    }

    function pararDeOlhar() {
      raiz.style.setProperty('--m-olhar-x', '0px');
      raiz.style.setProperty('--m-olhar-y', '0px');
      raiz.classList.remove('empolgado');
    }

    // Barbeiros: olha e comenta quando o visitante chega num card; comemora quando ele escolhe.
    const cards = Array.from(document.querySelectorAll(CONFIG.barbeiros.seletorCard));
    const ultimaVariacao = {};

    cards.forEach((card) => {
      const rotulo = card.querySelector(CONFIG.barbeiros.seletorNome);
      const nomeNoCard = (rotulo ? rotulo.textContent : '').trim().toLowerCase();
      const barbeiro = CONFIG.barbeiros.lista.find((item) => item.nome.toLowerCase() === nomeNoCard);
      if (!barbeiro) return;

      if (card.tagName === 'A') {
        const texto = encodeURIComponent(preencher(CONFIG.whatsapp.mensagem, barbeiro));
        card.href = `https://wa.me/${CONFIG.whatsapp.numero}?text=${texto}`;
      }

      const comentar = () => {
        const opcoes = CONFIG.barbeiros.variacoes.slice();
        if (barbeiro.frase) opcoes.push(barbeiro.frase);
        let sorteio = Math.floor(Math.random() * opcoes.length);
        if (sorteio === ultimaVariacao[barbeiro.nome]) sorteio = (sorteio + 1) % opcoes.length;
        ultimaVariacao[barbeiro.nome] = sorteio;
        olharPara(card);
        falar(preencher(opcoes[sorteio], barbeiro));
      };

      // No toque não existe "passar o mouse": ali a reação é a comemoração do clique.
      card.addEventListener('pointerenter', (evento) => {
        if (evento.pointerType !== 'touch') comentar();
      });
      card.addEventListener('focus', comentar);
      card.addEventListener('pointerleave', pararDeOlhar);
      card.addEventListener('blur', pararDeOlhar);
      card.addEventListener('click', () => {
        olharPara(card);
        reagir('comemorando', 1600);
        falar(CONFIG.barbeiros.comemoracao);
      });
    });

    // Nos outros botões de WhatsApp ele só olha e se anima.
    document.querySelectorAll(CONFIG.whatsapp.seletor).forEach((link) => {
      if (cards.includes(link)) return;
      const animar = () => {
        olharPara(link);
        raiz.classList.add('empolgado');
      };
      link.addEventListener('pointerenter', animar);
      link.addEventListener('focus', animar);
      link.addEventListener('pointerleave', pararDeOlhar);
      link.addEventListener('blur', pararDeOlhar);
    });

    aplicarMinimizado();
    if (!estado.minimizado) {
      reagir('acenando', 2400);
      falar(CONFIG.boasVindas);
    }
  }

  // Entra depois do conteúdo principal, sem disputar o carregamento da página.
  const agendar = () => setTimeout(iniciar, 500);
  if (document.readyState === 'complete') agendar();
  else window.addEventListener('load', agendar);
})();
