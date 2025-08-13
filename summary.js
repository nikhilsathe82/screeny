
//This listener ensures the script runs only after the HTML page is fully loaded.
document.addEventListener('DOMContentLoaded', () => {
    //This retrieves the steps array we saved earlier in the background script.
  chrome.storage.local.get(['steps'], (result) => {
    const steps = result.steps || [];
    const container = document.getElementById('guide-container');

    if (steps.length === 0) {
      container.innerHTML = "<p>No steps were recorded.</p>";
      return;
    }

    //This iterates over each step in the steps array and creates a visual representation of each step.
    //Each step includes a description, the URL where the click occurred, and a screenshot of the page at that moment.
    steps.forEach((step, index) => {
      const stepDiv = document.createElement('div'); //We create a new div for each step.
      stepDiv.className = 'step';
      //We use a template literal to construct the HTML for each step, including the description, URL, and the screenshot's data URL.
      stepDiv.innerHTML = `
        <h2>Step ${index + 1}: ${step.description}</h2>
        <p>URL: ${step.url}</p>
        <img src="${step.screenshot}" alt="Screenshot for step ${index + 1}">
      `;
      container.appendChild(stepDiv); //We append the stepDiv to the container, which is a predefined element in the summary.html file.
      //We add the new step div to our guide-container.
    });

    // Clear the storage after displaying the guide
    chrome.storage.local.remove(['steps']);
  });
});