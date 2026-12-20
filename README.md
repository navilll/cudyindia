# Cudy India

This edition requires a running Next.js server and persistent disk for enquiries. Remove the previous static build from your serving configuration when switching to this version. Keep the project outside the public Apache document root.

## Local use
With Node 24 and npm, run `npm ci` then `npm run dev`. Visit http://localhost:3000.

## VPS production
Run from the project directory as the account that owns the Next.js process. Use an absolute storage directory outside the public web root, retained across deployments.

```sh
npm ci
npm run check:catalog
npm run build
export ENQUIRY_DIR="$HOME/cudy-private/enquiries"
mkdir -p "$ENQUIRY_DIR"
chmod 700 "$ENQUIRY_DIR"
pm2 start npm --name cudy-india -- start -- -H 127.0.0.1 -p 3010
pm2 save
```

Use a free port and proxy your HTTPS virtual host to http://127.0.0.1:3010/ with ProxyPreserveHost On. Set a request body limit for /api/enquiries/ at the proxy and overwrite X-Real-IP with the client address for per-address rate limiting. Without that header, submissions share a ten-per-minute limit per process.

### Enquiries
Open /contact/ or select Enquire on any model. The API saves a private JSON file per reference number. Without ENQUIRY_DIR it uses .private/enquiries under the project directory. Review files with a private SSH or SFTP account. Back up and retain these records according to your privacy policy. No email notifications, CRM integration or public inquiry list are configured. Test the production form and check the saved file after deployment.

### Product coverage
The catalogue snapshot includes 395 product revisions. See coverage.csv for model status, feature and specification counts, and image coverage. Model-specific data lives in lib/details. Manufacturer pages supplied 359 structured specification tables by model, with remaining listings limited to available information. Print / Save PDF uses the browser print dialog. All galleries use local assets. The project does not bundle firmware, original PDF manuals or all promotional content. Fourteen listings lack manufacturer photos. Confirm regional availability and rights to branding, data and images before publishing. Homepage experience slides are illustrative use cases.

### Editing
Edit components/HeroCarousel.tsx for GSAP, components/Home.tsx for sections and components/Motion.tsx for scroll effects. Styles are in app/modern.css and app/globals.css. The enquiry UI and endpoint are components/Enquiry.tsx and app/api/enquiries/route.ts.
