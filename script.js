const perguntas = {
  inicio: {
    texto: "Você precisa de ajuda em qual área?",
    opcoes: [
      { texto: "CRED. SOFT99", proxima: "soft" },
      { texto: "G'ZOX", proxima: "gzox" },
      { texto: "GLASSPRO", proxima: "glasspro" }
    ]
  },
  soft: {
    texto: "Qual sua dúvida?",
    opcoes: [
      { texto: "PORTAL DOS CREDENCIADOS", proxima: "portalsoft" },
      { 
        texto: "LOJA CRED. SOFT99", 
        link: "https://credenciado.lojasoft99.com.br/", 
        mensagemFinal: "Acesse a Loja dos Credenciados Soft99",
        passo: `
      <ol>
        <li>
          Acesse o site<br>
          <img src="imagens/loja_passo1.jpg" alt="Passo 1" style="width:100%; max-width:300px;">
        </li>
        <li>
          Clique em 'Cadastrar' e preencha os dados<br>
          <img src="imagens/loja_passo2.jpg" alt="Passo 2" style="width:100%; max-width:300px;"><br>
          <small>Observação: o telefone fixo não é obrigatório, pode deixar em branco.</small>
        </li>
        <li>
          Confirme os dados e aguarde a aprovação do login
        </li>
      </ol>
    `
  },
      { texto: "Voltar ao início", proxima: "inicio" }
    ]
  },
  gzox: {
  texto: "Qual sua dúvida?",
  opcoes: [
    { 
      texto: "SITE GZOX", 
      link: "https://gzox.com.br/", 
      mensagemFinal: "Acesse o site oficial da G'ZOX",
      passo: `
        <h4>Primeiro acesso:</h4>
        <ol>
          <li>
            Preencha o formulário de registro inicial<br>
            <a href="https://forms.gle/JbXsungscmHdmztA9" target="_blank">➡ Acessar Formulário</a>
          </li>
          <li>Aguarde a aprovação do cadastro</li>
        </ol>
        <h4>Se já possui cadastro:</h4>
        <ol>
          <li>Acesse a tela de login dos credenciados</li>
          <li>Informe usuário e senha</li>
          <li>Navegue normalmente pelo portal</li>
        </ol>
      `
    },
    { 
      texto: "LOJA GZOX", 
      link: "https://lojaoficial.gzox.com.br/", 
      mensagemFinal: "Acesse a Loja Oficial da G'ZOX",
      passo: `
        <ol>
          <li>
            Acesse o site<br>
            <img src="https://uploads.onecompiler.io/43tt47fcf/43vnazs2s/Captura%20de%20tela%202025-09-03%20171122.png" alt="Passo 1" style="width:100%; max-width:300px;">
          </li>
          <li>
            Clique em 'Cadastrar' e preencha os dados<br>
            <img src="https://uploads.onecompiler.io/43tt47fcf/43vnazs2s/cadastro_loja_credenciado.jpg" alt="Passo 2" style="width:100%; max-width:300px;"><br>
            <small>Observação: o telefone fixo não é obrigatório, pode deixar em branco.</small>
          </li>
          <li>Confirme os dados e aguarde a aprovação do login</li>
        </ol>
      `
    },
    { texto: "Voltar ao início", proxima: "inicio" }
  ]
},

glasspro: {
  texto: "Qual sua dúvida?",
  opcoes: [
    { 
      texto: "SITE GLASSPRO", 
      link: "https://glassproservice.com.br/", 
      mensagemFinal: "Acesse o site oficial da GlassPro",
      passo: `
        <h4>Primeiro acesso:</h4>
        <ol>
          <li>
            Preencha o formulário de registro inicial<br>
            <a href="https://forms.gle/zfEeVV5jmn9e28s49" target="_blank">➡ Acessar Formulário</a>
          </li>
          <li>Aguarde a aprovação do cadastro</li>
        </ol>
        <h4>Se já possui cadastro:</h4>
        <ol>
          <li>Acesse a tela de login dos credenciados</li>
          <li>Informe usuário e senha</li>
          <li>Navegue normalmente pelo portal</li>
        </ol>
      `
    },
    { 
      texto: "LOJA GLASSPRO", 
      link: "https://credenciado.lojasoft99.com.br/", 
      mensagemFinal: "Acesse a Loja da GlassPro",
      passo: `
        <ol>
          <li>
            Acesse o site<br>
            <img src="https://uploads.onecompiler.io/43tt47fcf/43vnazs2s/Captura%20de%20tela%202025-09-03%20171122.png" alt="Passo 1" style="width:100%; max-width:300px;">
          </li>
          <li>
            Clique em 'Cadastrar' e preencha os dados<br>
            <img src="https://uploads.onecompiler.io/43tt47fcf/43vnazs2s/cadastro_loja_credenciado.jpg" alt="Passo 2" style="width:100%; max-width:300px;"><br>
            <small>Observação: o telefone fixo não é obrigatório, pode deixar em branco.</small>
          </li>
          <li>Confirme os dados e aguarde a aprovação do login</li>
        </ol>
      `
    },
    { texto: "Voltar ao início", proxima: "inicio" }
  ]
},

  portalsoft: {
    texto: "O PORTAL DO CREDENCIADOS SOFT99 ESTÁ EM MANUTENÇÃO",
    opcoes: [
      { texto: "Voltar ao início", proxima: "inicio" }
    ]
  }
};

const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const resultadoEl = document.getElementById("resultado");
const passoContainer = document.getElementById("passoContainer");
const passoConteudo = document.getElementById("passoConteudo");

function mostrarPergunta(chave) {
  const pergunta = perguntas[chave];

  if (!pergunta) return;

  perguntaEl.innerHTML = pergunta.texto;
  opcoesEl.innerHTML = "";  // limpa os botões ao mudar de pergunta
  resultadoEl.innerHTML = "";
  passoContainer.style.display = "none";
  passoConteudo.innerHTML = "";

  pergunta.opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.textContent = opcao.texto;

    if (opcao.texto.toLowerCase().includes("voltar ao início")) btn.classList.add("voltar");

    btn.onclick = () => {
      if (opcao.link) {
        // Limpa os botões de dúvida
        opcoesEl.innerHTML = "";

        // Exibe o link principal
        resultadoEl.innerHTML = `<a href="${opcao.link}" target="_blank">➡ ${opcao.mensagemFinal || 'Clique aqui'}</a>`;

        // Texto explicativo e link de formulário
        if (opcao.forms && opcao.textoForms) {
          resultadoEl.innerHTML += `<p>${opcao.textoForms} <a href="${opcao.forms}" target="_blank">➡ Acessar Formulário</a></p>`;
        }

        // Passo a passo aparece antes do botão voltar
        if (opcao.passo) {
          passoConteudo.innerHTML = opcao.passo;
          passoContainer.style.display = "block";
        }

        // Botão de voltar
        const btnVoltar = document.createElement("button");
        btnVoltar.textContent = "⬅ Voltar";
        btnVoltar.classList.add("voltar");
        btnVoltar.onclick = () => mostrarPergunta(chave);
        resultadoEl.appendChild(btnVoltar);

      } else if (opcao.proxima) {
        mostrarPergunta(opcao.proxima);
      }
    };

    opcoesEl.appendChild(btn);
  });
}

// Inicializa
mostrarPergunta("inicio");
