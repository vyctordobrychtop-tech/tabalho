
// HISTÓRIA (vem do Java)
async function carregarHistoria() {
    const res = await fetch("http://localhost:8080/api/historia");
    const data = await res.text();
    document.getElementById("historia-texto").innerHTML = data;
  }
  
  // NOTÍCIAS (vem do Java)
  async function carregarNoticias() {
    const res = await fetch("http://localhost:8080/api/noticias");
    const noticias = await res.json();
  
    const container = document.getElementById("news-container");
    container.innerHTML = "";
  
    noticias.forEach(n => {
      container.innerHTML += `
        <div class="card">
          <h3>${n.titulo}</h3>
          <p>${n.descricao}</p>
        </div>
      `;
    });
  }
  
  carregarHistoria();
  carregarNoticias();