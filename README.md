# Virtual Fashion Try-On (Full-Stack MVP)

## Stack
- Frontend: Ionic Vue 3 + TypeScript + Tailwind + Pinia + Axios
- Backend: Express + TypeScript + Multer + JWT
- AI: Replicate integration with fallback local copy behavior

## Quick Start
```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run dev
```

## API Endpoints
- `POST /auth/signup`
- `POST /auth/login`
- `POST /upload/person`
- `POST /upload/clothing`
- `POST /try-on`
- `GET /history`
- `DELETE /history/:id`

## Notes
- Uploads are validated to images and max 5MB.
- In-memory user/history DB is used for MVP simplicity.
- Replace `aiService.ts` model/version with your preferred Replicate virtual try-on model if needed.
