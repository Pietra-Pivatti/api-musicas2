let musicas = [
  {
    id: 1, nome: 'Scars',
    autor: 'Neffex',
    album: 'New Beginnings',
    preco: 350.00
  },
  {
    id: 2,
    nome: 'Construção',
    autor: 'Chico Buarque',
    album: 'Chico Buarque de Hollanda',
    preco: 200.00
  },
  {
    id: 3,
    nome: 'Sorry',
    autor: 'Justin Biber',
    album: 'Purpose',
    preco: 240.00
  },
];

let proximoId = 3;

function listarTodos() {
  return musicas;
}

function buscarPorId(id) {
  return musicas.find((p) => p.id === id);
}

function criar(dados) {
  const novoMusicas = {
    id: proximoId++,
    nome: dados.nome,
    autor: dados.autor,
    album: dados.album,
    preco: parseFloat(dados.preco),
  };

  musicas.push(novoMusicas);

  return novoMusicas;
}

function atualizar(id, dados) {
  const indice = musicas.findIndex((p) => p.id === id);

  if (indice === -1) {
    return null;
  }

  musicas[indice] = {
    id,
    nome: dados.nome,
    autor: dados.autor,
    album: dados.album,
    preco: parseFloat(dados.preco),
  };

  return musicas[indice];
}

function deletar(id) {
  const indice = musicas.findIndex((p) => p.id === id);

  if (indice === -1) {
    return false;
  }

  musicas.splice(indice, 1);

  return true;
}

function buscarPorNome(nome) {
  return musicas.filter(
    (p) => p.nome.toLowerCase() === nome.toLowerCase(),
  );
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorNome,
};
