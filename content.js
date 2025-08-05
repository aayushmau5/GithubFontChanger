// Function to update font-family on all current .react-code-text elements
function updateCodeFonts() {
  document.querySelectorAll('.react-code-text, .blob-code-inner, pre, code').forEach(el => {
    el.style.fontFamily = '"Berkeley Mono"';
  });
}

function updateFonts() {
  document.body.style.fontFamily = '"Berkeley Mono"';
  const readme = document.querySelector('.markdown-body');
  if(readme) {
	  readme.style.fontFamily = '"CommitMono"';
  }
  updateCodeFonts();
}

// Run initially
updateFonts();

// Create a MutationObserver to watch for changes in the DOM
const observer = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    if (mutation.addedNodes.length) {
      updateFonts();
    }
  });
});

// Start observing the document body for added nodes
observer.observe(document.body, { childList: true, subtree: true });
