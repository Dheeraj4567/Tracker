# Contributing to Gym Tracker

Thank you for your interest in contributing to Gym Tracker! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, versions)

### Suggesting Features

1. Check if the feature has been requested in Issues
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Potential implementation approach
   - Mockups or examples if applicable

### Pull Requests

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Write/update tests if applicable
5. Update documentation
6. Commit with clear messages
7. Push to your fork
8. Create a Pull Request

## Development Setup

Follow the [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed setup instructions.

Quick start:
```bash
# Backend
cd backend && npm install && npm run dev

# Mobile
cd mobile && npm install && npm start

# Web
cd web && npm install && npm run dev
```

## Coding Standards

### JavaScript/JSX

- Use ES6+ features
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code style
- Use async/await over promises

### React Components

- Functional components with hooks
- Extract reusable logic into custom hooks
- Keep components small and focused
- Use prop-types or TypeScript for type checking

### API Development

- RESTful design principles
- Proper error handling
- Input validation
- Consistent response format
- Document new endpoints

### Database

- Write migrations for schema changes
- Include rollback migrations
- Test migrations thoroughly
- Document schema changes

## Testing

### Backend
```bash
cd backend
npm test
npm run test:coverage
```

### Mobile
```bash
cd mobile
npm test
```

### Web
```bash
cd web
npm test
```

## Commit Messages

Follow the conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding/updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add password reset functionality
fix(meals): correct calorie calculation for Indian meals
docs(api): update endpoint documentation
```

## Pull Request Guidelines

### Before Submitting

- [ ] Code follows project style guidelines
- [ ] Tests pass locally
- [ ] New tests added for new features
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] Branch is up to date with main

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe testing performed

## Screenshots (if applicable)
Add screenshots

## Checklist
- [ ] Tests pass
- [ ] Documentation updated
- [ ] Code reviewed
```

## Project Structure

```
tracker124/
├── backend/       # Node.js API
├── mobile/        # React Native app
├── web/          # React web app
└── docs/         # Documentation
```

## Key Technologies

- **Backend:** Node.js, Express, PostgreSQL, Supabase
- **Mobile:** React Native, Expo, Zustand
- **Web:** React, Vite, Tailwind CSS
- **APIs:** Google Fit, USDA FoodData

## Getting Help

- Read the documentation
- Check existing issues
- Ask in discussions
- Email: dev@gymtracker.com

## Review Process

1. Automated tests run on PR
2. Code review by maintainers
3. Address feedback
4. Approval and merge

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be acknowledged in:
- README.md
- Release notes
- Contributors page (coming soon)

Thank you for contributing! 🎉
