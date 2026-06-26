const API = "http://localhost:3000";

// Escapa HTML para evitar XSS ao renderizar dados do servidor
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Exibe mensagem de feedback por 3 segundos
function showMsg(text, type) {
  const el = document.getElementById("form-msg");
  el.textContent = text;
  el.className = "form-msg " + type;
  setTimeout(() => { el.textContent = ""; el.className = "form-msg"; }, 3000);
}

// Carrega a lista de poções da API
async function carregarLista() {
  const lista = document.getElementById("admin-lista");
  lista.innerHTML = '<div class="loading">Carregando...</div>';
  try {
    const res = await fetch(`${API}/pocoes`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const pocoes = await res.json();
    renderLista(pocoes);
  } catch (err) {
    lista.innerHTML = `<p class="form-msg err">Erro ao carregar: ${err.message}</p>`;
  }
}

function renderLista(pocoes) {
  const lista = document.getElementById("admin-lista");
  if (!pocoes.length) {
    lista.innerHTML = '<p style="color:var(--muted);font-style:italic;">Nenhuma poção cadastrada.</p>';
    return;
  }
  lista.innerHTML = pocoes.map(p => `
    <div class="admin-item" id="item-${p.id}">
      ${p.imagem
        ? `<img class="admin-item-img" src="${escHtml(p.imagem)}" alt="${escHtml(p.nome)}"
               onerror="this.src='imgs/noimage.jpg'">`
        : `<img class="admin-item-img" src="imgs/noimage.jpg" alt="Sem imagem">`
      }
      <div class="admin-item-info">
        <div class="admin-item-nome">${escHtml(p.nome)}</div>
        <div class="admin-item-preco">🪙 ${Number(p.preco).toLocaleString("pt-BR")} moedas</div>
        <div class="admin-item-desc">${escHtml(p.descricao.substring(0, 80))}${p.descricao.length > 80 ? "…" : ""}</div>
      </div>
      <button class="btn-remover" data-id="${p.id}">🗑 Remover</button>
    </div>
  `).join("");

  // attach delete handlers
  lista.querySelectorAll(".btn-remover").forEach(btn => {
    btn.addEventListener("click", () => removerPocao(Number(btn.dataset.id)));
  });
}

// Remove uma poção via API
async function removerPocao(id) {
  if (!confirm("Deseja realmente remover esta poção?")) return;
  try {
    const res = await fetch(`${API}/pocoes/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const item = document.getElementById(`item-${id}`);
    if (item) item.remove();
    showMsg("Poção removida com sucesso.", "ok");
    const lista = document.getElementById("admin-lista");
    if (!lista.querySelector(".admin-item")) {
      lista.innerHTML = '<p style="color:var(--muted);font-style:italic;">Nenhuma poção cadastrada.</p>';
    }
  } catch (err) {
    showMsg(`Erro ao remover: ${err.message}`, "err");
  }
}

// Cadastra nova poção via API
document.getElementById("btn-cadastrar").addEventListener("click", async () => {
  const nome     = document.getElementById("nome").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const imagem   = document.getElementById("imagem").value.trim();
  const preco    = document.getElementById("preco").value.trim();

  if (!nome || !descricao || !imagem || !preco) {
    showMsg("Preencha todos os campos.", "err");
    return;
  }

  try {
    const res = await fetch(`${API}/pocoes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, descricao, imagem, preco: Number(preco) })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    showMsg("Poção cadastrada com sucesso!", "ok");
    ["nome", "descricao", "imagem", "preco"].forEach(id => {
      document.getElementById(id).value = "";
    });
    carregarLista();
  } catch (err) {
    showMsg(`Erro ao cadastrar: ${err.message}`, "err");
  }
});

document.addEventListener("DOMContentLoaded", carregarLista);
