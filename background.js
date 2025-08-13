

// A simple state flag for recording
let isRecording = false;

// Listen for the extension icon click to toggle recording state
chrome.action.onClicked.addListener((tab) => {
  if (!isRecording) {
    // Start recording
    isRecording = true;
    chrome.storage.local.set({ recording: true, steps: [] }); // Initialize steps array
    // Inject the content script into the active tab
    chrome.scripting.executeScript({
      target: { tabId: tab.id }, // Specify the tab to inject into
      files: ['content.js']
    });
    console.log("Recording started!");
  } else {
    // Stop recording
    isRecording = false;
    chrome.storage.local.set({ recording: false }); // Clear the steps array
    // Open the summary page
    chrome.tabs.create({ url: chrome.runtime.getURL('summary.html') }); // Open the summary page in a new tab
    console.log("Recording stopped!");
  }
});

// Listener for messages from the content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "recordClick" && isRecording) { // Check if recording is active
    // Capture the screenshot of the current tab
    //This is the key API call that takes a screenshot of the current tab. It returns the screenshot as a Base64 data URL.
    chrome.tabs.captureVisibleTab(sender.tab.windowId, { format: 'png' }, (screenshotUrl) => {
        // We retrieve the current array of steps from storage.
      chrome.storage.local.get(['steps'], (result) => {
        const steps = result.steps || [];
        //We add a new object to our steps array. This object contains the current URL, a description of the clicked element, and the screenshot we just took.
        steps.push({
          url: sender.tab.url,
          description: request.description,
          screenshot: screenshotUrl
        });
        //We save the updated steps array back into storage.
        chrome.storage.local.set({ steps: steps }, () => {
          console.log("Step saved:", request.description);
        });
      });
    });
  }
});