'use strict';
/* Painel Gerencial de Processos v1.7 — dados somente neste aparelho (localStorage).
   Login/nuvem compartilhada ficam para a próxima versão. */
const CHAVE = 'painelGerencialV1';
const CHAVE_NOME = 'painelGerencialNome';
const TIPOS_DOC = ['nota', 'contrato', 'ofício', 'planilha', 'termo', 'outro'];

let estado = carregar();
const invExistente = estado.processos.find(p => p.titulo.trim().toLowerCase() === 'inventário');
const invCopia = estado.processos.find(p => p.id === 'inventario-materiais');
if (invExistente && invCopia && invExistente !== invCopia) {
  invExistente.documentos = (invExistente.documentos || []).concat(invCopia.documentos || []);
  invExistente.andamentos = (invExistente.andamentos || []).concat(invCopia.andamentos || []);
  if (!invExistente.observacao) invExistente.observacao = invCopia.observacao;
  estado.processos = estado.processos.filter(p => p !== invCopia);
  const docRel = invExistente.documentos.find(d => d.id === 'inv-doc-2' && !d.arquivo);
  if (docRel) { docRel.arquivoNome = 'relacao-ja-descarregados.txt'; docRel.arquivo = 'data:text/plain;base64,UkVMQcOHw4NPIERFIE1BVEVSSUFJUyBKw4EgREVTQ0FSUkVHQURPUwpQYXJhIGluZm9ybWFyIGEgdW5pZGFkZSByZXNwb25zw6F2ZWwKRGF0YTogMzAvMTIvMjAyNgoKSW5mb3JtbyBxdWUgb3MgbWF0ZXJpYWlzIGFiYWl4byBjb25zdGFtIG5hIHJlbGHDp8OjbyBkbyBpbnZlbnTDoXJpbyAoNjQ5IGl0ZW5zKSBlIGrDoSBmb3JhbSBkZXNjYXJyZWdhZG9zLCB0ZW5kbyBzYcOtZG8gZGEgbWluaGEgY2FyZ2E6CgoxLiAyMTYwNTQ3OTktQyDigJQgQVJNw4FSSU8gREUgQ09aSU5IQSDigJQgUiQgNjkwLDAwCjIuIDIwNzAwOTk1OS1IIOKAlCBBUk3DgVJJTyBERSBNQURFSVJBIOKAlCBSJCAzMDAsMDAKMy4gMjA5MDc3ODc0LU0g4oCUIEFSTcOBUklPIERFIE1BREVJUkEg4oCUIFIkIDI4MSwwMAo0LiAyMDcwMDAxODgtSiDigJQgQ0FNQSBCRUxJQ0hFIOKAlCBSJCAzOTUsMDAKNS4gMjA3MDA0NDc0LUQg4oCUIEVTQ1JJVkFOSU5IQSDigJQgUiQgMTk1LDEyCjYuIDIwNzAwNDQ3Ny1DIOKAlCBFU0NSSVZBTklOSEEg4oCUIFIkIDE5NSwxMgo3LiAyMDkwMDE4MjItSyDigJQgRVNDUklWQU5JTkhBIOKAlCBSJCAxNzQsMDAKOC4gNDAyMzA2MDgtTiDigJQgRVNDUklWQU5JTkhBIOKAlCBSJCAzMTUsMDAKOS4gMjA2MDY4NDY0LUEg4oCUIEdVQVJEQS1ST1VQQSBERSBBw4dPIOKAlCBSJCA0NDQsOTUKMTAuIDIwNjA2ODQ3MS1LIOKAlCBHVUFSREEtUk9VUEEgREUgQcOHTyDigJQgUiQgNDQ0LDk1CjExLiAyMDYwNjg0ODMtSCDigJQgR1VBUkRBLVJPVVBBIERFIEHDh08g4oCUIFIkIDQ0NCw5NQoxMi4gMjA3MDA3MTAyLVAg4oCUIE1FU0EgREUgQ0FOVE8g4oCUIFIkIDI1LDAwCjEzLiAyMDcwMTY0OTQtRSDigJQgUkFDSyBERSBTV0lUQ0gvU0VSVklET1Ig4oCUIFIkIDE1MCwwMAoxNC4gMjE5MDA5NTQzLUsg4oCUIFNVUE9SVEUgUEFSQSBUTUQgU0FNU1VORyDigJQgUiQgOTk5LDUyCjE1LiAyMTkwMDk1NDQtRCDigJQgU1VQT1JURSBQQVJBIFRNRCBTQU1TVU5HIOKAlCBSJCA5OTksNTIKMTYuIDIxOTAwOTU0NS1QIOKAlCBTVVBPUlRFIFBBUkEgVE1EIFNBTVNVTkcg4oCUIFIkIDk5OSw1MgoxNy4gMjE5MDA5NTQ2LUog4oCUIFNVUE9SVEUgUEFSQSBUTUQgU0FNU1VORyDigJQgUiQgOTk5LDUyCjE4LiAyMTkwMDk1NDctQyDigJQgU1VQT1JURSBQQVJBIFRNRCBTQU1TVU5HIOKAlCBSJCA5OTksNTIKClRvdGFsOiAxOCBpdGVucyDigJQgUiQgOS4wNTIsNjkKCldhbmRyw6kgVmVyZGVsaG8gZG9zIFNhbnRvcwo='; }
  localStorage.setItem(CHAVE, JSON.stringify(estado));
} else if (!invExistente && !invCopia) {
  estado.processos.unshift({
    id: 'inventario-materiais', titulo: 'Inventário de materiais', numero: '', responsavel: 'Wandre',
    dataInicio: '2026-12-17', status: 'em andamento', dataEncerramento: '',
    observacao: 'Cópia do estado em 30/12/2026: 649 materiais na relação; 376 ainda sem local definido; 50 itens na aba Descarga; 18 já descarregados que constam nos 649 (R$ 9.052,69) para informar a unidade responsável.',
    documentos: [
      { id: 'inv-doc-1', nome: 'Planilha do inventário corrigido e conferência', tipo: 'planilha', observacao: 'Abas: Inventário corrigido, Conferência por tipo/local, Itens sem patrimônio, Descarga e Já descarregado.' },
      { id: 'inv-doc-2', nome: 'Relação dos 18 já descarregados', tipo: 'outro', observacao: 'Total R$ 9.052,69, para informar a unidade responsável.', arquivoNome: 'relacao-ja-descarregados.txt', arquivo: 'data:text/plain;base64,UkVMQcOHw4NPIERFIE1BVEVSSUFJUyBKw4EgREVTQ0FSUkVHQURPUwpQYXJhIGluZm9ybWFyIGEgdW5pZGFkZSByZXNwb25zw6F2ZWwKRGF0YTogMzAvMTIvMjAyNgoKSW5mb3JtbyBxdWUgb3MgbWF0ZXJpYWlzIGFiYWl4byBjb25zdGFtIG5hIHJlbGHDp8OjbyBkbyBpbnZlbnTDoXJpbyAoNjQ5IGl0ZW5zKSBlIGrDoSBmb3JhbSBkZXNjYXJyZWdhZG9zLCB0ZW5kbyBzYcOtZG8gZGEgbWluaGEgY2FyZ2E6CgoxLiAyMTYwNTQ3OTktQyDigJQgQVJNw4FSSU8gREUgQ09aSU5IQSDigJQgUiQgNjkwLDAwCjIuIDIwNzAwOTk1OS1IIOKAlCBBUk3DgVJJTyBERSBNQURFSVJBIOKAlCBSJCAzMDAsMDAKMy4gMjA5MDc3ODc0LU0g4oCUIEFSTcOBUklPIERFIE1BREVJUkEg4oCUIFIkIDI4MSwwMAo0LiAyMDcwMDAxODgtSiDigJQgQ0FNQSBCRUxJQ0hFIOKAlCBSJCAzOTUsMDAKNS4gMjA3MDA0NDc0LUQg4oCUIEVTQ1JJVkFOSU5IQSDigJQgUiQgMTk1LDEyCjYuIDIwNzAwNDQ3Ny1DIOKAlCBFU0NSSVZBTklOSEEg4oCUIFIkIDE5NSwxMgo3LiAyMDkwMDE4MjItSyDigJQgRVNDUklWQU5JTkhBIOKAlCBSJCAxNzQsMDAKOC4gNDAyMzA2MDgtTiDigJQgRVNDUklWQU5JTkhBIOKAlCBSJCAzMTUsMDAKOS4gMjA2MDY4NDY0LUEg4oCUIEdVQVJEQS1ST1VQQSBERSBBw4dPIOKAlCBSJCA0NDQsOTUKMTAuIDIwNjA2ODQ3MS1LIOKAlCBHVUFSREEtUk9VUEEgREUgQcOHTyDigJQgUiQgNDQ0LDk1CjExLiAyMDYwNjg0ODMtSCDigJQgR1VBUkRBLVJPVVBBIERFIEHDh08g4oCUIFIkIDQ0NCw5NQoxMi4gMjA3MDA3MTAyLVAg4oCUIE1FU0EgREUgQ0FOVE8g4oCUIFIkIDI1LDAwCjEzLiAyMDcwMTY0OTQtRSDigJQgUkFDSyBERSBTV0lUQ0gvU0VSVklET1Ig4oCUIFIkIDE1MCwwMAoxNC4gMjE5MDA5NTQzLUsg4oCUIFNVUE9SVEUgUEFSQSBUTUQgU0FNU1VORyDigJQgUiQgOTk5LDUyCjE1LiAyMTkwMDk1NDQtRCDigJQgU1VQT1JURSBQQVJBIFRNRCBTQU1TVU5HIOKAlCBSJCA5OTksNTIKMTYuIDIxOTAwOTU0NS1QIOKAlCBTVVBPUlRFIFBBUkEgVE1EIFNBTVNVTkcg4oCUIFIkIDk5OSw1MgoxNy4gMjE5MDA5NTQ2LUog4oCUIFNVUE9SVEUgUEFSQSBUTUQgU0FNU1VORyDigJQgUiQgOTk5LDUyCjE4LiAyMTkwMDk1NDctQyDigJQgU1VQT1JURSBQQVJBIFRNRCBTQU1TVU5HIOKAlCBSJCA5OTksNTIKClRvdGFsOiAxOCBpdGVucyDigJQgUiQgOS4wNTIsNjkKCldhbmRyw6kgVmVyZGVsaG8gZG9zIFNhbnRvcwo=' }
    ],
    andamentos: [{ id: 'inv-and-1', texto: 'Inventário em andamento sala por sala; descarga e já descarregado separados.', quem: 'Wandre', quando: '2026-12-30T12:00:00' }],
    assinadoPor: '', assinadoEm: ''
  });
  localStorage.setItem(CHAVE, JSON.stringify(estado));
}

