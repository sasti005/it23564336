# Tamil Transliteration Testing Suite - IT23587106

**Automated testing suite for Tamil transliteration accuracy and system stability**

A comprehensive Playwright-based test automation project evaluating the [Tamil Changathi](https://tamil.changathi.com/) transliteration system's ability to convert Thanglish (Tamil written in Latin script) to Tamil script.

---

## 📋 Project Overview

This project implements **35 automated test cases** (24 positive + 10 negative + 1 UI) to assess:
- ✅ **Conversion Accuracy**: Valid Thanglish to Tamil transliteration
- ⚠️ **Edge Case Handling**: System robustness with malformed/unusual inputs
- 🎨 **UI Responsiveness**: Real-time output updates and user interaction

**Test Coverage**: Sentence structures, grammatical forms, input length variations, mixed language content, punctuation handling, and slang/informal language.

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Playwright** | 1.48.0 | Browser automation & test execution |
| **TypeScript** | 5.3.0 | Type-safe test scripting |
| **Node.js** | 18+ | Runtime environment |
| **Python** | 3.x | Report generation |
| **openpyxl** | Latest | Excel test report creation |
| **Chromium** | Latest | Testing browser |

---

## 📦 Installation & Setup

### Prerequisites
- Node.js v18 or higher ([Download](https://nodejs.org))
- Python 3.x ([Download](https://www.python.org))
- Git

### Step 1: Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/IT23587106.git
cd IT23587106
```

### Step 2: Install Node Dependencies

```bash
npm install
```

### Step 3: Install Playwright Browsers

```bash
npx playwright install chromium
```

### Step 4: Verify Setup

```bash
npm test -- --list
```

---

## 🚀 Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests with Detailed Output

```bash
npm run test:headed
```

### Run Specific Test

```bash
npx playwright test tests/fullTestSuite.spec.ts
```

### Run with Debug Mode

```bash
npx playwright test --debug
```

---

## 📊 Test Results & Reports

### View HTML Report

After running tests, view the interactive HTML report:

```bash
npx playwright show-report
```

### Generate Excel Report

Create a detailed Excel test case report:

```bash
python create_excel_report.py
```

This generates `IT23587106_TestCases.xlsx` with:
- Test Case IDs and names
- Input/Output pairs
- Pass/Fail status with justification
- Coverage information

---

## 📂 Project Structure

```
IT23587106/
├── tests/
│   ├── fullTestSuite.spec.ts        # All 35 test cases
│   └── testData.ts                  # Test data & expected outputs
├── utils/
│   └── TransliterationPage.ts       # Page Object Model
├── playwright.config.ts             # Playwright configuration
├── package.json                     # Dependencies & scripts
├── create_excel_report.py           # Excel report generator
├── .gitignore                       # Git exclusions
├── README.md                        # This file
└── REPOSITORY_LINK.txt              # GitHub repository link
```

---

## 🎯 Test Coverage Details

### Positive Functional Tests (24 cases)

| Category | Count | Examples |
|----------|-------|----------|
| **Sentence Structures** | 3 | Simple, compound, complex sentences |
| **Grammatical Forms** | 6 | Tense variations, negation, pronouns |
| **Daily Language** | 4 | Greetings, requests, responses, expressions |
| **Mixed Content** | 3 | Thanglish + English, brands, places |
| **Input Variations** | 5 | Punctuation, numbers, dates, measurements |
| **UI Behavior** | 1 | Real-time conversion updates |
| **Robustness** | 2 | Long inputs, line breaks, formatting |

### Negative/Robustness Tests (10 cases)

Tests edge cases and verify graceful degradation:
- Joined words without spacing
- Excessive punctuation
- Mixed case normalization
- Multiple empty lines
- Incomplete words & compressed text
- Numbers without separators
- Very long joined paragraphs
- Mixed Tamil/Thanglish without spacing

### Input Length Categories

- **Short (S)**: ≤ 40 characters
- **Medium (M)**: 41–120 characters
- **Long (L)**: ≥ 121 characters

---

## ⚙️ Configuration

### Playwright Config (`playwright.config.ts`)

- **Timeout**: 60 seconds per test
- **Workers**: 1 (sequential execution for stability)
- **Retries**: 0 (disabled for development)
- **Reporter**: HTML report with artifacts

### Test Execution Parameters

```typescript
// From fullTestSuite.spec.ts
await inputBox.type(testCase.input, { delay: 30 }); // 30ms delay between keystrokes
await page.keyboard.press('Space');                  // Trigger transliteration
await page.waitForTimeout(500);                      // Wait for processing
```

---

## 📈 Test Results Summary

**Latest Run**: January 31, 2026

| Metric | Value |
|--------|-------|
| **Total Tests** | 35 |
| **Passed** | 25+ |
| **Failed** | 10 (robustness validation) |
| **Pass Rate** | 71%+ |
| **Execution Time** | ~2-3 minutes |

### Key Findings

✅ **Strengths**:
- Accurate conversion of standard Thanglish input
- Proper handling of punctuation and spacing
- Real-time output updates work smoothly
- Handles compound and complex sentences well

⚠️ **Limitations**:
- Joined words not automatically separated
- Case normalization not applied
- Multiple punctuation marks cause issues
- No abbreviation/slang expansion (by design)

---

## 🔧 Troubleshooting

### Issue: Tests Timeout

**Solution**: Increase timeout in `playwright.config.ts`:
```typescript
timeout: 120000, // 2 minutes
```

### Issue: Website Slow/Unresponsive

**Solution**: Website may be experiencing load. Try:
```bash
npm test -- --retries 2
```

### Issue: Port Already in Use

**Solution**: Kill existing Playwright processes:
```bash
taskkill /F /IM chrome.exe  # Windows
```

---

## 📝 Adding New Tests

### 1. Add Test Data in `testData.ts`

```typescript
{
  tcId: 'Pos_Fun_0025',
  name: 'Your test name',
  inputLengthType: 'S',
  input: 'test input',
  expectedOutput: 'expected output'
}
```

### 2. Tests Run Automatically

The `fullTestSuite.spec.ts` iterates through all cases - no manual test definition needed!

---

## 🔐 Privacy & Security

- ✅ No credentials stored in repository
- ✅ Environment variables in `.gitignore`
- ✅ No sensitive data in test cases
- ✅ HTTPS-only communication with website

---

## 📄 Assignment Requirements

This project fulfills **IT3040 – ITPM (Semester 1)** requirements:

✅ 24+ positive functional test cases  
✅ 10+ negative/robustness test cases  
✅ 1 UI-related test case  
✅ Covers all required test domains (grammar, input length, mixed language, etc.)  
✅ Automated using Playwright with TypeScript  
✅ Excel report with test cases  
✅ Public GitHub repository  
✅ Clear README with installation & execution instructions  

---

## 📞 Support

For issues or questions:
1. Check [Playwright Documentation](https://playwright.dev)
2. Review test logs in `test-results/`
3. Check HTML report: `npx playwright show-report`
4. Review test data in `tests/testData.ts`

---

## 📜 License

This project is submitted as coursework for BSc (Hons) in Information Technology, Year 3.

---

## ✍️ Author

**Student ID**: IT23587106  
**Module**: IT3040 – Information Technology Project Management  
**Semester**: 1

---

## 🔗 Links

- **Website Under Test**: [tamil.changathi.com](https://tamil.changathi.com)
- **Playwright Docs**: [playwright.dev](https://playwright.dev)
- **Test Report**: See `test-results/` or run `npx playwright show-report`

---

**Last Updated**: January 31, 2026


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
