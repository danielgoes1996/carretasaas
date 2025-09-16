# 📋 Carreta SaaS - Code Review Guidelines

## 🎯 **Purpose**
This document establishes code review processes and standards to maintain the clean, maintainable architecture achieved through systematic refactoring while preventing future technical debt.

---

## 🔍 **Code Review Process**

### **1. Pre-Review Checklist (Author)**
Before submitting a pull request, ensure:

- [ ] **Build succeeds**: `npm run build` passes without errors
- [ ] **Linting passes**: `npm run lint` has no errors
- [ ] **TypeScript strict**: All type issues resolved
- [ ] **No duplicate code**: Check if similar patterns already exist
- [ ] **Shared components used**: Prefer existing shared components over custom implementations
- [ ] **Tests pass**: Run existing tests if applicable
- [ ] **Documentation updated**: Update relevant docs if needed

### **2. Review Assignment**
- **Every PR requires at least 1 reviewer approval**
- **Critical changes** (architecture, shared components) require 2 approvals
- **Frontend changes** should be reviewed by someone familiar with React/TypeScript
- **Backend changes** should be reviewed by someone familiar with Express/Node.js

### **3. Review Timeline**
- **Standard PRs**: Review within 24 hours
- **Critical fixes**: Review within 4 hours
- **Feature PRs**: Review within 48 hours

---

## ✅ **Review Criteria**

### **🏗 Architecture & Design**

#### **✅ Check For:**
- **Separation of concerns**: Frontend vs Backend code in correct directories
- **Component reusability**: Use existing shared components when possible
- **Consistent patterns**: Follow established coding patterns
- **Proper abstraction**: Extract common patterns into shared utilities

#### **❌ Red Flags:**
- React components in backend directory
- Duplicate implementation of existing shared components
- Business logic in UI components
- Hardcoded values that should be configurable

### **📁 File Organization**

#### **✅ Check For:**
- Files in correct directories:
  ```
  frontend/src/
  ├── components/shared/    # Reusable components
  ├── components/ui/        # shadcn/ui components
  ├── pages/               # Page components
  ├── services/            # API services
  ├── context/             # React context
  └── types/               # TypeScript types

  backend/src/
  ├── controllers/         # Route handlers
  ├── middleware/          # Express middleware
  ├── routes/              # API routes
  ├── config/              # Configuration
  └── utils/               # Utilities
  ```

#### **❌ Red Flags:**
- Frontend code in backend directories
- UI components outside components/ directory
- Types scattered across multiple files
- Inconsistent naming conventions

### **🎨 Component Design**

#### **✅ Check For:**
- **Use shared components**: MetricCard, EmptyState, etc.
- **Props interface**: Well-defined TypeScript interfaces
- **Responsive design**: Works on mobile and desktop
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Performance**: Memoization where appropriate

#### **❌ Red Flags:**
- Recreating existing shared components
- Missing prop types or interfaces
- Inline styles instead of Tailwind classes
- Missing accessibility attributes
- Unnecessary re-renders

### **📝 Code Quality**

#### **✅ Check For:**
- **TypeScript strict compliance**: No `any` types without justification
- **Import organization**: Grouped and sorted imports
- **Error handling**: Proper try/catch and error boundaries
- **Consistent formatting**: Prettier-formatted code
- **Meaningful names**: Clear variable and function names

#### **❌ Red Flags:**
- Excessive use of `any` type
- Missing error handling
- Inconsistent code formatting
- Unclear or misleading names
- Dead code or unused imports

### **🔒 Security & Performance**

#### **✅ Check For:**
- **No secrets in code**: Use environment variables
- **Input validation**: Zod schemas for API inputs
- **XSS prevention**: Proper data sanitization
- **Bundle optimization**: Dynamic imports for large components
- **Memory leaks**: Proper cleanup in useEffect

#### **❌ Red Flags:**
- Hardcoded API keys or passwords
- Direct DOM manipulation in React
- Unvalidated user inputs
- Large bundle sizes without code splitting
- Missing useEffect cleanup functions

---

## 📝 **Review Comments Guidelines**

### **Comment Types:**

#### **🔴 Blocking Issues (Must Fix)**
```
🔴 BLOCKING: This component duplicates MetricCard functionality.
Please use the shared MetricCard component instead.

Example:
<MetricCard title="Users" value={count} icon="👥" color="blue" />
```

#### **🟡 Suggestions (Should Consider)**
```
🟡 SUGGESTION: Consider extracting this pattern into a shared component
if you plan to use it elsewhere.

Alternatively, could this use the existing EmptyState component?
```

#### **💡 Improvements (Nice to Have)**
```
💡 IMPROVEMENT: Could add loading state for better UX.

Consider adding: loading?: boolean prop to show skeleton state.
```