// Garante o arquivo da relação dentro do documento já existente
estado.processos.forEach(p => (p.documentos||[]).forEach(d => {
  if (d.id === 'inv-doc-2' && !d.arquivo) { d.arquivoNome='relacao-ja-descarregados.txt'; d.arquivo='data:text/plain;base64,UkVMQcOHw4NPIERFIE1BVEVSSUFJUyBKw4EgREVTQ0FSUkVHQURPUwpQYXJhIGluZm9ybWFyIGEgdW5pZGFkZSByZXNwb25zw6F2ZWwKRGF0YTogMzAvMTIvMjAyNgoKSW5mb3JtbyBxdWUgb3MgbWF0ZXJpYWlzIGFiYWl4byBjb25zdGFtIG5hIHJlbGHDp8OjbyBkbyBpbnZlbnTDoXJpbyAoNjQ5IGl0ZW5zKSBlIGrDoSBmb3JhbSBkZXNjYXJyZWdhZG9zLCB0ZW5kbyBzYcOtZG8gZGEgbWluaGEgY2FyZ2E6CgoxLiAyMTYwNTQ3OTktQyDigJQgQVJNw4FSSU8gREUgQ09aSU5IQSDigJQgUiQgNjkwLDAwCjIuIDIwNzAwOTk1OS1IIOKAlCBBUk3DgVJJTyBERSBNQURFSVJBIOKAlCBSJCAzMDAsMDAKMy4gMjA5MDc3ODc0LU0g4oCUIEFSTcOBUklPIERFIE1BREVJUkEg4oCUIFIkIDI4MSwwMAo0LiAyMDcwMDAxODgtSiDigJQgQ0FNQSBCRUxJQ0hFIOKAlCBSJCAzOTUsMDAKNS4gMjA3MDA0NDc0LUQg4oCUIEVTQ1JJVkFOSU5IQSDigJQgUiQgMTk1LDEyCjYuIDIwNzAwNDQ3Ny1DIOKAlCBFU0NSSVZBTklOSEEg4oCUIFIkIDE5NSwxMgo3LiAyMDkwMDE4MjItSyDigJQgRVNDUklWQU5JTkhBIOKAlCBSJCAxNzQsMDAKOC4gNDAyMzA2MDgtTiDigJQgRVNDUklWQU5JTkhBIOKAlCBSJCAzMTUsMDAKOS4gMjA2MDY4NDY0LUEg4oCUIEdVQVJEQS1ST1VQQSBERSBBw4dPIOKAlCBSJCA0NDQsOTUKMTAuIDIwNjA2ODQ3MS1LIOKAlCBHVUFSREEtUk9VUEEgREUgQcOHTyDigJQgUiQgNDQ0LDk1CjExLiAyMDYwNjg0ODMtSCDigJQgR1VBUkRBLVJPVVBBIERFIEHDh08g4oCUIFIkIDQ0NCw5NQoxMi4gMjA3MDA3MTAyLVAg4oCUIE1FU0EgREUgQ0FOVE8g4oCUIFIkIDI1LDAwCjEzLiAyMDcwMTY0OTQtRSDigJQgUkFDSyBERSBTV0lUQ0gvU0VSVklET1Ig4oCUIFIkIDE1MCwwMAoxNC4gMjE5MDA5NTQzLUsg4oCUIFNVUE9SVEUgUEFSQSBUTUQgU0FNU1VORyDigJQgUiQgOTk5LDUyCjE1LiAyMTkwMDk1NDQtRCDigJQgU1VQT1JURSBQQVJBIFRNRCBTQU1TVU5HIOKAlCBSJCA5OTksNTIKMTYuIDIxOTAwOTU0NS1QIOKAlCBTVVBPUlRFIFBBUkEgVE1EIFNBTVNVTkcg4oCUIFIkIDk5OSw1MgoxNy4gMjE5MDA5NTQ2LUog4oCUIFNVUE9SVEUgUEFSQSBUTUQgU0FNU1VORyDigJQgUiQgOTk5LDUyCjE4LiAyMTkwMDk1NDctQyDigJQgU1VQT1JURSBQQVJBIFRNRCBTQU1TVU5HIOKAlCBSJCA5OTksNTIKClRvdGFsOiAxOCBpdGVucyDigJQgUiQgOS4wNTIsNjkKCldhbmRyw6kgVmVyZGVsaG8gZG9zIFNhbnRvcwo='; localStorage.setItem(CHAVE, JSON.stringify(estado)); }
}));

