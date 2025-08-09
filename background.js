function updateRules() {
    chrome.storage.local.get(['links'], (result) => {
        const links = result.links || [];

        // Remove todas as regras dinâmicas anteriores
        chrome.declarativeNetRequest.getDynamicRules((existingRules) => {
            const ruleIds = existingRules.map(rule => rule.id);
            chrome.declarativeNetRequest.updateDynamicRules({
                removeRuleIds: ruleIds,
                addRules: []
            }, () => {
                // Adiciona as novas regras após remover as antigas
                if (links.length > 0) {
                    const rules = links.map((link, index) => {
                        return {
                            id: index + 1,
                            priority: 1,
                            action: {
                                type: "redirect",
                                redirect: {
                                    url: chrome.runtime.getURL("redirect.html") + "?url=" + encodeURIComponent(link)
                                }
                            },
                            condition: {
                                urlFilter: `||${link}`, // Usa || para capturar a raiz do domínio
                                resourceTypes: ["main_frame"],
                                excludedInitiatorDomains: [
                                    chrome.runtime.id // Ignora requisições iniciadas pela própria extensão
                                ]
                            }
                        };
                    });

                    chrome.declarativeNetRequest.updateDynamicRules({
                        addRules: rules
                    }, () => {
                        console.log("Regras de redirecionamento atualizadas com sucesso!");
                    });
                }
            });
        });
    });
}

// Escuta por mudanças na lista de links e atualiza as regras
chrome.storage.local.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.links) {
        updateRules();
    }
});

// Inicializa as regras ao carregar a extensão
updateRules();