#### **✅ Praise (What's Good)**
```
✅ GREAT: Excellent use of the shared MetricCard component!
This maintains consistency with the rest of the app.
```

### **Comment Structure:**
1. **Start with emoji** and category
2. **Be specific** about the issue
3. **Provide context** on why it matters
4. **Suggest solution** when possible
5. **Include examples** of correct implementation

---

## 🚀 **Automated Checks**

### **Required CI/CD Checks:**
- [ ] **Build Status**: Frontend and backend builds must pass
- [ ] **Linting**: ESLint with zero errors
- [ ] **Type Checking**: TypeScript strict mode compliance
- [ ] **Test Coverage**: Minimum test coverage maintained
- [ ] **Bundle Size**: Check for significant size increases
- [ ] **Security Scan**: Basic security vulnerability scan

### **Git Hooks:**
```bash
# Pre-commit hook
npm run lint
npm run type-check

# Pre-push hook
npm run build
npm run test
```

---

## 📊 **Review Templates**

### **Feature Review Template:**
```markdown
## Feature Review Checklist

### Architecture
- [ ] Uses appropriate shared components
- [ ] Follows established patterns
- [ ] Proper separation of concerns
- [ ] No duplicate implementations

### Code Quality
- [ ] TypeScript strict compliance
- [ ] Proper error handling
- [ ] Consistent formatting
- [ ] Clear naming conventions

### Testing
- [ ] Build passes
- [ ] Linting passes
- [ ] Manual testing completed
- [ ] Edge cases considered

### Documentation
- [ ] Component props documented
- [ ] Complex logic explained
- [ ] Breaking changes noted
```

### **Refactoring Review Template:**
```markdown
## Refactoring Review Checklist

### Changes Made
- [ ] Code duplication reduced
- [ ] Shared components extracted
- [ ] Performance improved
- [ ] Architecture simplified

### Risk Assessment
- [ ] Backward compatibility maintained
- [ ] No functionality lost
- [ ] Edge cases tested
- [ ] Migration path clear

### Impact
- [ ] Bundle size impact measured
- [ ] Performance benchmarked
- [ ] Developer experience improved
```

---

## 🛡 **Preventing Future Technical Debt**

### **1. Component Creation Guidelines**
Before creating a new component, ask:
1. **Does a similar component already exist?**
2. **Could this be a variant of an existing component?**
3. **Will this be reused in multiple places?**
4. **Does this follow our design system?**

### **2. Code Patterns to Watch**
- **Duplicate JSX**: Look for repeated JSX structures
- **Similar functions**: Check for duplicate utility functions
- **Copy-paste code**: Review for patterns that could be abstracted
- **Hardcoded values**: Look for values that could be configurable

### **3. Monthly Architecture Reviews**
- **Review component usage**: Are shared components being used consistently?
- **Identify new patterns**: What new patterns have emerged that could be extracted?
- **Tech debt assessment**: What technical debt has accumulated?
- **Process improvements**: How can the review process be improved?

---

## 📚 **Resources**

### **Documentation:**
- [Component Extraction Plan](./COMPONENT_EXTRACTION_PLAN.md)
- [Shared Components Documentation](./frontend/src/components/shared/README.md)
- [Frontend Architecture Guidelines](./README_FRONTEND.md)

### **Tools:**
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **TypeScript**: Type safety
- **Bundle Analyzer**: Monitor bundle sizes

### **Quick Reference:**
```bash
# Before submitting PR
npm run lint        # Check code quality
npm run build       # Ensure builds pass
npm run test        # Run existing tests

# For reviewers
npm run dev         # Test locally
git checkout <branch>  # Test the actual changes
```

---

## 🎯 **Success Metrics**

### **Code Quality Metrics:**
- **Duplication Rate**: Target <15% (currently achieved)
- **TypeScript Coverage**: Target >95%
- **Linting Errors**: Target 0 errors
- **Build Success Rate**: Target >98%

### **Process Metrics:**
- **Review Time**: Target <24 hours average
- **Approval Rate**: Target >90% on first review
- **Rework Rate**: Target <20% requiring significant changes

### **Architectural Metrics:**
- **Shared Component Usage**: Target >80% using shared components
- **Component Duplication**: Target 0 new duplicate components
- **Bundle Size Growth**: Target <5% per quarter

---

## ✨ **Best Practices Summary**

1. **Think shared-first**: Always check existing components before creating new ones
2. **Review with purpose**: Focus on architecture, patterns, and maintainability
3. **Be constructive**: Provide specific, actionable feedback
4. **Maintain standards**: Enforce the clean architecture we've established
5. **Continuous improvement**: Regularly update guidelines based on learnings

This process ensures that the hard work of refactoring and cleaning up the codebase is preserved and that future development maintains the high standards we've established.