let filtro = 'todos';
let abertoId = null;

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) {
      const dados = JSON.parse(bruto);
      if (dados && Array.isArray(dados.processos) && Array.isArray(dados.log)) return dados;
    }
  } catch (e) { /* dados ilegíveis: começa vazio sem apagar o original */ }
  return { processos: [], log: [] };
}

function salvar(acao) {
  estado.log.unshift({ acao, quem: nomeAtual(), quando: new Date().toISOString() });
  estado.log = estado.log.slice(0, 10);
  localStorage.setItem(CHAVE, JSON.stringify(estado));
  render();
}

function nomeAtual() {
  return (document.getElementById('seuNome').value || '').trim() || 'Sem nome informado';
}

function esc(texto) {
  return String(texto == null ? '' : texto)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function dataBR(iso) {
  if (!iso) return '—';
  const partes = String(iso).slice(0, 10).split('-');
  return partes.length === 3 ? partes[2] + '/' + partes[1] + '/' + partes[0] : iso;
}

function dataHoraBR(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('pt-BR') + ' às ' +
    d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function novoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function achar(id) {
  return estado.processos.find(p => p.id === id) || null;
}

function textoBusca(p) {
  const docs = (p.documentos || []).map(d => d.nome + ' ' + d.tipo + ' ' + (d.obs || '')).join(' ');
  const andamentos = (p.andamentos || []).map(a => a.texto).join(' ');
  return [p.titulo, p.numero, p.responsavel, p.obs, docs, andamentos,
    p.assinadoPor, p.status === 'encerrado' ? 'encerrado' : 'em andamento']
    .join(' ').toLowerCase();
}

function render() {
  renderLista();
  renderDetalhe();
  renderLog();
}

function renderLista() {
  const termo = document.getElementById('busca').value.trim().toLowerCase();
  const lista = estado.processos.filter(p =>
    (filtro === 'todos' || p.status === filtro) &&
    (!termo || textoBusca(p).includes(termo)));
  const el = document.getElementById('lista');
  if (!lista.length) {
    el.innerHTML = '<p class="vazio">Nenhum processo encontrado. Cadastre o primeiro no formulário abaixo.</p>';
    return;
  }
  el.innerHTML = lista.map(p => `
    <article class="processo">
      <h3>${esc(p.titulo)}</h3>
      <div class="meta">
        ${p.numero ? 'Nº ' + esc(p.numero) + ' · ' : ''}
        Início: ${dataBR(p.inicio)}${p.status === 'encerrado' ? ' · Encerrado: ' + dataBR(p.fim) : ''}
        ${p.responsavel ? ' · Responsável: ' + esc(p.responsavel) : ''}
      </div>
      <p>
        <span class="selo ${p.status}">${p.status === 'encerrado' ? 'Encerrado' : 'Em andamento'}</span>
        ${p.assinadoPor ? '<span class="selo assinado">✓ Assinado por ' + esc(p.assinadoPor) + ' em ' + dataBR(p.assinadoEm) + '</span>' : ''}
        <span class="meta">${(p.documentos || []).length} documento(s)</span>
      </p>
      <div class="acoes">
        <button data-abrir="${p.id}">Abrir</button>
        <button data-editar="${p.id}">Editar</button>
        <button class="perigo" data-excluir="${p.id}">Excluir</button>
      </div>
    </article>`).join('');
}

function renderDetalhe() {
  const el = document.getElementById('detalhe');
  const p = abertoId ? achar(abertoId) : null;
  if (!p) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  const docs = (p.documentos || []).map((d, i) => `
    <div class="doc"><strong>${esc(d.nome)}</strong> <span class="meta">(${esc(d.tipo)})</span>
      ${d.obs ? '<div class="meta">' + esc(d.obs) + '</div>' : ''}
      ${d.arquivo ? '<div class="meta">📎 ' + esc(d.arquivoNome || 'arquivo anexado') + '</div>' : '<div class="meta">sem arquivo anexado</div>'}
      <div class="acoes">${d.arquivo ? '<button data-abrir-doc="' + i + '">Abrir documento</button>' : ''}<button class="perigo" data-excluir-doc="${i}">Excluir documento</button></div>
    </div>`).join('') || '<p class="vazio">Nenhum documento ainda.</p>';
  const andamentos = (p.andamentos || []).slice().reverse().map(a => `
    <div class="andamento"><div>${esc(a.texto)}</div>
      <div class="meta">${dataHoraBR(a.quando)}${a.quem ? ' · ' + esc(a.quem) : ''}</div></div>`).join('')
    || '<p class="vazio">Nenhum andamento registrado.</p>';
  el.innerHTML = `
    <h2>${esc(p.titulo)}</h2>
    <p class="meta">${p.numero ? 'Nº ' + esc(p.numero) + ' · ' : ''}Início: ${dataBR(p.inicio)}
      ${p.status === 'encerrado' ? ' · Encerrado: ' + dataBR(p.fim) : ' · Em andamento'}
      ${p.responsavel ? ' · Responsável: ' + esc(p.responsavel) : ''}</p>
    ${p.obs ? '<p>' + esc(p.obs) + '</p>' : ''}
    ${p.assinadoPor
      ? '<p><span class="selo assinado">✓ Assinado por ' + esc(p.assinadoPor) + ' em ' + dataBR(p.assinadoEm) + '</span></p>'
      : `<form id="formAssinatura">
           <div class="linha">
             <label>Quem assinou <input id="assinadoPor" required placeholder="Nome de quem assinou"></label>
             <label>Data da assinatura <input id="assinadoEm" type="date" required></label>
           </div>
           <button class="primario" type="submit">✓ Marcar assinado</button>
         </form>`}
    <h3>Documentos</h3>
    ${docs}
    <form id="formDoc">
      <div class="linha">
        <label>Nome do documento <input id="docNome" required placeholder="Ex.: Termo de inventário"></label>
        <label>Tipo
          <select id="docTipo">${TIPOS_DOC.map(t => '<option value="' + t + '">' + t + '</option>').join('')}</select>
        </label>
      </div>
      <label>Observação <input id="docObs" placeholder="Ex.: boletim de publicação nº..."></label>
      <label>Anexar arquivo (PDF, Word, Excel, imagem)
        <input id="docArquivo" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.gif,.webp,application/pdf,image/*">
      </label>
      <button class="primario" type="submit">Adicionar documento</button>
    </form>
    <h3>Andamento / histórico</h3>
    ${andamentos}
    <form id="formAndamento">
      <label>Novo andamento <textarea id="andamentoTexto" rows="2" required placeholder="O que foi feito"></textarea></label>
      <button class="primario" type="submit">Registrar andamento</button>
    </form>
    <div class="acoes"><button id="fecharDetalhe" class="secundario">Fechar</button></div>`;

  document.getElementById('fecharDetalhe').addEventListener('click', () => { abertoId = null; render(); });
  document.getElementById('formDoc').addEventListener('submit', ev => {
    ev.preventDefault();
    const nome = document.getElementById('docNome').value.trim();
    if (!nome) return;
    const arquivoInput = document.getElementById('docArquivo');
    const arquivo = arquivoInput && arquivoInput.files && arquivoInput.files[0];
    const guardar = (arquivoBase64, arquivoNome) => {
      p.documentos = p.documentos || [];
      p.documentos.push({
        nome,
        tipo: document.getElementById('docTipo').value,
        obs: document.getElementById('docObs').value.trim(),
        arquivo: arquivoBase64 || '',
        arquivoNome: arquivoNome || ''
      });
      try {
        salvar('Adicionou o documento "' + nome + '" ao processo "' + p.titulo + '"');
      } catch (e) {
        p.documentos.pop();
        alert('Não coube guardar o arquivo neste aparelho (espaço do navegador cheio). Tente um arquivo menor.');
      }
    };
    if (!arquivo) { guardar('', ''); return; }
    if (arquivo.size > 4 * 1024 * 1024) {
      alert('Arquivo muito grande (' + (arquivo.size / 1024 / 1024).toFixed(1) + ' MB). Nesta versão o arquivo fica guardado no aparelho, então o limite é cerca de 4 MB. O documento não foi adicionado.');
      return;
    }
    const leitor = new FileReader();
    leitor.onload = () => guardar(String(leitor.result || ''), arquivo.name);
    leitor.onerror = () => alert('Não consegui ler o arquivo. Tente de novo.');
    leitor.readAsDataURL(arquivo);
  });
  document.getElementById('formAndamento').addEventListener('submit', ev => {
    ev.preventDefault();
    const texto = document.getElementById('andamentoTexto').value.trim();
    if (!texto) return;
    p.andamentos = p.andamentos || [];
    p.andamentos.push({ texto, quem: nomeAtual(), quando: new Date().toISOString() });
    salvar('Registrou andamento no processo "' + p.titulo + '"');
  });
  const formAssinatura = document.getElementById('formAssinatura');
  if (formAssinatura) {
    formAssinatura.addEventListener('submit', ev => {
      ev.preventDefault();
      p.assinadoPor = document.getElementById('assinadoPor').value.trim();
      p.assinadoEm = document.getElementById('assinadoEm').value;
      if (!p.assinadoPor || !p.assinadoEm) return;
      salvar('Marcou o processo "' + p.titulo + '" como assinado por ' + p.assinadoPor);
    });
  }
  el.querySelectorAll('[data-abrir-doc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const doc = p.documentos[Number(btn.dataset.abrirDoc)];
      if (!doc || !doc.arquivo) return;
      const a = document.createElement('a');
      a.href = doc.arquivo;
      a.download = doc.arquivoNome || doc.nome;
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  });
  el.querySelectorAll('[data-excluir-doc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const doc = p.documentos[Number(btn.dataset.excluirDoc)];
      if (!doc || !confirm('Excluir o documento "' + doc.nome + '"?')) return;
      p.documentos.splice(Number(btn.dataset.excluirDoc), 1);
      salvar('Excluiu o documento "' + doc.nome + '" do processo "' + p.titulo + '"');
    });
  });
}

