(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }

  if (root) {
    root.issueAnalyzer = api;
    root.ISSUE_CATEGORIES = api.ISSUE_CATEGORIES;
    root.classifyIssue = api.classifyIssue;
    root.buildScreenshotDescription = api.buildScreenshotDescription;
    root.normalizeText = api.normalizeText;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const ISSUE_CATEGORIES = [
    {
      name: 'Network/Connectivity',
      keywords: ['wifi', 'network', 'offline', 'internet', 'connection', 'vpn', 'dns', 'latency', 'timeout', 'server unavailable', 'signal', 'router', 'packet loss']
    },
    {
      name: 'Software/Application Error',
      keywords: ['crash', 'error', 'application', 'app', 'exception', 'failed', 'freeze', 'hang', 'unresponsive', 'not responding', 'bug', 'blue screen', 'popup', 'dialog']
    },
    {
      name: 'Login/Auth',
      keywords: ['login', 'password', 'auth', 'authentication', 'credential', 'locked out', 'permission', 'access denied', 'token', 'session']
    },
    {
      name: 'Hardware/Peripheral',
      keywords: ['printer', 'keyboard', 'monitor', 'mouse', 'device', 'scanner', 'usb', 'port', 'printer offline', 'peripheral', 'hardware', 'dongle']
    },
    {
      name: 'Performance/Slow Response',
      keywords: ['slow', 'lag', 'performance', 'delay', 'stuck', 'running slow', 'takes forever', 'high cpu', 'hung', 'sluggish']
    },
    {
      name: 'Security/Access',
      keywords: ['security', 'blocked', 'warning', 'malware', 'virus', 'suspicious', 'access denied', 'firewall', 'certificate', 'unsafe']
    },
    {
      name: 'Display/Visual',
      keywords: ['screen', 'display', 'blank', 'dark', 'flicker', 'resolution', 'stretched', 'blur', 'graphics', 'visual', 'zoom']
    }
  ];

  function normalizeText(value = '') {
    return String(value).trim().toLowerCase();
  }

  function buildScreenshotDescription(screenshotSummary = '', comment = '') {
    const safeComment = comment && comment.trim() ? comment.trim() : 'No extra comment was supplied.';
    const safeSummary = screenshotSummary && screenshotSummary.trim() ? screenshotSummary.trim() : 'The screenshot shows a device or application issue.';

    return `The screenshot appears to show ${safeSummary.toLowerCase()}. The supplied comment clarifies that: ${safeComment} This should help IT understand the context of the problem and determine the right next step.`;
  }

  function classifyIssue(comment = '', screenshotDescription = '') {
    const combinedText = normalizeText(`${comment} ${screenshotDescription}`);

    let bestMatch = {
      name: 'Other',
      score: 0
    };

    for (const category of ISSUE_CATEGORIES) {
      let score = 0;

      for (const keyword of category.keywords) {
        if (combinedText.includes(normalizeText(keyword))) {
          score += 1;
        }
      }

      if (score > bestMatch.score) {
        bestMatch = {
          name: category.name,
          score
        };
      }
    }

    return bestMatch.name;
  }

  return {
    ISSUE_CATEGORIES,
    classifyIssue,
    buildScreenshotDescription,
    normalizeText
  };
});
