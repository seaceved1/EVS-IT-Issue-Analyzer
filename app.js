const screenshotInput = document.getElementById('screenshotInput');
const commentInput = document.getElementById('commentInput');
const analyzeButton = document.getElementById('analyzeButton');
const preview = document.getElementById('preview');
const resultSection = document.getElementById('resultSection');
const issueCategory = document.getElementById('issueCategory');
const issueDescription = document.getElementById('issueDescription');

const { classifyIssue, buildScreenshotDescription } = window.issueAnalyzer || window;

screenshotInput.addEventListener('change', (event) => {
  const [file] = event.target.files;

  if (!file) {
    preview.hidden = true;
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    preview.src = reader.result;
    preview.hidden = false;
  };

  reader.readAsDataURL(file);
});

analyzeButton.addEventListener('click', () => {
  const comment = commentInput.value;
  const screenshotSummary = screenshotInput.files && screenshotInput.files[0]
    ? `uploaded screenshot named ${screenshotInput.files[0].name}`
    : 'a screenshot provided by the user';

  const description = buildScreenshotDescription(screenshotSummary, comment);
  const category = classifyIssue(comment, description);

  issueCategory.textContent = category;
  issueDescription.textContent = description;
  resultSection.hidden = false;
});
