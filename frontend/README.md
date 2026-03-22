# Future React Frontend

This folder is reserved for a future React application.

## Migration guideline

1. Create a React app in this folder (for example with Vite).
2. Keep backend data contract unchanged: `GET /api/resume`.
3. Move each section from `static/js/resume.js` into React components:
   - Hero
   - Experience
   - Projects
   - Skills
   - Working Style
4. During migration, validate that the rendered fields still match `ResumeResponse`.
5. Once migration is complete, either:
   - Serve built static files from Spring Boot, or
   - Run React separately and connect to the same backend API.

Keeping API contracts stable minimizes migration risk.

