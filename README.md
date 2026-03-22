# Resume Service

Spring Boot resume service with an API-first frontend structure.

## Current stack

- Backend: Java 17, Spring Boot
- Frontend: HTML, CSS, JavaScript (vanilla)
- Data contract: `GET /api/resume`

## Why this is React-ready

- The page is rendered from API data, not hardcoded template variables.
- Backend response shape can stay stable while UI rendering changes.
- Frontend logic is separated in `static/js/resume.js`, which maps well to future React components.

## Project structure

- `src/main/java/me/maybedev/resume/controller/PageController.java`
- `src/main/java/me/maybedev/resume/controller/ResumeApiController.java`
- `src/main/java/me/maybedev/resume/service/ResumeService.java`
- `src/main/java/me/maybedev/resume/dto/ResumeResponse.java`
- `src/main/resources/templates/index.html`
- `src/main/resources/static/css/resume.css`
- `src/main/resources/static/js/resume.js`
- `frontend/README.md`

## Git setup

If this directory is not already a Git repository:

```bash
git init
git branch -M main
git remote add origin <YOUR_REPOSITORY_URL>
git add .
git commit -m "Initialize resume service with API-first frontend structure"
git push -u origin main
```

If a repository already exists, skip `git init` and only add remote/commit/push as needed.

