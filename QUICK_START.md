// QUICK_START.md
# Quick Start Guide - Playwright Employee App Automation

## 🚀 5 Minute Setup

### Step 1: Install Dependencies (1 minute)
```bash
npm install
npx playwright install
```

### Step 2: Verify Setup (30 seconds)
```bash
npx playwright --version
```

### Step 3: Run Tests (2 minutes)
```bash
npm test
```

### Step 4: View Report (30 seconds)
```bash
npm run test:report
```

---

## 📋 Common Commands

### Run Tests
```bash
npm test                    # Headless
npm run test:headed         # With browser
npm run test:debug          # Debug mode
npm run test:ui             # Interactive UI
npm run test:report         # Show report
```

### Specific Tests
```bash
npx playwright test tests/employee.spec.js
npx playwright test -g "login"
```

---

## 🎯 Test Scenarios Included

### Main Suite (6 tests)
1. Login successfully
2. Navigate to Employee List
3. Click Create New button
4. Create employee with valid details
5. Complete workflow test
6. Verify employee details

### Advanced Suite (6 tests)
1. Create multiple employees
2. Test different grade levels
3. Verify list display
4. Session persistence
5. Maximum salary handling
6. Form validation

---

## 📁 Project Structure

```
workspace/
├── pages/                 # Page objects
├── tests/                # Test files
├── utils/               # Test data
├── playwright.config.js  # Configuration
├── package.json         # Dependencies
└── README.md           # Full documentation
```

---

## 🔐 Test Credentials

**Username**: admin
**Password**: password

---

## 📊 Framework Features

✓ Page Object Model
✓ 12 Test Cases
✓ HTML Reports
✓ Multiple Browsers
✓ Debug Support
✓ CI/CD Ready

---

## ⚡ Performance

- Single test: ~15-20 seconds
- Full suite: ~3-4 minutes (headless)
- Parallel execution: ~2-3 minutes

---

## 🆘 Troubleshooting

### Tests not running?
```bash
npm install
npx playwright install
```

### Selector issues?
```bash
npm run test:debug
```

### View reports?
```bash
npm run test:report
```

---

## 📚 Documentation

- **README.md** - Complete guide
- **SETUP_GUIDE.md** - Detailed setup
- **EXECUTION_SUMMARY.md** - Project summary

---

## ✅ Verification Checklist

- [ ] Node.js v16+ installed
- [ ] npm v7+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] Playwright browsers installed
- [ ] Tests run successfully
- [ ] Report generated

---

## 🎓 What's Included

**Pages:**
- LoginPage.js
- EmployeeListPage.js
- EmployeeCreatePage.js
- BasePage.js

**Tests:**
- employee.spec.js (6 tests)
- employee.advanced.spec.js (6 tests)

**Utilities:**
- testData.js
- runner.js

**Docs:**
- README.md
- SETUP_GUIDE.md
- EXECUTION_SUMMARY.md
- QUICK_START.md

---

## 💡 Pro Tips

1. Use `npm run test:ui` for interactive testing
2. Use `npm run test:debug` to debug failures
3. Check `test-results/` folder for screenshots
4. Run specific tests with `-g "pattern"`
5. Use `headed` mode to watch tests run

---

## 🔗 Resources

- Playwright Docs: https://playwright.dev
- Project Path: `/workspace`
- Config File: `playwright.config.js`
- Test Data: `utils/testData.js`

---

## 🎉 You're Ready!

```bash
# Run your first test
npm test

# View the report
npm run test:report
```

Enjoy automated testing! 🚀

---

**Version**: 1.0.0
**Status**: Ready to Use ✓
