# TabLoop Pro Installation & Usage Guide

TabLoop Pro is now ready for local installation. Follow these steps to load the extension in your browser:

## Local Installation (Chrome/Edge/Brave)

1. Open your browser and navigate to `chrome://extensions/`.
2. Enable **Developer mode** (toggle switch in the top right).
3. Click the **Load unpacked** button.
4. Select the project folder: `d:\Coding\Ai projects\TabCycleFlow`.
5. The extension icon should appear in your toolbar.

## Local Installation (Firefox)

1. Navigate to `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on...**.
3. Select the `manifest.json` file inside the `TabCycleFlow` folder.

## How to Use

- **Start/Stop:** Click the extension icon in the toolbar and press "Start Loop".
- **Settings:** Click "Settings" in the popup or right-click the extension icon and select "Options".
- **Configure Intervals:** Set your desired switching and refresh speeds in the settings page.

## Technical Notes

- **Alarms API:** The extension uses the Alarms API for low CPU impact. Note that some browsers enforce a minimum 1-minute interval for background alarms to save battery, but it will attempt to switch as fast as your settings allow in active windows.
- **Auto-Refresh:** Refresh happens on the _currently active_ tab in the rotation.
