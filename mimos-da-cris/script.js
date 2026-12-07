
// MIMOS DA CRIS — CONFIGURAÇÃO DOS LINKS

const LINKS = {
  papelDeCarta: "https://crislopesart.com.br/loja/product/papel-de-carta-cristao/",

  etiquetas: "https://crislopesart.com.br/loja/product/kit-etiquetas-escolares/",

  canecas: "https://crislopesart.com.br/loja/product/artes-digitais-para-canecas/",

  loja: "https://crislopesart.com.br/loja/",

  whatsapp: "5564984188628",

  siteCrisLopesArt: "https://www.crislopesart.com.br/",

  email: "crislopes.contato26@gmail.com"
};

function configurarLink(id, url, novaAba = false) {
  const elemento = document.getElementById(id);
  if (!elemento || !url) return;

  elemento.href = url;

  if (novaAba) {
    elemento.target = "_blank";
    elemento.rel = "noopener noreferrer";
  }
}

// Links da loja e dos produtos
configurarLink("link-loja", LINKS.loja);
configurarLink("link-papel", LINKS.papelDeCarta);
configurarLink("link-etiquetas", LINKS.etiquetas);
configurarLink("link-canecas", LINKS.canecas);

// WhatsApp
const numero = LINKS.whatsapp.replace(/\D/g, "");

const mensagemWhats = encodeURIComponent(
  "Olá! Vim pelo Instagram da Mimos da Cris e gostaria de saber mais sobre os arquivos digitais."
);

const urlWhats = `https://wa.me/${numero}?text=${mensagemWhats}`;

configurarLink("link-whatsapp", urlWhats, true);
configurarLink("rodape-whatsapp", urlWhats, true);

// Cris Lopes Art e e-mail
configurarLink("link-site", LINKS.siteCrisLopesArt, true);
configurarLink("rodape-email", `mailto:${LINKS.email}`);
