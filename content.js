
// //This adds a listener to the entire document that fires every time a click occurs. The true at the end makes sure this listener runs during the capture phase, before any other click handlers on the page.
// document.addEventListener('click', (event) => {
//   const element = event.target; // This gets the specific HTML element that was clicked.
//   let description = 'Clicked on an element';    // Create a description based on the clicked element
//     // Check if the element has an ID, innerText, or tagName to create a meaningful description
//     //This block of code generates a descriptive text for the clicked element. It prioritizes the element's ID, then its text content, and finally its HTML tag name.
//   if (element.id) {
//     description = `Click on element with ID: ${element.id}`;
//   } else if (element.innerText) {
//     description = `Click on: "${element.innerText.substring(0, 50)}..."`;
//   } else if (element.tagName) {
//     description = `Click on a ${element.tagName} tag`;
//   }

//   // Send a message to the background script
//     //This sends a message to the background script, which is responsible for handling the recording logic.
//   chrome.runtime.sendMessage({
//     action: "recordClick",
//     description: description
//   });
// }, true);

///////////////////////////////////////

// This script runs on every page once recording starts.

// Variable to keep track of the currently hovered element
let currentHoveredElement = null;

// Add a style tag to the page for the highlight border
const style = document.createElement('style');
style.innerHTML = `
  .how-to-guide-highlight {
    border: 2px solid #ff5100ff !important;
    box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
    transition: all 0.2s ease-in-out;
  }
`;
document.head.appendChild(style);


// Listener for mouseover event to add the border
document.addEventListener('mouseover', (event) => {
  // Remove the border from the previously hovered element if it exists
  if (currentHoveredElement) {
    currentHoveredElement.classList.remove('how-to-guide-highlight');
  }

  // Add the border to the new element
  currentHoveredElement = event.target;
  currentHoveredElement.classList.add('how-to-guide-highlight');
}, true); // Use the capture phase for consistent behavior

// Listener for mouseout event to remove the border
document.addEventListener('mouseout', (event) => {
  // Check if the mouse is moving off the element to its child or to outside the element
  if (currentHoveredElement && !event.relatedTarget?.contains(currentHoveredElement)) {
    currentHoveredElement.classList.remove('how-to-guide-highlight');
    currentHoveredElement = null;
  }
}, true);


// Existing click listener from the original project
document.addEventListener('click', (event) => {
  const element = event.target;
  let description = 'Clicked on an element';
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
   // This sends a message to the background script, which is responsible for handling the recording logic.
  chrome.runtime.sendMessage({
    action: "recordClick",
    description: description
  });
}, true);
