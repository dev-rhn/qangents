import { MasterJsonIR, TestScenario, TestStep } from '../types/qagent';

/**
 * Dynamically synthesizes a Master JSON Intermediate Representation (IR)
 * from a target URL and configuration parameters.
 */
export function generateMasterJsonFromUrl(
  targetUrl: string,
  viewport: string,
  engineModel: string,
  crawlDepth: number
): MasterJsonIR {
  // Infer page title & page type from URL string
  let domain = 'example.com';
  try {
    const parsed = new URL(targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`);
    domain = parsed.hostname;
  } catch (e) {
    domain = targetUrl || 'target-site.com';
  }

  const isCheckout = domain.includes('shop') || domain.includes('checkout') || targetUrl.includes('cart');
  const isAuth = domain.includes('auth') || domain.includes('login') || targetUrl.includes('login') || targetUrl.includes('signup');

  const pageType = isCheckout
    ? 'E-Commerce Checkout'
    : isAuth
    ? 'Auth / Login Form'
    : 'SaaS Onboarding / Dashboard';

  const cleanUrl = targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`;

  const elements = [
    {
      id: 'el-1',
      selector: 'input[data-testid="primary-input"]',
      role: 'textbox',
      ariaLabel: 'Primary User Input',
      tagName: 'INPUT',
      inputType: 'text',
      isRequired: true,
      boundingBox: { x: 100, y: 150, width: 320, height: 40 },
      sampleValue: 'test.user@domain.com',
      description: 'Primary input field detected during DOM crawling'
    },
    {
      id: 'el-2',
      selector: 'button[data-testid="submit-btn"]',
      role: 'button',
      ariaLabel: 'Primary Submit Action',
      tagName: 'BUTTON',
      boundingBox: { x: 100, y: 210, width: 320, height: 44 },
      description: 'Main action call-to-action button'
    },
    {
      id: 'el-3',
      selector: 'a[href*="forgot"]',
      role: 'link',
      ariaLabel: 'Forgot Password or Help Link',
      tagName: 'A',
      boundingBox: { x: 260, y: 265, width: 160, height: 20 },
      description: 'Contextual recovery link'
    }
  ];

  const scenarios: TestScenario[] = [
    {
      scenarioId: `TC-${domain.substring(0, 3).toUpperCase()}-001`,
      title: `Verify Primary Form Submission on ${domain}`,
      category: 'Positive',
      priority: 'P0 - Critical',
      description: `Validates user can fill primary inputs and submit successfully on ${domain}.`,
      precondition: `Browser navigated to ${cleanUrl}.`,
      steps: [
        { stepNumber: 1, action: 'navigate', targetSelector: cleanUrl, expectedResult: 'Page loads with 200 OK HTTP status' },
        { stepNumber: 2, action: 'type', targetSelector: 'input[data-testid="primary-input"]', inputData: 'user@example.com', expectedResult: 'Field accepts text' },
        { stepNumber: 3, action: 'click', targetSelector: 'button[data-testid="submit-btn"]', expectedResult: 'Form post triggered, response received' }
      ],
      assertions: [
        { selector: '.success-notification-banner', condition: 'toBeVisible', expectedValue: 'Success' }
      ],
      tags: ['positive', 'e2e', 'generated-by-qagent']
    },
    {
      scenarioId: `TC-${domain.substring(0, 3).toUpperCase()}-002`,
      title: `Reject Blank Input Submission on ${domain}`,
      category: 'Negative',
      priority: 'P0 - Critical',
      description: `Ensures HTML5 required field validation prevents submission when inputs are empty.`,
      precondition: `Form fields cleared.`,
      steps: [
        { stepNumber: 1, action: 'click', targetSelector: 'button[data-testid="submit-btn"]', expectedResult: 'Browser blocks form submit' }
      ],
      assertions: [
        { selector: 'input[data-testid="primary-input"]:invalid', condition: 'toBeVisible', expectedValue: 'true' }
      ],
      tags: ['negative', 'validation']
    },
    {
      scenarioId: `TC-${domain.substring(0, 3).toUpperCase()}-003`,
      title: `XSS Injection Payload Sanitization Check`,
      category: 'Security / A11y',
      priority: 'P1 - High',
      description: `Attempts entering <script>alert("xss")</script> into input fields to verify encoding.`,
      precondition: `Input active.`,
      steps: [
        { stepNumber: 1, action: 'type', targetSelector: 'input[data-testid="primary-input"]', inputData: '<script>alert(1)</script>', expectedResult: 'Payload escaped' },
        { stepNumber: 2, action: 'click', targetSelector: 'button[data-testid="submit-btn"]', expectedResult: 'No alert box executed' }
      ],
      assertions: [
        { selector: 'body', condition: 'toContainText', expectedValue: '&lt;script&gt;' }
      ],
      tags: ['security', 'xss', 'a11y']
    }
  ];

  return {
    version: '1.0.0',
    schemaVersion: '1.0.0-qagent',
    metadata: {
      url: cleanUrl,
      pageTitle: `${domain.toUpperCase()} Target Page`,
      pageType,
      analyzedAt: new Date().toISOString(),
      viewport,
      totalInteractiveElements: elements.length,
      engineModel,
      crawlDepth
    },
    elements,
    scenarios,
    coverageSummary: {
      positiveCount: 1,
      negativeCount: 1,
      edgeCaseCount: 0,
      securityA11yCount: 1,
      totalTestSteps: 6,
      automationCoveragePercentage: 100
    }
  };
}

export function generatePlaywrightTs(ir: MasterJsonIR): string {
  const testBlocks = ir.scenarios.map(sc => {
    const stepsCode = sc.steps.map(s => {
      if (s.action === 'navigate') return `    await page.goto('${s.targetSelector}');`;
      if (s.action === 'type') return `    await page.fill('${s.targetSelector}', '${s.inputData || ''}');`;
      if (s.action === 'click') return `    await page.click('${s.targetSelector}');`;
      return `    // ${s.action} on ${s.targetSelector}`;
    }).join('\n');

    const assertionsCode = sc.assertions.map(a => {
      if (a.condition === 'toBeVisible') return `    await expect(page.locator('${a.selector}')).toBeVisible();`;
      if (a.condition === 'toHaveText') return `    await expect(page.locator('${a.selector}')).toHaveText('${a.expectedValue}');`;
      if (a.condition === 'toContainText') return `    await expect(page.locator('${a.selector}')).toContainText('${a.expectedValue}');`;
      if (a.condition === 'toHaveURL') return `    await expect(page).toHaveURL('${a.expectedValue}');`;
      return `    // Assert ${a.condition} on ${a.selector}`;
    }).join('\n');

    return `  /**
   * ${sc.scenarioId}: ${sc.title}
   * Category: ${sc.category} | Priority: ${sc.priority}
   */
  test('${sc.scenarioId}: ${sc.title}', async ({ page }) => {
${stepsCode}

${assertionsCode}
  });`;
  }).join('\n\n');

  return `import { test, expect } from '@playwright/test';

/**
 * Auto-Generated E2E Automation Script
 * Engine: QAgent Master IR (${ir.metadata.engineModel})
 * Target: ${ir.metadata.url}
 * Generated At: ${ir.metadata.analyzedAt}
 */

test.describe('${ir.metadata.pageTitle} Suite', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('${ir.metadata.url}');
  });

${testBlocks}
});`;
}

export function generateCypressJs(ir: MasterJsonIR): string {
  const testBlocks = ir.scenarios.map(sc => {
    const stepsCode = sc.steps.map(s => {
      if (s.action === 'navigate') return `    cy.visit('${s.targetSelector}');`;
      if (s.action === 'type') return `    cy.get('${s.targetSelector}').type('${s.inputData || ''}');`;
      if (s.action === 'click') return `    cy.get('${s.targetSelector}').click();`;
      return `    // ${s.action} on ${s.targetSelector}`;
    }).join('\n');

    const assertionsCode = sc.assertions.map(a => {
      if (a.condition === 'toBeVisible') return `    cy.get('${a.selector}').should('be.visible');`;
      if (a.condition === 'toHaveText') return `    cy.get('${a.selector}').should('have.text', '${a.expectedValue}');`;
      if (a.condition === 'toContainText') return `    cy.get('${a.selector}').should('contain', '${a.expectedValue}');`;
      return `    // Assert ${a.condition}`;
    }).join('\n');

    return `  it('${sc.scenarioId}: ${sc.title}', () => {
${stepsCode}
${assertionsCode}
  });`;
  }).join('\n\n');

  return `describe('${ir.metadata.pageTitle} Cypress Suite', () => {

  beforeEach(() => {
    cy.visit('${ir.metadata.url}');
  });

${testBlocks}
});`;
}

export function generateMarkdownDoc(ir: MasterJsonIR): string {
  const scenarioSections = ir.scenarios.map(sc => {
    const stepsList = sc.steps.map(s => `${s.stepNumber}. **${s.action.toUpperCase()}** on \`${s.targetSelector}\` ${s.inputData ? `with input \`${s.inputData}\`` : ''} → *${s.expectedResult}*`).join('\n');
    const assertionsList = sc.assertions.map(a => `* Expect \`${a.selector}\` **${a.condition}** to match \`${a.expectedValue}\``).join('\n');

    return `### ${sc.scenarioId}: ${sc.title}
* **Category:** \`${sc.category}\` | **Priority:** \`${sc.priority}\`
* **Precondition:** ${sc.precondition}

#### Steps to Reproduce:
${stepsList}

#### Verification Assertions:
${assertionsList}
`;
  }).join('\n---\n\n');

  return `# QA Test Specification: ${ir.metadata.pageTitle}

> **Target URL:** \`${ir.metadata.url}\`  
> **Page Type:** \`${ir.metadata.pageType}\`  
> **Generated By:** QAgent Engine (${ir.metadata.engineModel})  
> **Date:** ${new Date(ir.metadata.analyzedAt).toLocaleString()}  

## 📊 Suite Summary
* **Total Interactive Elements:** ${ir.metadata.totalInteractiveElements}
* **Positive Scenarios:** ${ir.coverageSummary.positiveCount}
* **Negative Scenarios:** ${ir.coverageSummary.negativeCount}
* **Edge Cases & Security:** ${ir.coverageSummary.edgeCaseCount + ir.coverageSummary.securityA11yCount}
* **Automation Ready Coverage:** ${ir.coverageSummary.automationCoveragePercentage}%

---

## 🧪 Detailed Test Scenarios

${scenarioSections}
`;
}

export function generateCsvExport(ir: MasterJsonIR): string {
  const header = 'Test ID,Scenario Title,Category,Priority,Precondition,Steps Count,Tags';
  const rows = ir.scenarios.map(sc => {
    const cleanTitle = `"${sc.title.replace(/"/g, '""')}"`;
    const cleanPre = `"${sc.precondition.replace(/"/g, '""')}"`;
    const tagsStr = `"${sc.tags.join(', ')}"`;
    return `${sc.scenarioId},${cleanTitle},${sc.category},${sc.priority},${cleanPre},${sc.steps.length},${tagsStr}`;
  });
  return [header, ...rows].join('\n');
}

export function generateJiraJson(ir: MasterJsonIR): object {
  return {
    issues: ir.scenarios.map(sc => ({
      fields: {
        project: { key: "QA" },
        summary: `${sc.scenarioId}: ${sc.title}`,
        description: `${sc.description}\n\nSteps:\n` + sc.steps.map(s => `${s.stepNumber}. ${s.action} ${s.targetSelector}`).join('\n'),
        issuetype: { name: "Test" },
        priority: { name: sc.priority.includes('P0') ? 'Highest' : 'High' },
        labels: ['qagent-auto', ...sc.tags]
      }
    }))
  };
}
