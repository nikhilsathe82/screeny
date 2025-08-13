
//This adds a listener to the entire document that fires every time a click occurs. The true at the end makes sure this listener runs during the capture phase, before any other click handlers on the page.
document.addEventListener('click', (event) => {
  const element = event.target; // This gets the specific HTML element that was clicked.
  let description = 'Clicked on an element';    // Create a description based on the clicked element
    // Check if the element has an ID, innerText, or tagName to create a meaningful description
    //This block of code generates a descriptive text for the clicked element. It prioritizes the element's ID, then its text content, and finally its HTML tag name.
  if (element.id) {
    description = `Clicked on element with ID: ${element.id}`;
  } else if (element.innerText) {
    description = `Clicked on: "${element.innerText.substring(0, 50)}..."`;
  } else if (element.tagName) {
    description = `Clicked on a ${element.tagName} tag`;
  }

  // Send a message to the background script
    //This sends a message to the background script, which is responsible for handling the recording logic.
  chrome.runtime.sendMessage({
    action: "recordClick",
    description: description
  });
}, true);