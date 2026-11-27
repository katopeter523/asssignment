// Get the elements we need from the page
const form    = document.getElementById("help-form");
const emailEl = document.getElementById("email");
const issueEl = document.getElementById("issue");
const message = document.getElementById("message");

const MIN_LENGTH = 10;

// Runs when the user clicks "Submit issue"
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const email = emailEl.value.trim();
  const issue = issueEl.value.trim();

  // Check the email first
  if (email === "" || !email.includes("@")) {
    showMessage("Please enter a valid email address.", "error");
    emailEl.focus();
    return;
  }

  // Check the issue length and explain what is missing
  if (issue.length < MIN_LENGTH) {
    const missing = MIN_LENGTH - issue.length;
    showMessage(
      "Your issue is too short. You typed " + issue.length +
      " character(s). Please add at least " + missing + " more.",
      "error"
    );
    issueEl.focus();
    return;
  }

  showMessage("Thank you! Your issue has been received.", "success");
  form.reset();
});

// Small helper that updates the message text and colour
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}
