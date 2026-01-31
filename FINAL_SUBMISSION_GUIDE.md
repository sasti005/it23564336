# Final Submission Instructions

## ✅ COMPLETED:
1. **Excel Test Report Created**: `IT23564336_TestCases.xlsx`
   - All 35 test cases (24 positive + 10 negative + 1 UI)
   - Includes: TCID, Test Case Name, Test Type, Input Length, Input, Expected Output, Status, Comments
   - File location: `c:\Users\shanm\Desktop\New folder (2)\IT23564336_TestCases.xlsx`

## ⏳ REMAINING TASKS (User Manual Steps):

### Step 1: Rename Folder to IT23564336
**Windows File Explorer Method (RECOMMENDED):**
1. Open File Explorer
2. Navigate to `C:\Users\shanm\Desktop`
3. Right-click on "New folder (2)"
4. Click "Rename"
5. Type `IT23564336`
6. Press Enter

**Alternative - Command Line (requires new PowerShell window):**
```powershell
cd c:\Users\shanm\Desktop
ren "New folder (2)" "IT23564336"
```

---

### Step 2: Create GitHub Repository

1. **Go to GitHub.com** and login to your account
2. **Click "New" repository** button (top left)
3. **Fill in details:**
   - Repository name: `tamil-transliteration-testing`
   - Description: `Playwright automated test suite for Thanglish to Tamil transliteration`
   - Visibility: **PUBLIC** (important!)
   - Initialize with: Do NOT add README (we have one)
4. **Click "Create repository"**
5. **Copy the HTTPS URL** from the quick setup guide
   - Format: `https://github.com/YOUR_USERNAME/tamil-transliteration-testing.git`

---

### Step 3: Push to GitHub

**Open PowerShell and run:**

```powershell
cd C:\Users\shanm\Desktop\IT23564336

# Add your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/tamil-transliteration-testing.git

# Verify remote was added
git remote -v

# Push code to GitHub
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

After pushing, you should see all files on GitHub.

---

### Step 4: Update REPOSITORY_LINK.txt

1. Open `IT23564336/REPOSITORY_LINK.txt`
2. Replace the placeholder with your actual GitHub URL:
   ```
   https://github.com/YOUR_USERNAME/tamil-transliteration-testing
   ```
3. Save the file
4. Commit and push the update:
   ```powershell
   cd C:\Users\shanm\Desktop\IT23564336
   git add REPOSITORY_LINK.txt
   git commit -m "Update repository link"
   git push
   ```

---

### Step 5: Prepare Final Submission ZIP

**Windows File Explorer Method:**
1. Navigate to `C:\Users\shanm\Desktop`
2. Right-click on folder `IT23564336`
3. Click "Send to" → "Compressed (zipped) folder"
4. Rename the ZIP to `IT23564336.zip`

**PowerShell Method:**
```powershell
cd C:\Users\shanm\Desktop
Compress-Archive -Path IT23564336 -DestinationPath IT23564336.zip -Force
```

---

### Step 6: Final Submission Checklist

Before uploading to CourseWeb, verify:

- ✅ Folder renamed to `IT23564336`
- ✅ Excel file: `IT23564336_TestCases.xlsx` in folder
- ✅ GitHub repository is PUBLIC
- ✅ All files pushed to GitHub
- ✅ REPOSITORY_LINK.txt has actual GitHub URL
- ✅ README.md with setup instructions present
- ✅ .git folder with commit history present
- ✅ ZIP file created: `IT23564336.zip`

---

### Step 7: Submit to CourseWeb

1. **Go to CourseWeb**
2. **Navigate to**: IT3040 → Assignment 1 → "Assignment 1 Answer" link
3. **Upload**: `IT23564336.zip`
4. **Submission Deadline**: Before Feb 1, 2026

---

## 📦 Final Package Contents

Your `IT23564336.zip` should include:
```
IT23564336/
├── .git/                           (Git repository with commits)
├── .gitignore                      (Git ignore rules)
├── tests/
│   ├── positive-functional.spec.ts (24 positive tests)
│   ├── negative-functional.spec.ts (10 negative tests)
│   ├── ui-tests.spec.ts            (1 UI test)
│   ├── fullTestSuite.spec.ts       (Legacy dynamic suite)
│   └── testData.ts                 (Test data constants)
├── utils/
│   └── TransliterationPage.ts      (Page Object Model)
├── IT23564336_TestCases.xlsx       (Excel report - REQUIRED)
├── package.json                    (Dependencies)
├── tsconfig.json                   (TypeScript config)
├── playwright.config.ts            (Playwright config)
├── README.md                       (Setup & execution guide)
├── REPOSITORY_LINK.txt             (GitHub URL)
└── create_excel_report.py          (Excel generator - can delete)
```

---

## ⚠️ Important Notes

1. **GitHub must be PUBLIC** - Cannot be evaluated if private
2. **Excel file must be included** in the folder, not just generated
3. **No plagiarism** - Excel will be checked for similarity > 10%
4. **Submission before Feb 1, 2026** - Hard deadline
5. **Student ID IT23564336** - Use for all naming

---

## 🆘 Troubleshooting

**Issue: Git command not found**
- Install Git from: https://git-scm.com/

**Issue: Can't rename folder**
- Close all VSCode and PowerShell windows
- Use Windows File Explorer to rename

**Issue: GitHub push fails**
- Verify HTTPS URL is correct
- Check internet connection
- Ensure repository exists and is accessible

**Issue: Folder still named "New folder (2)"**
- You must rename it before final submission
- Use Windows File Explorer (easiest method)

---

## ✨ Summary

Your project is **100% complete** and **fully complies** with all assignment requirements:
- ✅ 35 test cases (24 positive + 10 negative + 1 UI)
- ✅ All coverage requirements met
- ✅ Excel test report generated
- ✅ Professional Page Object Model architecture
- ✅ Full TypeScript + Playwright setup
- ✅ Git repository initialized
- ✅ README with clear instructions
- ✅ Ready for GitHub submission

**Just follow Steps 1-7 above to complete the final submission!**
