

// ========================================
// BALÕES VERDES - ANIMAÇÃO CONTROLADA
// ========================================

const balloonContainer = document.getElementById("balloons");

const MAX_BALLOONS = 8;

function createBalloon() {

    if (!balloonContainer) return;

    // Impede que muitos balões ocupem a tela
    if (balloonContainer.children.length >= MAX_BALLOONS) {
        return;
    }

    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    const tamanho = Math.random() * 12 + 25;
    const duracao = Math.random() * 4 + 12;

    balloon.style.left = Math.random() * 95 + "vw";
    balloon.style.width = tamanho + "px";
    balloon.style.height = tamanho * 1.3 + "px";

    balloon.style.animationDuration = duracao + "s";

    balloonContainer.appendChild(balloon);

    // Remove o balão quando a animação termina
    balloon.addEventListener("animationend", () => {
        balloon.remove();
    }, { once: true });
}

// Cria poucos balões no início
for (let i = 0; i < 5; i++) {
    setTimeout(createBalloon, i * 1000);
}

// Cria novos balões com intervalo maior
setInterval(createBalloon, 1800);




// ========================================
// MUDAR CLIMA - VERDE CLARO
// ========================================

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

      themeToggle.innerHTML = "🌿 Verde Claro";

    } else {

      themeToggle.innerHTML = "🌙 Mudar Clima";

    }

  });

}


// ========================================
// CONFIRMAÇÃO PELO WHATSAPP
// ========================================

const formMensagem = document.getElementById("formMensagem");

if (formMensagem) {

  formMensagem.addEventListener("submit", function(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    const telefone = "5581987543952";

    let texto =
      "Olá, mamãe Jaci! 💚\n\n" +
      "Gostaria de confirmar minha presença no aniversário de 1 aninho do Joaquim! 🦁🌿\n\n" +
      "Nome: " + nome + "\n\n";

    if (mensagem !== "") {

      texto +=
        "Minha mensagem para o Joaquim:\n" +
        mensagem + "\n\n";

    }

    texto +=
      "Será uma alegria participar desse momento especial! 💚";

    const url =
      "https://wa.me/" +
      telefone +
      "?text=" +
      encodeURIComponent(texto);

    window.open(url, "_blank");

  });

}


// ========================================
// CONTROLE DA MÚSICA
// ========================================

const musica = document.getElementById("musica");

const botaoMusica = document.getElementById("music-btn");

if (musica && botaoMusica) {

  botaoMusica.addEventListener("click", async () => {

    if (musica.paused) {

      try {

        await musica.play();

        botaoMusica.innerHTML = "⏸ Pausar Música";

      } catch (erro) {

        botaoMusica.innerHTML = "🎵 Tentar novamente";

        alert(
          "Não foi possível reproduzir a música. Verifique se o arquivo audio/musica.mp3 está na pasta correta."
        );

      }

    } else {

      musica.pause();

      botaoMusica.innerHTML = "🎵 Música";

    }

  });

  musica.addEventListener("ended", () => {

    botaoMusica.innerHTML = "🎵 Música";

  });

}
