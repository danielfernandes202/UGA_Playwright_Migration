# Playwright Locator Best Practices Guide

## 🎯 Locator Strategy Priority

### 1. **Use Semantic Roles (Highest Priority)**
```javascript
// ✅ GOOD - Semantic and accessible
page.getByRole('button', { name: 'Submit' })
page.getByRole('link', { name: 'Home' })
page.getByRole('heading', { name: 'Welcome' })
```

### 2. **Use Accessible Labels**
```javascript
// ✅ GOOD - Uses form labels
page.getByLabel('Email address')
page.getByLabel('First name')
page.getByPlaceholder('Enter password')
```

### 3. **Use Test IDs (For Dynamic Elements)**
```javascript
// ✅ GOOD - Stable for dynamic content
page.locator('[data-testid="submit-button"]')
page.locator('[data-testid="user-menu"]')
```

### 4. **Use Text Content (As Fallback)**
```javascript
// ⚠️ USE WITH CAUTION - May break with internationalization
page.getByText('Submit')
page.getByText('Error: Invalid email')
```

## ❌ Avoid These Patterns

### Complex XPath Selectors
```javascript
// ❌ BAD - Too complex and fragile
page.locator("//div[@class='check-mark d-flex justify-content-center align-items-center position-absolute bg-dark-3 rounded-circle']/..//h3")
```

### CSS Class Dependencies
```javascript
// ❌ BAD - Classes can change frequently
page.locator('.btn-primary')
page.locator('.form-control')
```

### Hard-coded Indexes
```javascript
// ❌ BAD - Will break if order changes
page.locator('button').nth(3)
page.locator('div').first()
```

## 📋 Locator Maintenance Guidelines

### 1. **Centralize Constants**
Use the `LocatorConstants.js` file for frequently used elements:
```javascript
const { BUTTONS, VALIDATION_MESSAGES } = require('../constants/LocatorConstants');
this.submitButton = page.getByRole('button', { name: BUTTONS.SUBMIT });
```

### 2. **Add Descriptive Comments**
```javascript
// Primary submit button for form submission
this.submitButton = page.getByRole('button', { name: 'Save and Continue' });

// Error message for invalid email format
this.emailError = page.getByText(VALIDATION_MESSAGES.INVALID_EMAIL_FORMAT);
```

### 3. **Group Related Locators**
```javascript
// Authentication section
this.emailInput = page.getByLabel('Email');
this.passwordInput = page.getByLabel('Password');
this.loginButton = page.getByRole('button', { name: 'Log in' });

// Navigation section
this.homeLink = page.getByRole('link', { name: 'Home' });
this.profileLink = page.getByRole('link', { name: 'Profile' });
```

## 🔍 Testing Your Locators

### 1. **Verify Locators Exist**
```javascript
async validateLocators() {
  await expect(this.emailInput).toBeVisible();
  await expect(this.submitButton).toBeEnabled();
}
```

### 2. **Use Playwright Codegen**
```bash
npx playwright codegen https://your-app.com
```

### 3. **Test Multiple States**
```javascript
// Test with different data
await this.fillForm('test@example.com', 'validPassword123');
await this.fillForm('invalid-email', 'short');
```

## 📊 Performance Considerations

### 1. **Prefer Specific Over Generic**
```javascript
// ✅ GOOD - Specific
page.getByRole('button', { name: 'Submit' })

// ❌ AVOID - Too generic
page.locator('button')
```

### 2. **Use Chaining Wisely**
```javascript
// ✅ GOOD - Direct
page.getByLabel('Email').fill('user@example.com');

// ❌ AVOID - Unnecessary chaining
page.locator('form').getByLabel('Email').fill('user@example.com');
```

## 🌐 Accessibility Benefits

Using semantic locators provides these benefits:
- **Screen reader compatible**
- **Keyboard navigation support**
- **Internationalization ready**
- **Theme/style independent**

## 🔄 Migration Strategy

### Phase 1: Critical Locators
- Fix failing tests first
- Replace complex XPath
- Add data-testid where needed

### Phase 2: Standardization
- Implement constants
- Add documentation
- Team training

### Phase 3: Optimization
- Performance testing
- Code review process
- Continuous improvement

## 📝 Code Review Checklist

- [ ] Uses semantic roles where possible
- [ ] Avoids complex XPath selectors
- [ ] Has descriptive comments
- [ ] Uses centralized constants
- [ ] Tested for accessibility
- [ ] Handles dynamic content appropriately
