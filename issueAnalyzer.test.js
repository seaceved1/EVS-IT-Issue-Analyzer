const test = require('node:test');
const assert = require('node:assert/strict');

const {
  classifyIssue,
  buildScreenshotDescription,
  ISSUE_CATEGORIES
} = require('./issueAnalyzer');

test('buildScreenshotDescription includes the screenshot context and user comment', () => {
  const description = buildScreenshotDescription('uploaded screenshot named login-error.png', 'The user cannot sign in after resetting the password.');

  assert.match(description, /login-error\.png/);
  assert.match(description, /cannot sign in after resetting the password/i);
  assert.match(description, /help IT understand the context/i);
});

test('classifyIssue maps common IT problems to an expected category', () => {
  assert.equal(
    classifyIssue('The employee cannot reach the VPN and the internet is offline.', 'The screenshot shows a Wi-Fi disconnected error and a browser warning.'),
    'Network/Connectivity'
  );

  assert.equal(
    classifyIssue('The application crashes when the user opens the dashboard.', 'The screenshot shows a blue screen with a popup error.'),
    'Software/Application Error'
  );

  assert.equal(
    classifyIssue('The display remains black after startup.', 'The screenshot shows a blank monitor screen with no visible apps.'),
    'Display/Visual'
  );
});

test('issue categories include several classes for IT triage', () => {
  const names = ISSUE_CATEGORIES.map((category) => category.name);

  assert.ok(names.includes('Network/Connectivity'));
  assert.ok(names.includes('Software/Application Error'));
  assert.ok(names.includes('Hardware/Peripheral'));
  assert.ok(names.includes('Display/Visual'));
});
