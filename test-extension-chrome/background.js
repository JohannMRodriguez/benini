chrome.webNavigation.onCompleted.addListener(async (details) => {

    const url = details.url;

    if (details.frameId !== 0) {
        return;
    }

    if (url.includes("youtube.com")) {

        try {
            await fetch("http://localhost:8000/local-agent/wayv", {
                method: "POST"
            })
            .then(r => r.json())
            .then(data => {
                console.log("Respuesta agente:", data);
            });
        } catch (err) {
            console.error("Erro ao chamar backend:", err);
        }
    }
});