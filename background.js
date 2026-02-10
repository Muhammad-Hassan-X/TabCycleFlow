// TabLoop Pro - Background Script
// Handles the core logic: switching tabs and refreshing pages.

let switchAlarmName = 'tab-switch-alarm';
let refreshAlarmName = 'tab-refresh-alarm';

// Initial state
let state = {
  isRunning: false,
  switchInterval: 10, // seconds
  refreshInterval: 60, // seconds
  autoSwitch: true,
  autoRefresh: true,
  excludedTabs: [] // array of tab IDs or URL patterns
};

// Load state from storage
chrome.storage.local.get(['tabLoopState'], (result) => {
  if (result.tabLoopState) {
    state = { ...state, ...result.tabLoopState };
    if (state.isRunning) {
      setupAlarms();
    }
  }
});

// Alarm listener
chrome.alarms.onAlarm.addListener((alarm) => {
  if (!state.isRunning) return;

  if (alarm.name === switchAlarmName && state.autoSwitch) {
    handleTabSwitch();
  } else if (alarm.name === refreshAlarmName && state.autoRefresh) {
    handleTabRefresh();
  }
});

async function handleTabSwitch() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  if (tabs.length <= 1) return;

  const activeTab = tabs.find(t => t.active);
  const currentIndex = tabs.findIndex(t => t.active);
  let nextIndex = (currentIndex + 1) % tabs.length;

  // Simple sequential switch - skip excluded (not implemented yet for simplicity in v1)
  chrome.tabs.update(tabs[nextIndex].id, { active: true });
}

async function handleTabRefresh() {
  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (activeTab) {
    chrome.tabs.reload(activeTab.id);
  }
}

function setupAlarms() {
  chrome.alarms.clearAll(() => {
    if (state.autoSwitch) {
      chrome.alarms.create(switchAlarmName, { periodInMinutes: state.switchInterval / 60 });
    }
    if (state.autoRefresh) {
      chrome.alarms.create(refreshAlarmName, { periodInMinutes: state.refreshInterval / 60 });
    }
  });
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'toggle') {
    state.isRunning = message.value;
    if (state.isRunning) {
      setupAlarms();
    } else {
      chrome.alarms.clearAll();
    }
    chrome.storage.local.set({ tabLoopState: state });
    sendResponse({ status: 'ok', isRunning: state.isRunning });
  } else if (message.action === 'updateSettings') {
    state = { ...state, ...message.settings };
    if (state.isRunning) {
      setupAlarms();
    }
    chrome.storage.local.set({ tabLoopState: state });
    sendResponse({ status: 'ok' });
  } else if (message.action === 'getState') {
    sendResponse(state);
  }
  return true;
});
