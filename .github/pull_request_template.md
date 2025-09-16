# 🚀 Pull Request

## 📋 **Description**
Brief description of what this PR does:

<!--
Examples:
- Add new MetricCard usage to dashboard
- Fix TypeScript errors in shared components
- Extract shared StatusBadge component
- Update Docker configuration for production
-->

## 🎯 **Type of Change**
- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds functionality)
- [ ] 🔄 Refactoring (non-breaking change that improves code structure)
- [ ] ⚡ Performance improvement
- [ ] 📝 Documentation update
- [ ] 🔧 Configuration change
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)

## 🏗 **Architecture Review**
- [ ] **No duplicate code**: Checked for existing similar implementations
- [ ] **Shared components used**: Used existing shared components where applicable
- [ ] **Proper separation**: Frontend/backend code in correct directories
- [ ] **Component extraction**: Considered extracting reusable patterns
- [ ] **Design system**: Follows established design patterns

## ✅ **Quality Checklist**
- [ ] **Build passes**: `npm run build` succeeds
- [ ] **Linting clean**: `npm run lint` has no errors
- [ ] **TypeScript strict**: All type issues resolved
- [ ] **Manual testing**: Functionality tested locally
- [ ] **Responsive design**: Tested on mobile and desktop (if UI change)
- [ ] **Error handling**: Proper error handling implemented

## 📁 **Files Changed**
<!-- Auto-populated by GitHub, but add context if needed -->

## 🧪 **Testing**
### **Manual Testing Done:**
- [ ] Tested happy path
- [ ] Tested error cases
- [ ] Tested edge cases
- [ ] Tested on different screen sizes (if UI)

### **Test Commands:**
```bash
# Commands used to test this change
npm run build
npm run lint
npm run dev
```

## 📸 **Screenshots (if applicable)**
<!-- Add screenshots for UI changes -->

## 🔗 **Related Issues**
<!-- Link any related issues: Fixes #123, Relates to #456 -->

## 🚨 **Breaking Changes**
<!-- Describe any breaking changes and migration steps -->

## 📝 **Additional Notes**
<!-- Any additional context, concerns, or discussion points -->

---

## 👀 **For Reviewers**

### **Focus Areas:**
- [ ] Architecture and design patterns
- [ ] Code duplication and reusability
- [ ] TypeScript type safety
- [ ] Component API design
- [ ] Performance implications
- [ ] Security considerations

### **Review Guidelines:**
See [CODE_REVIEW_GUIDELINES.md](./CODE_REVIEW_GUIDELINES.md) for detailed review criteria.

### **Testing:**
```bash
git checkout <branch-name>
npm install
npm run dev
# Test the changes locally
```