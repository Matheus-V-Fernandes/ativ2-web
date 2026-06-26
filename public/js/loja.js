const API = "http://localhost:3000";

// Escapa HTML para evitar XSS ao renderizar dados do servidor
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Renderiza os cards de produto no grid da loja
function renderProdutos(pocoes) {
  const grid = document.getElementById("produtos-grid");

  if (!pocoes.length) {
    grid.innerHTML = '<p class="loading">Nenhuma poção cadastrada ainda.</p>';
    return;
  }

  grid.innerHTML = pocoes.map(p => `
    <article class="produto-card">
      ${p.imagem
        ? `<img class="produto-img" src="${escHtml(p.imagem)}" alt="${escHtml(p.nome)}" onerror="this.src='imgs/noimage.jpg'">`
        : `<img class="produto-img" src="imgs/noimage.jpg" alt="Sem imagem">`
      }
      <div class="produto-body">
        <h3 class="produto-nome">${escHtml(p.nome)}</h3>
        <p class="produto-desc">${escHtml(p.descricao)}</p>
        <div class="produto-footer">
          <span class="produto-preco">🪙 ${Number(p.preco).toLocaleString("pt-BR")} moedas</span>
          <button class="btn-comprar">Comprar</button>
        </div>
      </div>
    </article>
  `).join("");
}

// Busca as poções da API e dispara a renderização
async function carregarProdutos() {
  const grid = document.getElementById("produtos-grid");
  try {
    const res = await fetch(`${API}/pocoes`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const pocoes = await res.json();
    renderProdutos(pocoes);
  } catch (err) {
    grid.innerHTML = `<p class="error-msg">Não foi possível carregar as poções.<br><small>${err.message}</small></p>`;
  }
}

document.addEventListener("DOMContentLoaded", carregarProdutos);
