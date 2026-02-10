// TabLoop Pro - Popup Logic

const toggleBtn = document.getElementById('toggleBtn');
const optionsBtn = document.getElementById('optionsBtn');
const statusText = document.getElementById('statusText');
const switchStatus = document.getElementById('switchStatus');
const refreshStatus = document.getElementById('refreshStatus');

// Update UI from state
function updateUI(state) {
  const isRunning = state.isRunning;
  statusText.textContent = isRunning ? 'Running' : 'Stopped';
  statusText.style.color = isRunning ? '#00ffcc' : '#ff4d4d';
  
  toggleBtn.textContent = isRunning ? 'Stop Loop' : 'Start Loop';
  toggleBtn.className = isRunning ? 'running' : '';
  
  switchStatus.textContent = state.autoSwitch ? `${state.switchInterval}s` : 'OFF';
  refreshStatus.textContent = state.autoRefresh ? `${state.refreshInterval}s` : 'OFF';
}

// Initial state load
chrome.runtime.sendMessage({ action: 'getState' }, (state) => {
  if (state) updateUI(state);
});

toggleBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'getState' }, (state) => {
    const newVal = !state.isRunning;
    chrome.runtime.sendMessage({ action: 'toggle', value: newVal }, (response) => {
      chrome.runtime.sendMessage({ action: 'getState' }, (updatedState) => {
        updateUI(updatedState);
      });
    });
  });
});

optionsBtn.addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});
