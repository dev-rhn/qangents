export type TestCategory = 'Positive' | 'Negative' | 'Edge Case' | 'Security / A11y';
export type PriorityLevel = 'P0 - Critical' | 'P1 - High' | 'P2 - Medium' | 'P3 - Low';
export type PageType = 'Auth / Login Form' | 'E-Commerce Checkout' | 'SaaS Onboarding / Dashboard' | 'Settings & API Configuration' | 'Data Table & Search Portal';

export interface InteractiveElement {
  id: string;
  selector: string;
  role: string;
  ariaLabel: string;
  tagName: string;
  inputType?: string;
  isRequired?: boolean;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  sampleValue?: string;
  description: string;
}

export interface TestStep {
  stepNumber: number;
  action: 'click' | 'type' | 'select' | 'navigate' | 'check' | 'hover' | 'wait_for_selector';
  targetSelector: string;
  targetRole?: string;
  inputData?: string;
  expectedResult: string;
}

export interface TestAssertion {
  selector: string;
  condition: 'toBeVisible' | 'toHaveText' | 'toContainText' | 'toHaveURL' | 'toBeDisabled' | 'toBeEnabled' | 'toHaveValue';
  expectedValue: string;
}

export interface TestScenario {
  scenarioId: string;
  title: string;
  category: TestCategory;
  priority: PriorityLevel;
  description: string;
  precondition: string;
  steps: TestStep[];
  assertions: TestAssertion[];
  tags: string[];
  elementId?: string;
}

export interface MasterJsonIR {
  version: string;
  schemaVersion: '1.0.0-qagent';
  metadata: {
    url: string;
    pageTitle: string;
    pageType: PageType;
    analyzedAt: string;
    viewport: string;
    totalInteractiveElements: number;
    engineModel: string;
    crawlDepth: number;
  };
  elements: InteractiveElement[];
  scenarios: TestScenario[];
  coverageSummary: {
    positiveCount: number;
    negativeCount: number;
    edgeCaseCount: number;
    securityA11yCount: number;
    totalTestSteps: number;
    automationCoveragePercentage: number;
  };
}

export interface CrawlLog {
  id: string;
  timestamp: string;
  phase: 'CRAWL' | 'INTENT' | 'IR_GEN' | 'SYNTHESIS';
  level: 'info' | 'success' | 'warn' | 'error';
  message: string;
  details?: string;
}

export interface CrawlConfig {
  targetUrl: string;
  viewport: 'Desktop (1920x1080)' | 'Mobile (iPhone 15)' | 'Tablet (iPad Pro)';
  testFocus: ('Positive Scenarios' | 'Negative & Validation' | 'Edge Cases & Security' | 'Accessibility (A11y)')[];
  crawlDepth: number;
  simulateAuth: boolean;
  engineModel: 'Gemma-2-9b (Fast)' | 'Gemma-2-27b (Comprehensive)' | 'Gemini-1.5-Pro (Deep Reasoning)';
}

export interface SavedScan {
  id: string;
  url: string;
  title: string;
  pageType: PageType;
  timestamp: string;
  testCount: number;
  coverage: number;
  masterJson: MasterJsonIR;
  status: 'Completed' | 'Processing' | 'Failed';
}

export interface TestExecutionResult {
  stepIndex: number;
  stepName: string;
  status: 'passed' | 'failed' | 'running' | 'pending';
  durationMs: number;
  logs: string[];
  screenshotUrl?: string;
}
