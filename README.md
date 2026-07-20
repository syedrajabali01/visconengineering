# Viscon Engineering & Tech — Premium Corporate Website

Welcome to the official web repository of **Viscon Engineering & Tech**. This website is a fully responsive, modern, professional, and SEO-friendly single-page application built using **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

---

## 🛠️ How to Edit This Website (Most Important)

To make updates, **you do not need to modify the core React components**. Everything — including names, contact numbers, address, project items, testimonials, gallery, and EmailJS details — is controlled from a single configuration file.

### Step 1: Open the Config File
Navigate to:
`/src/data/companyData.ts`

### Step 2: Make Your Changes
- **Company Name & Text**: Modify the string values (e.g., `companyName`, `tagline`, `shortIntro`, `mission`, `vision`).
- **Contact Details**: Update the `phone`, `whatsapp`, and `email` variables.
- **Office Location**: Change the `address` and `googleMapsEmbedUrl` (paste any iframe `src` link from Google Maps).
- **Service Lists**: Expand or edit the `services` array items.
- **Projects Showcase**: Add, remove, or modify items inside the `projects` array to update the portfolio gallery.
- **Procurement & Supply lists**: Edit the `procurement` bento categories.

### Step 3: Use Local Images
We have integrated high-resolution, fast-loading Unsplash placeholders. To replace them with your own files:
1. Upload your image files into the workspace directory (e.g., `/assets/images/`).
2. Open `/src/data/companyData.ts` and change the image URL strings to your relative path, for example:
   ```typescript
   image: "/assets/images/my-house-project.jpg"
   ```

---

## 🏗️ Project Architecture

```text
Viscon-Engineering-Tech/
├── index.html                   # Entry HTML (with professional SEO title)
├── package.json                 # Dependency manifests
├── src/
│   ├── main.tsx                 # App mount entry point
│   ├── App.tsx                  # Master layout router and home sections
│   ├── index.css                # Global styles, fonts import, custom classes
│   ├── types.ts                 # Type-safe interface definitions
│   ├── data/
│   │   └── companyData.ts       # CENTRAL EDITABLE CONFIG FILE (Edit here!)
│   └── components/
│       ├── Icon.tsx             # Dynamic Lucide icon renderer
│       ├── Navbar.tsx           # Sticky nav, mobile menu drawer, theme toggle
│       ├── Hero.tsx             # Automated crossfade hero image slider
│       ├── About.tsx            # Corporate overview, bento core values, history timeline
│       ├── AnimatedCounter.tsx  # Dynamic statistics counting effect
│       ├── Services.tsx         # Services deck with "Learn More" detail modals
│       ├── Projects.tsx         # Category-filtered project gallery board
│       ├── Procurement.tsx      # Sourcing checklists & B2B quote triggers
│       ├── Gallery.tsx          # Site progress gallery with responsive Lightbox
│       ├── FAQ.tsx              # Interactive collapsible question accordions
│       ├── Contact.tsx          # Office info cards, maps iFrame, validated contact form
│       └── Footer.tsx           # Large footer with links, socials, & newsletter subscription
```

---

## 📬 Contact Form & EmailJS Sourcing

The contact form is pre-wired to send emails directly from the browser using standard fetch API against the EmailJS servers. 

To enable email delivery:
1. Sign up on [EmailJS](https://www.emailjs.com/) (free tier available).
2. Set up your **Service ID** and **Template ID**.
3. Open `/src/data/companyData.ts` and replace the values in the `emailJS` section:
   ```typescript
   emailJS: {
     serviceId: "YOUR_REAL_SERVICE_ID",
     templateId: "YOUR_REAL_TEMPLATE_ID",
     publicKey: "YOUR_REAL_PUBLIC_KEY"
   }
   ```
If left as placeholders, the website defaults to a simulated server environment where full client-side validations are enforced, a loading wheel spins, and a successful delivery banner is shown to clients seamlessly!
