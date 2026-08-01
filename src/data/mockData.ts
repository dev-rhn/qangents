import { MasterJsonIR, SavedScan } from '../types/qagent';

export interface SamplePreset {
  id: string;
  name: string;
  url: string;
  category: string;
  badge: string;
  description: string;
  masterJson: MasterJsonIR;
  playwrightCode: string;
  cypressCode: string;
  markdownDoc: string;
  jiraJson: object;
  csvData: string;
  visualSnapshot: {
    heroTitle: string;
    bgGradient: string;
    mockPageMarkup: string;
  };
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'ecommerce-checkout',
    name: 'Acme Store Checkout Flow',
    url: 'https://checkout.acme-shop.io/cart/checkout',
    category: 'E-Commerce',
    badge: 'High Value E2E',
    description: 'Multi-step payment flow with promo codes, address validation, and Stripe credit card iframe.',
    masterJson: {
      version: '1.0.0',
      schemaVersion: '1.0.0-qagent',
      metadata: {
        url: 'https://checkout.acme-shop.io/cart/checkout',
        pageTitle: 'Acme Express Checkout & Payment',
        pageType: 'E-Commerce Checkout',
        analyzedAt: new Date().toISOString(),
        viewport: 'Desktop (1920x1080)',
        totalInteractiveElements: 14,
        engineModel: 'Gemma-2-9b-IT',
        crawlDepth: 2,
      },
      elements: [
        {
          id: 'el-email',
          selector: 'input[data-testid="customer-email"]',
          role: 'textbox',
          ariaLabel: 'Customer Email Address',
          tagName: 'INPUT',
          inputType: 'email',
          isRequired: true,
          boundingBox: { x: 120, y: 180, width: 340, height: 42 },
          sampleValue: 'qa.tester@acme-store.com',
          description: 'Primary customer contact email input box'
        },
        {
          id: 'el-address',
          selector: 'input[name="shippingAddress"]',
          role: 'textbox',
          ariaLabel: 'Street Address',
          tagName: 'INPUT',
          isRequired: true,
          boundingBox: { x: 120, y: 240, width: 340, height: 42 },
          sampleValue: '742 Evergreen Terrace, Springfield',
          description: 'Shipping destination address line 1'
        },
        {
          id: 'el-card-num',
          selector: 'iframe[title="Secure card number frame"] input[name="cardnumber"]',
          role: 'textbox',
          ariaLabel: 'Credit Card Number',
          tagName: 'INPUT',
          isRequired: true,
          boundingBox: { x: 120, y: 310, width: 340, height: 42 },
          sampleValue: '4242••••••••4242',
          description: 'Stripe embedded secure credit card input'
        },
        {
          id: 'el-promo-code',
          selector: 'input[data-testid="promo-input"]',
          role: 'textbox',
          ariaLabel: 'Discount Promo Code',
          tagName: 'INPUT',
          isRequired: false,
          boundingBox: { x: 500, y: 180, width: 200, height: 38 },
          sampleValue: 'SUMMER2026',
          description: 'Optional coupon code input'
        },
        {
          id: 'el-promo-btn',
          selector: 'button[data-testid="apply-promo-btn"]',
          role: 'button',
          ariaLabel: 'Apply Discount',
          tagName: 'BUTTON',
          boundingBox: { x: 710, y: 180, width: 90, height: 38 },
          description: 'Triggers discount code validation request'
        },
        {
          id: 'el-submit-order',
          selector: 'button[data-testid="place-order-btn"]',
          role: 'button',
          ariaLabel: 'Place Order ($149.99)',
          tagName: 'BUTTON',
          boundingBox: { x: 120, y: 410, width: 340, height: 50 },
          description: 'Final order submission call-to-action'
        }
      ],
      scenarios: [
        {
          scenarioId: 'TC-CHK-001',
          title: 'Complete Successful Order with Valid Credit Card & Promo Code',
          category: 'Positive',
          priority: 'P0 - Critical',
          description: 'Verifies customer can input shipping details, apply 20% discount code SUMMER2026, and successfully submit order.',
          precondition: 'Cart contains 2 items ($187.49 total balance).',
          steps: [
            { stepNumber: 1, action: 'navigate', targetSelector: 'https://checkout.acme-shop.io/cart/checkout', expectedResult: 'Checkout page loads with cart summary sidebar' },
            { stepNumber: 2, action: 'type', targetSelector: 'input[data-testid="customer-email"]', inputData: 'qa.tester@acme-store.com', expectedResult: 'Email is populated in field' },
            { stepNumber: 3, action: 'type', targetSelector: 'input[name="shippingAddress"]', inputData: '742 Evergreen Terrace', expectedResult: 'Address autocomplete suggestions appear' },
            { stepNumber: 4, action: 'type', targetSelector: 'input[data-testid="promo-input"]', inputData: 'SUMMER2026', expectedResult: 'Promo code string accepted' },
            { stepNumber: 5, action: 'click', targetSelector: 'button[data-testid="apply-promo-btn"]', expectedResult: 'Subtotal updates with $37.50 discount line item' },
            { stepNumber: 6, action: 'type', targetSelector: 'iframe[title="Secure card number frame"] input[name="cardnumber"]', inputData: '4242424242424242', expectedResult: 'Visa card icon highlights in green' },
            { stepNumber: 7, action: 'click', targetSelector: 'button[data-testid="place-order-btn"]', expectedResult: 'Order confirmation page displays order ID #ACM-88912' }
          ],
          assertions: [
            { selector: '.discount-applied-badge', condition: 'toBeVisible', expectedValue: '-$37.50 (SUMMER2026)' },
            { selector: 'h1.confirmation-title', condition: 'toHaveText', expectedValue: 'Thank you for your order!' }
          ],
          tags: ['checkout', 'payment', 'p0', 'e2e']
        },
        {
          scenarioId: 'TC-CHK-002',
          title: 'Prevent Checkout Submission with Invalid Credit Card Number',
          category: 'Negative',
          priority: 'P0 - Critical',
          description: 'Validates error message display when customer enters a declined test card number.',
          precondition: 'Checkout form filled with valid customer shipping address.',
          steps: [
            { stepNumber: 1, action: 'type', targetSelector: 'input[data-testid="customer-email"]', inputData: 'invalid.card@test.com', expectedResult: 'Email populated' },
            { stepNumber: 2, action: 'type', targetSelector: 'iframe[title="Secure card number frame"] input[name="cardnumber"]', inputData: '4000000000000002', expectedResult: 'Card frame captures input' },
            { stepNumber: 3, action: 'click', targetSelector: 'button[data-testid="place-order-btn"]', expectedResult: 'Payment error banner triggers' }
          ],
          assertions: [
            { selector: '.payment-error-alert', condition: 'toHaveText', expectedValue: 'Your card was declined. Please check details or try another card.' },
            { selector: 'button[data-testid="place-order-btn"]', condition: 'toBeEnabled', expectedValue: 'true' }
          ],
          tags: ['checkout', 'negative', 'validation']
        },
        {
          scenarioId: 'TC-CHK-003',
          title: 'Handling Expired Promo Code Gracefully Without Page Crash',
          category: 'Edge Case',
          priority: 'P2 - Medium',
          description: 'Tests behavior when customer attempts applying an expired coupon string EXPIRED2024.',
          precondition: 'Active shopping cart.',
          steps: [
            { stepNumber: 1, action: 'type', targetSelector: 'input[data-testid="promo-input"]', inputData: 'EXPIRED2024', expectedResult: 'Text entered' },
            { stepNumber: 2, action: 'click', targetSelector: 'button[data-testid="apply-promo-btn"]', expectedResult: 'Inline warning tooltip appears' }
          ],
          assertions: [
            { selector: '#promo-error-text', condition: 'toHaveText', expectedValue: 'This promo code expired on Dec 31, 2024.' },
            { selector: '.cart-total', condition: 'toHaveText', expectedValue: '$187.49' }
          ],
          tags: ['promo', 'edge-case', 'validation']
        },
        {
          scenarioId: 'TC-CHK-004',
          title: 'Ensure Payment Field Frame Enforces HTTPS & Anti-XSS Sanitization',
          category: 'Security / A11y',
          priority: 'P1 - High',
          description: 'Checks iframe sandbox attributes and verifies ARIA labels on all order input elements.',
          precondition: 'DevTools inspection mode enabled.',
          steps: [
            { stepNumber: 1, action: 'check', targetSelector: 'iframe[title="Secure card number frame"]', expectedResult: 'Frame sandbox attribute contains allow-scripts allow-same-origin' }
          ],
          assertions: [
            { selector: 'button[data-testid="place-order-btn"]', condition: 'toHaveText', expectedValue: 'Place Order ($149.99)' }
          ],
          tags: ['security', 'a11y', 'compliance']
        }
      ],
      coverageSummary: {
        positiveCount: 1,
        negativeCount: 1,
        edgeCaseCount: 1,
        securityA11yCount: 1,
        totalTestSteps: 13,
        automationCoveragePercentage: 100
      }
    },
    playwrightCode: `import { test, expect } from '@playwright/test';

/**
 * Auto-generated by QAgent (Gemma-2-9b Master IR Engine)
 * Target: Acme Store Checkout Flow
 * Date: ${new Date().toLocaleDateString()}
 */

test.describe('Acme Store Checkout Suite [E2E]', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://checkout.acme-shop.io/cart/checkout');
    await expect(page).toHaveTitle(/Acme Express Checkout/);
  });

  test('TC-CHK-001: Complete Successful Order with Promo Code', async ({ page }) => {
    // Fill customer email & shipping
    await page.fill('input[data-testid="customer-email"]', 'qa.tester@acme-store.com');
    await page.fill('input[name="shippingAddress"]', '742 Evergreen Terrace');
    
    // Apply promo code SUMMER2026
    await page.fill('input[data-testid="promo-input"]', 'SUMMER2026');
    await page.click('button[data-testid="apply-promo-btn"]');
    
    // Verify discount pill
    const discountBadge = page.locator('.discount-applied-badge');
    await expect(discountBadge).toBeVisible();
    await expect(discountBadge).toContainText('-$37.50');

    // Fill Payment Details inside Stripe Frame
    const cardFrame = page.frameLocator('iframe[title="Secure card number frame"]');
    await cardFrame.locator('input[name="cardnumber"]').fill('4242424242424242');

    // Submit order
    await page.click('button[data-testid="place-order-btn"]');

    // Assert order confirmation
    const confirmation = page.locator('h1.confirmation-title');
    await expect(confirmation).toHaveText('Thank you for your order!');
  });

  test('TC-CHK-002: Prevent Submission on Invalid Credit Card', async ({ page }) => {
    await page.fill('input[data-testid="customer-email"]', 'invalid.card@test.com');
    
    const cardFrame = page.frameLocator('iframe[title="Secure card number frame"]');
    await cardFrame.locator('input[name="cardnumber"]').fill('4000000000000002');
    
    await page.click('button[data-testid="place-order-btn"]');

    const errorAlert = page.locator('.payment-error-alert');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText('Your card was declined');
  });

  test('TC-CHK-003: Gracefully Handle Expired Promo Code', async ({ page }) => {
    await page.fill('input[data-testid="promo-input"]', 'EXPIRED2024');
    await page.click('button[data-testid="apply-promo-btn"]');

    const promoError = page.locator('#promo-error-text');
    await expect(promoError).toHaveText('This promo code expired on Dec 31, 2024.');
  });
});`,
    cypressCode: `describe('Acme Store Checkout Suite [Cypress E2E]', () => {

  beforeEach(() => {
    cy.visit('https://checkout.acme-shop.io/cart/checkout');
  });

  it('TC-CHK-001: Complete Successful Order with Promo Code', () => {
    cy.get('input[data-testid="customer-email"]').type('qa.tester@acme-store.com');
    cy.get('input[name="shippingAddress"]').type('742 Evergreen Terrace');
    
    cy.get('input[data-testid="promo-input"]').type('SUMMER2026');
    cy.get('button[data-testid="apply-promo-btn"]').click();

    cy.get('.discount-applied-badge')
      .should('be.visible')
      .and('contain', '-$37.50');

    // Access Payment Frame
    cy.get('iframe[title="Secure card number frame"]')
      .its('0.contentDocument.body').should('not.be.empty')
      .then(cy.wrap)
      .find('input[name="cardnumber"]')
      .type('4242424242424242');

    cy.get('button[data-testid="place-order-btn"]').click();
    cy.get('h1.confirmation-title').should('have.text', 'Thank you for your order!');
  });

  it('TC-CHK-002: Prevent Submission on Invalid Credit Card', () => {
    cy.get('input[data-testid="customer-email"]').type('invalid.card@test.com');
    cy.get('button[data-testid="place-order-btn"]').click();
    cy.get('.payment-error-alert').should('contain', 'Your card was declined');
  });
});`,
    markdownDoc: `# QA Test Suite Documentation: Acme Store Checkout

> **Generated by:** QAgent AI Master Engine  
> **Target URL:** \`https://checkout.acme-shop.io/cart/checkout\`  
> **Date:** ${new Date().toISOString().split('T')[0]}  
> **Total Scenarios:** 4  

---

## 📋 Test Scenario Breakdown

### 1. TC-CHK-001: Complete Successful Order with Valid Credit Card & Promo Code
* **Category:** Positive | **Priority:** P0 - Critical
* **Precondition:** Cart contains 2 items ($187.49 total balance).

#### Execution Steps:
1. Navigate to \`https://checkout.acme-shop.io/cart/checkout\`
2. Type \`qa.tester@acme-store.com\` into \`input[data-testid="customer-email"]\`
3. Type \`742 Evergreen Terrace\` into \`input[name="shippingAddress"]\`
4. Type \`SUMMER2026\` into \`input[data-testid="promo-input"]\`
5. Click \`button[data-testid="apply-promo-btn"]\`
6. Type \`4242424242424242\` into card frame input
7. Click \`button[data-testid="place-order-btn"]\`

#### Expected Assertions:
* \`.discount-applied-badge\` is visible and contains \`-$37.50 (SUMMER2026)\`
* \`h1.confirmation-title\` equals \`Thank you for your order!\`

---

### 2. TC-CHK-002: Prevent Checkout Submission with Invalid Credit Card Number
* **Category:** Negative | **Priority:** P0 - Critical
* **Expected Result:** \`.payment-error-alert\` contains \`Your card was declined. Please check details or try another card.\``,
    jiraJson: {
      "issues": [
        {
          "fields": {
            "project": { "key": "QA" },
            "summary": "TC-CHK-001: Complete Successful Order with Valid Credit Card & Promo Code",
            "description": "Verifies customer can input shipping details, apply 20% discount code SUMMER2026, and successfully submit order.",
            "issuetype": { "name": "Test" },
            "priority": { "name": "Highest" },
            "labels": ["qagent-auto", "e2e", "playwright"]
          }
        },
        {
          "fields": {
            "project": { "key": "QA" },
            "summary": "TC-CHK-002: Prevent Checkout Submission with Invalid Credit Card Number",
            "description": "Validates error message display when customer enters a declined test card number.",
            "issuetype": { "name": "Test" },
            "priority": { "name": "Highest" },
            "labels": ["qagent-auto", "negative-test"]
          }
        }
      ]
    },
    csvData: `Test ID,Scenario Title,Category,Priority,Steps Count,Selectors
TC-CHK-001,Complete Successful Order with Valid Credit Card & Promo Code,Positive,P0 - Critical,7,"input[data-testid=""customer-email""], button[data-testid=""place-order-btn""]"
TC-CHK-002,Prevent Checkout Submission with Invalid Credit Card Number,Negative,P0 - Critical,3,"iframe cardnumber, .payment-error-alert"
TC-CHK-003,Handling Expired Promo Code Gracefully Without Page Crash,Edge Case,P2 - Medium,2,"input[data-testid=""promo-input""], #promo-error-text"
TC-CHK-004,Ensure Payment Field Frame Enforces HTTPS & Anti-XSS Sanitization,Security / A11y,P1 - High,1,"iframe[title=""Secure card number frame""]"`,
    visualSnapshot: {
      heroTitle: 'Acme Store Checkout Engine',
      bgGradient: 'from-orange-500/10 to-amber-500/10',
      mockPageMarkup: 'checkout-preview'
    }
  },
  {
    id: 'saas-auth-login',
    name: 'DevFlow SaaS Authentication & SSO',
    url: 'https://app.devflow.io/login',
    category: 'Auth & Security',
    badge: 'Security Focus',
    description: 'Multi-factor authentication form with Google OAuth button, magic link fallback, and password visibility toggle.',
    masterJson: {
      version: '1.0.0',
      schemaVersion: '1.0.0-qagent',
      metadata: {
        url: 'https://app.devflow.io/login',
        pageTitle: 'DevFlow - Developer Portal Login',
        pageType: 'Auth / Login Form',
        analyzedAt: new Date().toISOString(),
        viewport: 'Desktop (1920x1080)',
        totalInteractiveElements: 8,
        engineModel: 'Gemma-2-9b-IT',
        crawlDepth: 1,
      },
      elements: [
        {
          id: 'el-login-email',
          selector: 'input#email-input',
          role: 'textbox',
          ariaLabel: 'Work Email Address',
          tagName: 'INPUT',
          inputType: 'email',
          isRequired: true,
          boundingBox: { x: 100, y: 150, width: 320, height: 40 },
          sampleValue: 'alex.developer@devflow.io',
          description: 'Developer work email input field'
        },
        {
          id: 'el-login-pass',
          selector: 'input#password-input',
          role: 'textbox',
          ariaLabel: 'Account Password',
          tagName: 'INPUT',
          inputType: 'password',
          isRequired: true,
          boundingBox: { x: 100, y: 210, width: 320, height: 40 },
          description: 'Account password input with inline hide/show button'
        },
        {
          id: 'el-toggle-pass',
          selector: 'button.toggle-password-visibility',
          role: 'button',
          ariaLabel: 'Show Password',
          tagName: 'BUTTON',
          boundingBox: { x: 380, y: 218, width: 30, height: 24 },
          description: 'Eye icon button toggling password plain text visibility'
        },
        {
          id: 'el-submit-login',
          selector: 'button[type="submit"].btn-primary-auth',
          role: 'button',
          ariaLabel: 'Sign In to Workspace',
          tagName: 'BUTTON',
          boundingBox: { x: 100, y: 280, width: 320, height: 44 },
          description: 'Triggers authentication token verification'
        },
        {
          id: 'el-google-sso',
          selector: 'button#google-sso-btn',
          role: 'button',
          ariaLabel: 'Sign in with Google',
          tagName: 'BUTTON',
          boundingBox: { x: 100, y: 340, width: 320, height: 44 },
          description: 'OAuth 2.0 Google Workspace single sign-on redirect'
        }
      ],
      scenarios: [
        {
          scenarioId: 'TC-AUTH-001',
          title: 'Successful Login with Valid Credentials Redirects to /dashboard',
          category: 'Positive',
          priority: 'P0 - Critical',
          description: 'Verifies user can authenticate with valid email and password, establishing session JWT token.',
          precondition: 'User user@devflow.io is registered with verified email.',
          steps: [
            { stepNumber: 1, action: 'navigate', targetSelector: 'https://app.devflow.io/login', expectedResult: 'Login form renders with focus on email field' },
            { stepNumber: 2, action: 'type', targetSelector: 'input#email-input', inputData: 'user@devflow.io', expectedResult: 'Email populated' },
            { stepNumber: 3, action: 'type', targetSelector: 'input#password-input', inputData: 'SecureP@ss2026!', expectedResult: 'Password masked' },
            { stepNumber: 4, action: 'click', targetSelector: 'button[type="submit"].btn-primary-auth', expectedResult: 'HTTP 200 POST /api/auth response received' }
          ],
          assertions: [
            { selector: 'window.location.href', condition: 'toHaveURL', expectedValue: 'https://app.devflow.io/dashboard' },
            { selector: '.user-avatar-menu', condition: 'toBeVisible', expectedValue: 'true' }
          ],
          tags: ['auth', 'login', 'p0', 'security']
        },
        {
          scenarioId: 'TC-AUTH-002',
          title: 'Display Field Validation Alert on Incorrect Password',
          category: 'Negative',
          priority: 'P0 - Critical',
          description: 'Ensures security message displays on 401 Unauthorized response without revealing account existence.',
          precondition: 'Valid email registered.',
          steps: [
            { stepNumber: 1, action: 'type', targetSelector: 'input#email-input', inputData: 'user@devflow.io', expectedResult: 'Email typed' },
            { stepNumber: 2, action: 'type', targetSelector: 'input#password-input', inputData: 'WrongPassword123', expectedResult: 'Password typed' },
            { stepNumber: 3, action: 'click', targetSelector: 'button[type="submit"].btn-primary-auth', expectedResult: '401 response captured' }
          ],
          assertions: [
            { selector: '.toast-error-message', condition: 'toHaveText', expectedValue: 'Invalid credentials. Please check your email or password.' }
          ],
          tags: ['auth', 'negative', 'validation']
        }
      ],
      coverageSummary: {
        positiveCount: 1,
        negativeCount: 1,
        edgeCaseCount: 0,
        securityA11yCount: 0,
        totalTestSteps: 7,
        automationCoveragePercentage: 100
      }
    },
    playwrightCode: `import { test, expect } from '@playwright/test';

test.describe('DevFlow Auth Suite', () => {
  test('TC-AUTH-001: Successful Login Redirect', async ({ page }) => {
    await page.goto('https://app.devflow.io/login');
    await page.fill('input#email-input', 'user@devflow.io');
    await page.fill('input#password-input', 'SecureP@ss2026!');
    await page.click('button[type="submit"].btn-primary-auth');

    await expect(page).toHaveURL('https://app.devflow.io/dashboard');
    await expect(page.locator('.user-avatar-menu')).toBeVisible();
  });
});`,
    cypressCode: `describe('DevFlow Auth Suite [Cypress]', () => {
  it('TC-AUTH-001: Successful Login Redirect', () => {
    cy.visit('https://app.devflow.io/login');
    cy.get('input#email-input').type('user@devflow.io');
    cy.get('input#password-input').type('SecureP@ss2026!');
    cy.get('button[type="submit"].btn-primary-auth').click();
    cy.url().should('include', '/dashboard');
  });
});`,
    markdownDoc: `# QA Documentation: DevFlow Auth

> Target: \`https://app.devflow.io/login\`

## Test Cases
1. **TC-AUTH-001**: Successful Login Redirect
2. **TC-AUTH-002**: Invalid Password Validation Banner`,
    jiraJson: {
      "issues": [
        {
          "fields": {
            "summary": "TC-AUTH-001: Successful Login Redirect",
            "issuetype": { "name": "Test" }
          }
        }
      ]
    },
    csvData: `Test ID,Scenario Title,Category
TC-AUTH-001,Successful Login Redirect,Positive
TC-AUTH-002,Display Validation Alert on Wrong Password,Negative`,
    visualSnapshot: {
      heroTitle: 'DevFlow Developer Portal',
      bgGradient: 'from-blue-500/10 to-indigo-500/10',
      mockPageMarkup: 'auth-preview'
    }
  }
];

export const INITIAL_SAVED_SCANS: SavedScan[] = [
  {
    id: 'scan-8812',
    url: 'https://checkout.acme-shop.io/cart/checkout',
    title: 'Acme Express Checkout & Payment',
    pageType: 'E-Commerce Checkout',
    timestamp: '10 minutes ago',
    testCount: 4,
    coverage: 100,
    masterJson: SAMPLE_PRESETS[0].masterJson,
    status: 'Completed'
  },
  {
    id: 'scan-8811',
    url: 'https://app.devflow.io/login',
    title: 'DevFlow - Developer Portal Login',
    pageType: 'Auth / Login Form',
    timestamp: '2 hours ago',
    testCount: 2,
    coverage: 100,
    masterJson: SAMPLE_PRESETS[1].masterJson,
    status: 'Completed'
  }
];
