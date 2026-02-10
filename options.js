// TabLoop Pro - Options Logic

const autoSwitch = document.getElementById('autoSwitch');
const switchInterval = document.getElementById('switchInterval');
const autoRefresh = document.getElementById('autoRefresh');
const refreshInterval = document.getElementById('refreshInterval');
const saveBtn = document.getElementById('saveBtn');
const statusMsg = document.getElementById('statusMsg');

// Load saved settings
chrome.runtime.sendMessage({ action: 'getState' }, (state) => {
  if (state) {
    autoSwitch.checked = state.autoSwitch;
    switchInterval.value = state.switchInterval;
    autoRefresh.checked = state.autoRefresh;
    refreshInterval.value = state.refreshInterval;
  }
});

saveBtn.addEventListener('click', () => {
  const settings = {
    autoSwitch: autoSwitch.checked,
    switchInterval: parseInt(switchInterval.value, 10),
    autoRefresh: autoRefresh.checked,
    refreshInterval: parseInt(refreshInterval.value, 10)
  };

  chrome.runtime.sendMessage({ action: 'updateSettings', settings }, (response) => {
    if (response && response.status === 'ok') {
      statusMsg.textContent = 'Settings saved successfully!';
      statusMsg.style.color = '#00ffcc';
      setTimeout(() => { statusMsg.textContent = ''; }, 2000);
    } else {
      statusMsg.textContent = 'Error saving settings.';
      statusMsg.style.color = '#ff4d4d';
    }
  });
});
