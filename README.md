# Thet Zin Kyaw · Portfolio

A React and Vite portfolio for web development and Odoo projects.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Vite prints the local preview URL. Use `npm run lint` to check the source and `npm run build` to create the production site in `dist/`.

## Contact form

The form uses EmailJS. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in the Vite environment before starting or building the app. The EmailJS template receives `from_name`, `from_email`, and `message`.

The code is licensed under [Apache 2.0](LICENSE).
