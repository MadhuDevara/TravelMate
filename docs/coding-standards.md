# VELARO Coding Standards

## TypeScript

- Strict mode enabled
- Prefer `interface` for object shapes, `type` for unions
- Use exhaustive switch with `never` for discriminated unions
- No `any` — use `unknown` and narrow

## Imports

- Absolute imports via `@/` alias
- Imports at top of file only (no inline imports)
- Group: external → internal → relative

## Naming

| Entity | Convention | Example |
|--------|-----------|---------|
| Components | PascalCase | `ProductCard.tsx` |
| Hooks | camelCase, `use` prefix | `useAuth.ts` |
| Utils | camelCase | `formatCurrency.ts` |
| Constants | SCREAMING_SNAKE | `API_BASE_URL` |
| Files (non-component) | camelCase | `authStore.ts` |
| Database tables | snake_case | `order_items` |

## React

- Functional components only
- Custom hooks for reusable logic
- Co-locate feature code in `features/`
- Lazy load routes with `React.lazy`

## API

- RESTful endpoints
- Standardized response format
- Zod validation on all inputs
- Errors via `ApiError` class

## CSS / Styling

- Tailwind CSS v4 utility classes
- Design tokens in `@theme` and `tokens.ts`
- Use `cn()` for conditional classes
- Mobile-first responsive design

## Git

- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`
- One feature per commit
- No secrets in repository

## Testing Strategy (Phase 1)

- Manual smoke testing for scaffolds
- Unit tests added per feature in later phases
- E2E tests for checkout flow in Phase 6
