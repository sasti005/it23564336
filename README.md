# Tamil Transliteration Testing - IT23564336

Automated testing suite for Tamil transliteration website using Playwright and TypeScript with Page Object Model architecture.

## 📋 Project Overview

This project contains comprehensive automated tests for the Tamil transliteration functionality at [https://tamil.changathi.com/](https://tamil.changathi.com/). The test suite includes 35 test cases organized into separate test files.

## 📂 Project Structure

```
tests/
  ├── positive-functional.spec.ts    # 24 positive test cases
  ├── negative-functional.spec.ts    # 10 negative test cases
  ├── ui-tests.spec.ts               # UI behavior tests
  └── testData.ts                    # Test data constants
utils/
  └── TransliterationPage.ts         # Page Object Model
```

## 🎯 Test Coverage

- **24 Positive Functional Tests**: Validating correct Thanglish to Tamil conversion
  - Sentence structures (simple, compound, complex)
  - Interrogative and imperative forms
  - Tense variations (past, present, future)
  - Negation patterns
  - Mixed language content (Thanglish + English)
  - Date, time, currency, and measurement formats
  
- **10 Negative Functional Tests**: Handling edge cases and invalid inputs
  - Joined words without spacing
  - Spelling mistakes
  - Excessive punctuation
  - Mixed case text
  
- **1 UI Test**: Verifying real-time output updates

## 🛠️ Technologies Used

- **TypeScript** 5.3.0
- **Playwright** 1.48.0 (Chromium, Firefox, WebKit)
- **Page Object Model** for maintainable test architecture
- **Node.js** 18+
- **Python** 3.x (for Excel report generation)
- **openpyxl** (Python Excel library)

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)
- Python 3.x (for Excel report generation)

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd "New folder (2)"
```

### Step 2: Install Node Dependencies

```bash
npm install
```

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

### Step 4: Install Python Dependencies (Optional - for Excel reports)

```bash
pip install openpyxl
```

## 🚀 Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode (with browser visible)

```bash
npm run test:headed
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### Run Tests for Specific Browser

```bash
# Chromium only
npx playwright test --project=chromium

# Firefox only
npx playwright test --project=firefox

# WebKit only
npx playwright test --project=webkit
```

### Run Specific Test File

```bash
# Run full test suite
npx playwright test tests/fullTestSuite.spec.ts

# Run capture tests
npx playwright test tests/capture_thanglish.spec.ts
```

## 📊 Test Reports

### View HTML Report

After running tests, view the HTML report:

```bash
npx playwright show-report
```

The report will open in your default browser showing detailed test results.

### Generate Excel Report

Generate the Excel test case report:

```bash
python generate_enhanced_report.py
```

This creates `Test_Cases_Enhanced_Report.xlsx` with all 35 test cases including:
- TCID
- Test case name
- Input length type
- Input text
- Expected output (Tamil)
- Actual output (Tamil)
- Status (Pass/Fail)
- Accuracy justification
- Coverage details

## 📁 Project Structure

```
.
├── tests/
│   ├── testData.ts              # Test data and interfaces (35 test cases)
│   ├── fullTestSuite.spec.ts    # Complete automated test suite
│   ├── capture_thanglish.spec.ts # Output capture automation
│   └── IT23564336.spec.ts       # Original test file
├── playwright-report/            # HTML test reports
├── test-results/                 # Test execution artifacts
├── package.json                  # Node dependencies
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── generate_enhanced_report.py   # Excel report generator
├── Test_Cases_Enhanced_Report.xlsx # Test case documentation
├── thanglish_outputs.json        # Captured Tamil outputs
└── README.md                     # This file
```

## 🔍 Test Data Structure

Tests are organized using TypeScript interfaces defined in `tests/testData.ts`:

```typescript
interface TestCase {
  tcId: string;                    // Test case ID
  name: string;                    // Descriptive name
  inputLengthType: 'S' | 'M' | 'L'; // Short/Medium/Long
  input: string;                   // Thanglish input
  expectedOutput: string;          // Expected Tamil output
  status: 'Pass' | 'Fail';        // Expected result
  justifications: string[];        // Test justification
  coverage: string[];              // What's covered
}
```

## 📝 Assignment Requirements Coverage

This project fulfills all IT3040 Assignment 1 requirements:

✅ 24+ positive functional test scenarios  
✅ 10+ negative functional test scenarios  
✅ 1 UI-related test scenario  
✅ All sentence structures covered  
✅ Tense variations tested  
✅ Input length variations (short, medium, long)  
✅ Mixed language content handling  
✅ Punctuation and formatting tests  
✅ Playwright automation implemented  
✅ Excel test case documentation  
✅ Git repository with clear instructions  

## 🐛 Troubleshooting

### Tests Failing Due to Network Issues

If tests fail due to timeout or network errors:

1. Check internet connection
2. Verify website is accessible: https://tamil.changathi.com/
3. Increase timeout in `playwright.config.ts`

### Browser Installation Issues

If browsers fail to install:

```bash
# Try manual installation
npx playwright install --with-deps
```

### Excel Report Not Generating

Ensure Python and openpyxl are installed:

```bash
python --version
pip install openpyxl
```

## 📧 Contact

**Student ID**: IT23564336  
**Course**: IT3040 - ITPM  
**Assignment**: Assignment 1 - Semester 1

## 📄 License

This project is created for academic purposes as part of the IT3040 course assignment.

---

**Last Updated**: January 30, 2026
