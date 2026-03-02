# Copilot Instructions

## Project Overview
Express 5 + TypeScript REST API with MongoDB (Mongoose). Features user authentication with session tokens.

## Architecture

### Directory Structure
```
src/
├── app.ts          # Express app instance (export only, no listen)
├── index.ts        # Server entry point (middleware, routes, app.listen)
├── router/         # Route definitions, modular by feature
├── controllers/    # Request handlers (business logic)
├── db/             # Mongoose models + data access functions
└── helpers/        # Utility functions (crypto, etc.)
```

### Key Patterns

**App/Index Separation**: `app.ts` exports the Express app; `index.ts` configures middleware and calls `app.listen()`. Keep `app.ts` minimal.

**Router Pattern**: Routes are registered in `router/index.ts` which imports feature routers (e.g., `authentication.ts`). Each feature router receives the main router and adds its routes:
```typescript
// router/authentication.ts
export default (router: express.Router) => {
    router.post('auth/register', register);
}
```

**Data Access Layer**: Models and CRUD functions live in `db/`. Export both the model and helper functions:
```typescript
export const userModel = mongoose.model('User', userSchema);
export const getUserByEmail = async (email: string) => userModel.findOne({ email });
```

**Authentication**: Uses crypto HMAC-SHA256 with salt. Functions in `helpers/index.ts`.

## Development

```bash
npm run dev      # Watch mode: tsc + nodemon concurrently
npm run build    # Clean build to dist/
npm start        # Build then run
```

## TypeScript Config
- `esModuleInterop: true` required for CommonJS imports (express, etc.)
- Output to `dist/`
- Source maps enabled

## Environment Variables
Configure in `.env`:
- `PORT` - Server port (default: 3000)
- `MONGO_URL` - MongoDB connection string
