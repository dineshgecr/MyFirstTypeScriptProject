/**
 * Test Runner Script
 * This script provides a convenient way to run Playwright tests with various options
 * 
 * Usage:
 * npm test                 - Run all tests in headless mode
 * npm run test:headed      - Run tests with visible browser
 * npm run test:debug       - Run tests in debug mode
 * npm run test:ui          - Run tests in UI mode
 * npm run test:report      - Display HTML test report
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

class TestRunner {
  private projectRoot: string;
  private testDir: string;
  private reportsDir: string;

  constructor() {
    this.projectRoot = process.cwd();
    this.testDir = path.join(this.projectRoot, 'tests');
    this.reportsDir = path.join(this.projectRoot, 'test-results');
  }

  /**
   * Initialize the test environment
   */
  async initialize(): Promise<void> {
    console.log('Initializing Test Environment...\n');

    if (!fs.existsSync(this.testDir)) {
      fs.mkdirSync(this.testDir, { recursive: true });
      console.log(`✓ Created test directory: ${this.testDir}`);
    }

    if (!fs.existsSync(this.reportsDir)) {
      fs.mkdirSync(this.reportsDir, { recursive: true });
      console.log(`✓ Created reports directory: ${this.reportsDir}`);
    }

    console.log('\n✓ Test environment initialized successfully!\n');
  }

  /**
   * Run all tests
   */
  runAllTests(): void {
    console.log('Running all tests in headless mode...\n');
    try {
      execSync('npx playwright test', { stdio: 'inherit' });
      console.log('\n✓ All tests completed successfully!');
    } catch (error) {
      console.error('\n✗ Tests failed. Check the output above for details.');
      process.exit(1);
    }
  }

  /**
   * Run tests with visible browser
   */
  runHeadedTests(): void {
    console.log('Running tests with visible browser...\n');
    try {
      execSync('npx playwright test --headed', { stdio: 'inherit' });
      console.log('\n✓ Headed tests completed!');
    } catch (error) {
      console.error('\n✗ Headed tests failed.');
      process.exit(1);
    }
  }

  /**
   * Run tests in debug mode
   */
  runDebugTests(): void {
    console.log('Running tests in debug mode...\n');
    try {
      execSync('npx playwright test --debug', { stdio: 'inherit' });
      console.log('\n✓ Debug tests completed!');
    } catch (error) {
      console.error('\n✗ Debug tests failed.');
      process.exit(1);
    }
  }

  /**
   * Run tests in UI mode
   */
  runUITests(): void {
    console.log('Running tests in UI mode...\n');
    try {
      execSync('npx playwright test --ui', { stdio: 'inherit' });
      console.log('\n✓ UI tests completed!');
    } catch (error) {
      console.error('\n✗ UI tests failed.');
      process.exit(1);
    }
  }

  /**
   * Display test report
   */
  showReport(): void {
    console.log('Displaying test report...\n');
    try {
      execSync('npx playwright show-report', { stdio: 'inherit' });
    } catch (error) {
      console.error('\n✗ Failed to display report.');
      process.exit(1);
    }
  }

  /**
   * Run specific test file
   */
  runSpecificTest(testFile: string): void {
    console.log(`Running specific test: ${testFile}\n`);
    try {
      execSync(`npx playwright test ${testFile}`, { stdio: 'inherit' });
      console.log(`\n✓ Test file '${testFile}' completed!`);
    } catch (error) {
      console.error(`\n✗ Test file '${testFile}' failed.`);
      process.exit(1);
    }
  }

  /**
   * Print usage information
   */
  printUsage(): void {
    const usage = `
╔════════════════════════════════════════════════════════════╗
║         Playwright Test Automation - Test Runner           ║
╚════════════════════════════════════════════════════════════╝

AVAILABLE COMMANDS:
  npm test                 Run all tests in headless mode
  npm run test:headed      Run tests with visible browser
  npm run test:debug       Run tests in debug mode
  npm run test:ui          Run tests in UI mode
  npm run test:report      Display HTML test report

EXAMPLES:
  node tests/runner.js --all          Run all tests
  node tests/runner.js --headed       Run with visible browser
  node tests/runner.js --debug        Run in debug mode
  node tests/runner.js --ui           Run in UI mode
  node tests/runner.js --report       Show test report
  node tests/runner.js <filename>     Run specific test file

FRAMEWORK STRUCTURE:
  /pages                  Page Object Model classes
  /tests                  Test files (.spec.ts)
  /utils                  Utility functions and test data
  playwright.config.ts    Playwright configuration
  package.json           Project dependencies and scripts

For more information, visit: https://playwright.dev
    `;
    console.log(usage);
  }
}

// Main execution
const runner = new TestRunner();

const args = process.argv.slice(2);
const command = args[0];

(async () => {
  await runner.initialize();

  if (!command || command === '--help' || command === '-h') {
    runner.printUsage();
  } else if (command === '--all') {
    runner.runAllTests();
  } else if (command === '--headed') {
    runner.runHeadedTests();
  } else if (command === '--debug') {
    runner.runDebugTests();
  } else if (command === '--ui') {
    runner.runUITests();
  } else if (command === '--report') {
    runner.showReport();
  } else {
    // Assume it's a specific test file
    runner.runSpecificTest(command);
  }
})();
