# Pharm.D. Clinical Pharmacy & Clinical Research Portfolio

A static, client-side personal portfolio designed for a Doctor of Pharmacy (Pharm.D.) professional specializing in clinical pharmacy and clinical research. Ready for GitHub Pages with no backend, database, or API keys required.

## How to Update Your Information

1. **Edit Content**: Open `src/data/portfolioData.ts` and replace the placeholder entries with your own biography, education, clinical rotations/experience, skills, research projects, publications, achievements, certifications, and contact links.
2. **Replace Profile Photograph**: Place your portrait photo inside `src/assets/images/` and update the `portraitUrl` import in `src/data/portfolioData.ts`.
3. **Replace CV (PDF)**: Replace `public/cv/Curriculum_Vitae.pdf` with your actual CV PDF file (or update `cvPath` and `cvFileName` in `src/data/portfolioData.ts`).

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow automatically builds and deploys the site on every push to `main`.

## Local Development

```bash
npm install
npm run dev
npm run build
```
