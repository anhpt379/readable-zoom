function setDocsZoom() {
  const zoomBox = document.querySelector('[aria-label="Zoom"] input');
  if (zoomBox) {
    // Focus the input
    zoomBox.focus();

    // Clear existing value
    zoomBox.select();

    // Set the new value
    zoomBox.value = "115";

    // Trigger a series of events to simulate real user input
    const inputEvent = new Event("input", {
      bubbles: true,
      cancelable: true,
    });

    const changeEvent = new Event("change", {
      bubbles: true,
      cancelable: true,
    });

    // Dispatch input event
    zoomBox.dispatchEvent(inputEvent);

    // Small delay before pressing Enter
    setTimeout(() => {
      // Create and dispatch keydown event
      const keydownEvent = new KeyboardEvent("keydown", {
        bubbles: true,
        cancelable: true,
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        charCode: 13,
      });

      // Create and dispatch keypress event (some apps need this)
      const keypressEvent = new KeyboardEvent("keypress", {
        bubbles: true,
        cancelable: true,
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        charCode: 13,
      });

      // Create and dispatch keyup event
      const keyupEvent = new KeyboardEvent("keyup", {
        bubbles: true,
        cancelable: true,
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        charCode: 13,
      });

      // Dispatch all keyboard events in sequence
      zoomBox.dispatchEvent(keydownEvent);
      zoomBox.dispatchEvent(keypressEvent);
      zoomBox.dispatchEvent(keyupEvent);

      // Also dispatch change event
      zoomBox.dispatchEvent(changeEvent);

      // Blur the input to ensure the change is registered
      setTimeout(() => {
        zoomBox.blur();
        console.log("✅ Docs zoom set to 110%");
      }, 100);
    }, 100);
  } else {
    console.log("❌ Zoom input not found");
  }
}

// Track if zoom has been set
let zoomHasBeenSet = false;

// More efficient observer that only runs when needed
const observer = new MutationObserver((mutations) => {
  // Only run if we haven't set zoom yet and we find the zoom input
  if (!zoomHasBeenSet && document.querySelector('[aria-label="Zoom"] input')) {
    zoomHasBeenSet = true;
    setDocsZoom();
    // Disconnect observer after setting zoom
    observer.disconnect();
  }
});

// Start observing
observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: false, // Don't observe attribute changes to reduce overhead
});

// Fallback: Try after load if observer hasn't triggered
setTimeout(() => {
  if (!zoomHasBeenSet) {
    zoomHasBeenSet = true;
    setDocsZoom();
    observer.disconnect();
  }
}, 3000);
