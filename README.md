# Abinash Bordoloi — Portfolio

Personal portfolio built with React and Create React App.

## Local development

```bash
npm ci --legacy-peer-deps
npm start
```

## Production build

```bash
npm run build
```

## Deployment

The `.github/workflows/deploy-portfolio.yml` workflow builds the React application and publishes the `build/` directory to GitHub Pages whenever changes are pushed to `main`.

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** so the workflow can publish the generated production artifact.
