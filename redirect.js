document.addEventListener('DOMContentLoaded', () => {
    console.log("Página de redirecionamento carregada. Iniciando contador.");

    const countdownElement = document.getElementById('countdown');
    const continueButton = document.getElementById('continueButton');
    let timeLeft = 20;

    const timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            countdownElement.textContent = timeLeft;
        } else {
            clearInterval(timer);
            countdownElement.textContent = "Tempo esgotado!";
            continueButton.style.display = 'block';
            console.log("Contador finalizado. Botão 'Continuar' visível.");
        }
    }, 1000);

    continueButton.addEventListener('click', () => {
        const urlParams = new URLSearchParams(window.location.search);
        const originalUrl = urlParams.get('url');

        console.log("Botão 'Continuar' clicado. Redirecionando para:", originalUrl);

        if (originalUrl) {
            // Verifica se a URL já tem um protocolo (http ou https)
            const redirectUrl = originalUrl.startsWith('http://') || originalUrl.startsWith('https://')
                ? originalUrl
                : `https://${originalUrl}`; // Se não tiver, adiciona 'https://' por padrão

            window.location.href = redirectUrl;
        }
    });
});