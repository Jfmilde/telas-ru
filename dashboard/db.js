window.DB = (function () {
  'use strict';

  const usuarios = [
    { id: 1, nome: 'João M. Silva', ra: '20240881', curso: 'Sistemas para Internet', email: 'joao@alunos.utfpr.edu.br', saldo: 17, tipo: 'Aluno' },
    { id: 2, nome: 'Ana Paula R.', ra: '20241023', curso: 'Engenharia Civil', email: 'ana@alunos.utfpr.edu.br', saldo: 8, tipo: 'Aluno' },
    { id: 3, nome: 'Carlos F. D.', ra: '20240879', curso: 'Ciência da Computação', email: 'carlos@alunos.utfpr.edu.br', saldo: 24, tipo: 'Aluno' },
    { id: 4, nome: 'Marina T. C.', ra: '20240878', curso: 'Sistemas para Internet', email: 'marina@alunos.utfpr.edu.br', saldo: 5, tipo: 'Aluno' },
    { id: 5, nome: 'Pedro H. Luz', ra: '20240932', curso: 'Engenharia Civil', email: 'pedro@alunos.utfpr.edu.br', saldo: 12, tipo: 'Aluno' },
    { id: 6, nome: 'Lucas A. Ferreira', ra: '20240987', curso: 'Química', email: 'lucas@alunos.utfpr.edu.br', saldo: 3, tipo: 'Aluno' },
    { id: 7, nome: 'Juliana C. Moura', ra: '20241001', curso: 'Administração', email: 'juliana@alunos.utfpr.edu.br', saldo: 30, tipo: 'Aluno' },
    { id: 8, nome: 'Roberto S. Lima', ra: '20240892', curso: 'Matemática', email: 'roberto@alunos.utfpr.edu.br', saldo: 0, tipo: 'Aluno' },
    { id: 9, nome: 'Fernanda L. Paz', ra: '20241045', curso: 'Letras', email: 'fernanda@alunos.utfpr.edu.br', saldo: 15, tipo: 'Aluno' },
    { id: 10, nome: 'Gustavo H. Nunes', ra: '20240911', curso: 'Sistemas para Internet', email: 'gustavo@alunos.utfpr.edu.br', saldo: 7, tipo: 'Aluno' },
  ];

  const precoAluno = 3.50;
  const precoExterno = 13.00;

  const movimentoDiario = {
    '2026-05-19': { fichasUsadas: 42, receita: 195.00, fichasAlmoco: 30, fichasJanta: 12, alunos: 33, externos: 9, negados: 2 },
    '2026-05-20': { fichasUsadas: 55, receita: 250.50, fichasAlmoco: 40, fichasJanta: 15, alunos: 42, externos: 13, negados: 3 },
    '2026-05-21': { fichasUsadas: 38, receita: 164.00, fichasAlmoco: 28, fichasJanta: 10, alunos: 30, externos: 8, negados: 1 },
    '2026-05-22': { fichasUsadas: 61, receita: 286.50, fichasAlmoco: 44, fichasJanta: 17, alunos: 47, externos: 14, negados: 4 },
    '2026-05-23': { fichasUsadas: 48, receita: 208.00, fichasAlmoco: 35, fichasJanta: 13, alunos: 36, externos: 12, negados: 2 },
    '2026-05-26': { fichasUsadas: 72, receita: 335.00, fichasAlmoco: 52, fichasJanta: 20, alunos: 54, externos: 18, negados: 5 },
    '2026-05-27': { fichasUsadas: 58, receita: 250.00, fichasAlmoco: 42, fichasJanta: 16, alunos: 44, externos: 14, negados: 3 },
    '2026-05-28': { fichasUsadas: 65, receita: 292.50, fichasAlmoco: 47, fichasJanta: 18, alunos: 50, externos: 15, negados: 2 },
    '2026-05-29': { fichasUsadas: 83, receita: 384.50, fichasAlmoco: 60, fichasJanta: 23, alunos: 65, externos: 18, negados: 6 },
  };

  const cardapio = {
    '2026-05-25': {
      almoco: { principal: 'Strogonoff de Carne', veg: 'Strogonoff de Palmito', acc: 'Arroz, Feijão Carioca, Batata Palha', sal: 'Mix de Folhas • Mamão' },
      janta: { principal: 'Strogonoff de Palmito', veg: 'Strogonoff de Carne', acc: 'Arroz, Feijão Preto, Farofa', sal: 'Mix de Folhas • Mamão' }
    },
    '2026-05-26': {
      almoco: { principal: 'Peixe Empanado com Molho Tártaro', veg: 'Macarrão Integral ao Pesto', acc: 'Arroz, Feijão Carioca, Legumes no Vapor', sal: 'Mix de Rúcula • Melancia' },
      janta: { principal: 'Macarrão Integral ao Pesto', veg: 'Peixe Empanado com Molho Tártaro', acc: 'Arroz, Feijão Preto', sal: 'Mix de Rúcula • Melancia' }
    },
    '2026-05-27': {
      almoco: { principal: 'Carne de Panela com Legumes', veg: 'Risoto de Cogumelos', acc: 'Arroz, Feijão Carioca, Mandioca', sal: 'Couve • Laranja' },
      janta: { principal: 'Risoto de Cogumelos', veg: 'Carne de Panela com Legumes', acc: 'Arroz, Feijão Preto, Vinagrete', sal: 'Couve • Laranja' }
    },
    '2026-05-28': {
      almoco: { principal: 'Frango Grelhado ao Molho de Maracujá', veg: 'Lasanha de Berinjela', acc: 'Arroz Integral, Feijão Carioca, Purê de Batata', sal: 'Mix de Alface • Banana' },
      janta: { principal: 'Lasanha de Berinjela', veg: 'Frango Grelhado ao Molho de Maracujá', acc: 'Arroz, Feijão Preto', sal: 'Mix de Alface • Banana' }
    },
    '2026-05-29': {
      almoco: { principal: 'Sobrecoxa Assada ao Molho de Laranja', veg: 'Estrogonofe de Grão de Bico', acc: 'Arroz Branco / Integral, Feijão Carioca, Farofa', sal: 'Mix de Folhas Verdes • Maçã' },
      janta: { principal: 'Estrogonofe de Grão de Bico', veg: 'Sobrecoxa Assada ao Molho de Laranja', acc: 'Arroz, Feijão Preto, Macarrão', sal: 'Mix de Repolho • Laranja' }
    }
  };

  const alunosArr = usuarios.filter(u => u.tipo === 'Aluno');

  function gerarTransacoes() {
    const transacoes = [];
    const datas = Object.keys(movimentoDiario).sort();
    const hoje = new Date().toISOString().slice(0, 10);

    datas.forEach(dataStr => {
      const dia = movimentoDiario[dataStr];
      const qtdAlunos = Math.min(dia.alunos, alunosArr.length);
      const alunosHoje = [...alunosArr].sort(() => 0.5 - Math.random()).slice(0, qtdAlunos);

      let countAluno = 0;
      let countExterno = 0;
      let totalFichas = 0;

      const fichasAlmoco = dia.fichasAlmoco;
      const fichasJanta = dia.fichasJanta;

      for (let i = 0; i < fichasAlmoco + fichasJanta; i++) {
        const isAluno = i < dia.alunos;
        const isAlmoco = i < fichasAlmoco;
        const turno = isAlmoco ? 'Almoço' : 'Jantar';
        const horaBase = isAlmoco ? 11 : 17;
        const hh = horaBase + Math.floor(Math.random() * 2);
        const mm = Math.floor(Math.random() * 60);
        const horario = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');

        if (isAluno && countAluno < alunosHoje.length) {
          const user = alunosHoje[countAluno % alunosHoje.length];
          countAluno++;
          transacoes.push({
            id: transacoes.length + 1,
            ra: user.ra,
            nome: user.nome,
            tipo: 'debito',
            qtd: 1,
            valor: precoAluno,
            data: dataStr,
            horario: horario,
            turno: turno,
            descricao: 'Refeição - ' + turno
          });
        } else {
          countExterno++;
          transacoes.push({
            id: transacoes.length + 1,
            ra: 'EXT-' + String(countExterno).padStart(4, '0'),
            nome: 'Externo ' + countExterno,
            tipo: 'debito',
            qtd: 1,
            valor: precoExterno,
            data: dataStr,
            horario: horario,
            turno: turno,
            descricao: 'Refeição - ' + turno
          });
        }
        totalFichas++;
      }

      const recargas = Math.floor(dia.alunos / 5);
      for (let i = 0; i < recargas; i++) {
        const user = alunosHoje[i % alunosHoje.length];
        const qtd = 2 + Math.floor(Math.random() * 6);
        transacoes.push({
          id: transacoes.length + 1,
          ra: user.ra,
          nome: user.nome,
          tipo: 'credito',
          qtd: qtd,
          valor: qtd * precoAluno,
          data: dataStr,
          horario: String(6 + Math.floor(Math.random() * 4)).padStart(2, '0') + ':' + String(Math.floor(Math.random() * 60)).padStart(2, '0'),
          turno: '-',
          descricao: 'Recarga online'
        });
      }
    });

    return transacoes.sort((a, b) => (a.data + a.horario < b.data + b.horario ? 1 : -1));
  }

  const transacoes = gerarTransacoes();

  function gerarValidacoes() {
    const v = [];
    const datas = Object.keys(movimentoDiario).sort();

    datas.forEach(dataStr => {
      const dia = movimentoDiario[dataStr];
      const txDia = transacoes.filter(t => t.data === dataStr && t.tipo === 'debito');
      const qtdNegados = dia.negados || 0;

      txDia.forEach(t => {
        const user = usuarios.find(u => u.ra === t.ra);
        v.push({
          nome: t.nome,
          ra: t.ra,
          perfil: user ? user.tipo : 'Externo',
          ficha: '#' + t.ra + '-' + String(Math.floor(Math.random() * 9000) + 1000),
          horario: t.horario + ' – ' + dataStr.slice(5),
          modo: Math.random() > 0.4 ? 'App' : 'Presencial',
          valor: t.valor,
          acesso: 'OK'
        });
      });

      for (let i = 0; i < qtdNegados; i++) {
        const nomesNegados = ['Lucas A. Ferreira', 'Roberto S. Lima', 'Camila R. Soares', 'Thiago M. Neves'];
        const n = nomesNegados[i % nomesNegados.length];
        const user = usuarios.find(u => u.nome === n);
        v.push({
          nome: n,
          ra: user ? user.ra : '2024' + String(9000 + i),
          perfil: 'Aluno',
          ficha: '—',
          horario: String(11 + Math.floor(Math.random() * 2)).padStart(2, '0') + ':' + String(Math.floor(Math.random() * 60)).padStart(2, '0') + ' – ' + dataStr.slice(5),
          modo: 'App',
          valor: 0,
          acesso: 'Negado'
        });
      }
    });

    return v;
  }

  function getTransacoesPorRA(ra) {
    return transacoes.filter(t => t.ra === ra);
  }

  function getTransacoesHoje() {
    const hoje = new Date().toISOString().slice(0, 10);
    return transacoes.filter(t => t.data === hoje);
  }

  function getSaldo(ra) {
    const t = transacoes.filter(t => t.ra === ra);
    let saldo = 0;
    t.forEach(tx => {
      if (tx.tipo === 'credito') saldo += tx.qtd;
      else saldo -= tx.qtd;
    });
    return Math.max(0, saldo);
  }

  function getOcupacao() {
    const hora = new Date().getHours();
    const turno = hora >= 17 ? 'janta' : 'almoco';
    if (turno === 'almoco') {
      return { percentual: 45 + Math.floor(Math.random() * 30), ocupados: 63 + Math.floor(Math.random() * 40), total: 140, turno: 'Almoço' };
    }
    return { percentual: 20 + Math.floor(Math.random() * 25), ocupados: 28 + Math.floor(Math.random() * 35), total: 140, turno: 'Jantar' };
  }

  function getResumoDiario(dataStr) {
    const hoje = new Date().toISOString().slice(0, 10);
    const chave = dataStr || hoje;

    if (movimentoDiario[chave]) {
      return Object.assign({}, movimentoDiario[chave], { data: chave });
    }

    const tx = transacoes.filter(t => t.data === chave && t.tipo === 'debito');
    const fichasAlmoco = tx.filter(t => t.turno === 'Almoço').length;
    const fichasJanta = tx.filter(t => t.turno === 'Jantar').length;
    const alunos = tx.filter(t => usuarios.find(u => u.ra === t.ra)).length;
    const externos = tx.filter(t => !usuarios.find(u => u.ra === t.ra)).length;

    return {
      data: chave,
      fichasUsadas: tx.length,
      receita: tx.reduce((s, t) => s + t.valor, 0),
      fichasAlmoco: fichasAlmoco,
      fichasJanta: fichasJanta,
      alunos: alunos,
      externos: externos,
      negados: 0
    };
  }

  function getResumoSemana() {
    const datas = Object.keys(movimentoDiario).sort();
    return datas.map(d => getResumoDiario(d));
  }

  return {
    usuarios: usuarios,
    transacoes: transacoes,
    cardapio: cardapio,
    movimentoDiario: movimentoDiario,
    getTransacoesPorRA: getTransacoesPorRA,
    getTransacoesHoje: getTransacoesHoje,
    getSaldo: getSaldo,
    getOcupacao: getOcupacao,
    getResumoDiario: getResumoDiario,
    getResumoSemana: getResumoSemana,
    gerarValidacoes: gerarValidacoes,
    getCardapioDoDia: function (data) {
      return cardapio[data] || null;
    }
  };
})();