function renderLog() {
  const el = document.getElementById('log');
  el.innerHTML = estado.log.length
    ? estado.log.map(l => `<div class="logitem"><div>${esc(l.acao)}</div>
        <div class="meta">${esc(l.quem)} · ${dataHoraBR(l.quando)}</div></div>`).join('')
    : '<p class="vazio">Nenhuma alteração salva ainda.</p>';
}

function limparFormulario() {
  document.getElementById('formProcesso').reset();
  document.getElementById('pId').value = '';
  document.getElementById('formTitulo').textContent = 'Novo processo';
  document.getElementById('cancelarEdicao').hidden = true;
}

document.getElementById('seuNome').value = localStorage.getItem(CHAVE_NOME) || '';
document.getElementById('seuNome').addEventListener('change', ev => {
  localStorage.setItem(CHAVE_NOME, ev.target.value.trim());
});
document.getElementById('busca').addEventListener('input', renderLista);
document.querySelectorAll('[data-filtro]').forEach(btn => {
  btn.addEventListener('click', () => {
    filtro = btn.dataset.filtro;
    document.querySelectorAll('[data-filtro]').forEach(b => b.classList.toggle('ativo', b === btn));
    renderLista();
  });
});
document.getElementById('lista').addEventListener('click', ev => {
  const abrir = ev.target.closest('[data-abrir]');
  const editar = ev.target.closest('[data-editar]');
  const excluir = ev.target.closest('[data-excluir]');
  if (abrir) {
    abertoId = abrir.dataset.abrir;
    renderDetalhe();
    document.getElementById('detalhe').scrollIntoView({ behavior: 'smooth' });
  } else if (editar) {
    const p = achar(editar.dataset.editar);
    if (!p) return;
    document.getElementById('pId').value = p.id;
    document.getElementById('pTitulo').value = p.titulo || '';
    document.getElementById('pNumero').value = p.numero || '';
    document.getElementById('pResponsavel').value = p.responsavel || '';
    document.getElementById('pInicio').value = p.inicio || '';
    document.getElementById('pStatus').value = p.status || 'andamento';
    document.getElementById('pFim').value = p.fim || '';
    document.getElementById('pObs').value = p.obs || '';
    document.getElementById('formTitulo').textContent = 'Editar processo';
    document.getElementById('cancelarEdicao').hidden = false;
    document.getElementById('formProcesso').scrollIntoView({ behavior: 'smooth' });
  } else if (excluir) {
    const p = achar(excluir.dataset.excluir);
    if (!p || !confirm('Excluir o processo "' + p.titulo + '" e tudo dentro dele?')) return;
    estado.processos = estado.processos.filter(x => x.id !== p.id);
    if (abertoId === p.id) abertoId = null;
    salvar('Excluiu o processo "' + p.titulo + '"');
  }
});
document.getElementById('cancelarEdicao').addEventListener('click', limparFormulario);
document.getElementById('formProcesso').addEventListener('submit', ev => {
  ev.preventDefault();
  const id = document.getElementById('pId').value;
  const dados = {
    titulo: document.getElementById('pTitulo').value.trim(),
    numero: document.getElementById('pNumero').value.trim(),
    responsavel: document.getElementById('pResponsavel').value.trim(),
    inicio: document.getElementById('pInicio').value,
    status: document.getElementById('pStatus').value,
    fim: document.getElementById('pFim').value,
    obs: document.getElementById('pObs').value.trim()
  };
  if (!dados.titulo) return;
  if (dados.status === 'encerrado' && !dados.fim) {
    dados.fim = new Date().toISOString().slice(0, 10);
  }
  if (id) {
    const p = achar(id);
    if (!p) return;
    Object.assign(p, dados);
    limparFormulario();
    salvar('Alterou o processo "' + dados.titulo + '"');
  } else {
    estado.processos.unshift(Object.assign(
      { id: novoId(), documentos: [], andamentos: [], assinadoPor: '', assinadoEm: '' }, dados));
    limparFormulario();
    salvar('Criou o processo "' + dados.titulo + '"');
  }
});

render();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* sem offline nesta abertura */ });
}
