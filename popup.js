document.addEventListener('DOMContentLoaded', () => {
  const linksInput = document.getElementById('linksInput');
  const saveButton = document.getElementById('saveButton');

  chrome.storage.local.get(['links'], (result) => {
    if (result.links) {
      linksInput.value = result.links.join('\n');
    }
  });

  saveButton.addEventListener('click', () => {
    const links = linksInput.value.split('\n').filter(link => link.trim() !== '');
    chrome.storage.local.set({ links }, () => {
      alert('Links salvos com sucesso!');
    });
  });
});