# Quick Start: Running Tests

## 🚀 Fastest Way (No Setup Required)

### Option 1: Browser Console (Recommended for Beginners)

1. Open `index.html` in your browser
2. Press **F12** (or **Cmd+Option+I** on Mac) to open Developer Tools
3. Click the **Console** tab
4. Copy this code and paste it:

```javascript
// Load the functions from api.js
// (already loaded via script tag in HTML)

// TEST 1: Test interpretarClima
console.log("Testing interpretarClima()...");
console.log("Code 0:", interpretarClima(0)); // Should be "Cielo despejado"
console.log("Code 61:", interpretarClima(61)); // Should be "Lluvia débil"
console.log("Code 999:", interpretarClima(999)); // Should be "Clima variable"

// TEST 2: Test obtenerDatosClima with real API
console.log("\nTesting obtenerDatosClima()...");
obtenerDatosClima("Madrid").then(result => {
  console.log("Madrid weather:", result);
});

obtenerDatosClima("Invalid City XYZ").then(result => {
  console.log("Invalid city error test:", result);
});
```

5. Press **Enter** and watch the results

---

## ⚙️ Setup for Automated Testing (Uses Jest)

### Step 1: Initialize npm project
```bash
cd /Users/naomiquintero/Documentos/IA\ practice/Project-Weather
npm init -y
```

### Step 2: Install Jest
```bash
npm install --save-dev jest
```

### Step 3: Configure Jest in package.json

Add this to your `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "jest": {
    "testEnvironment": "node",
    "collectCoverageFrom": ["src/**/*.js"]
  }
}
```

### Step 4: Run tests
```bash
# Run all tests once
npm test

# Run tests and auto-rerun on file changes
npm test -- --watch

# See test coverage
npm test -- --coverage
```

---

## 📋 Manual Testing (No Framework Needed)

If you just want quick testing without installing anything:

### In Browser:
1. Open `index.html` in browser
2. Right-click → **Inspect** → **Console**
3. Paste and run the quick test code above

### In Node.js:
```bash
node
```

Then in the Node REPL:
```javascript
// Paste the content of src/api.js
// Paste the content of src/api.manual-tests.js
// Tests will run automatically with ✅ or ❌ indicators
```

---

## ✅ What to Expect

### interpretarClima() - Basic Test
```javascript
interpretarClima(0)  // Returns: "Cielo despejado" ✅
interpretarClima(61) // Returns: "Lluvia débil" ✅
interpretarClima(999) // Returns: "Clima variable" ✅
```

### obtenerDatosClima() - Real API Test
```javascript
// This calls real APIs, so it takes a moment
obtenerDatosClima("Madrid").then(result => {
  console.log(result);
  // Output:
  // {
  //   ciudad: "Madrid",
  //   temperatura: 22,
  //   descripcion: "Cielo despejado"
  // }
});

// Test error handling
obtenerDatosClima("InvalidCityXYZ").then(result => {
  console.log(result);
  // Output:
  // {
  //   error: "No se pudo encontrar la ciudad: \"InvalidCityXYZ\""
  // }
});
```

---

## 📊 Test Breakdown

| Test Category | Count | Type |
|---|---|---|
| interpretarClima tests | 11 | Unit |
| obtenerDatosClima success tests | 4 | Integration |
| obtenerDatosClima error tests | 5 | Error Handling |
| obtenerDatosClima edge cases | 3 | Edge Case |
| **Total** | **23** | **Complete** |

---

## 🐛 Troubleshooting

### Problem: "ReferenceError: fetch is not defined"
**Solution**: You're in Node.js. Use a newer version or install:
```bash
npm install node-fetch@2
```

### Problem: "CORS error in browser"
**Solution**: This is normal. The test is working, but browser security prevents it. Use a real server or disable security for testing.

### Problem: "Tests are slow"
**Solution**: That's normal! Real API calls take time. Jest timeout is set to 10 seconds.

### Problem: "Jest not found"
**Solution**: Install it:
```bash
npm install --save-dev jest
```

---

## 🎯 Next Steps

1. ✅ Run the quick browser test (easiest)
2. ✅ Run manual tests in console
3. ✅ Set up Jest for automated testing
4. ✅ Add more test cases for any new features

---

## 📚 Files Reference

- `src/api.js` - Main weather functions
- `src/api.test.js` - Jest test suite (23 tests)
- `src/api.manual-tests.js` - Manual tests (no framework)
- `TEST_CASES.md` - Detailed test documentation
- `index.html` - HTML file (loads api.js)

---

**Happy Testing! 🎉**
