# Viking Frenchies — Website

A fast, mobile-friendly static website for **Viking Frenchies** (formerly Frenchie Luvbugs, est. 2021), a Northern California AKC French Bulldog program. No build step — just plain HTML, CSS and JavaScript.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure, SEO and social-sharing (Open Graph) tags |
| `styles.css` | All styling, colors and responsive layout |
| `data.js` | **All editable content**: contact info, parents, puppies, past litters, reviews, form settings |
| `app.js` | Builds the page from `data.js` and handles the toggles, filters, FAQ and form |
| `assets/favicon.svg` | Browser tab icon / brand mark |

You normally only need to edit **`data.js`**.

## Add a puppy (takes about 10 seconds)

Open `data.js`, find `const AVAILABLE_PUPPIES = [];` and add puppies between the brackets:

```js
const AVAILABLE_PUPPIES = [
  {
    name: "Odin",
    gender: "Male",            // "Male" or "Female"
    color: "Fawn",
    status: "Available",       // "Available", "Reserved" or "Sold"
    birthDate: "2027-03-14",   // YYYY-MM-DD
    price: "$5,500",           // optional, leave "" to hide
    photo: "assets/odin.jpg",  // optional
    note: "Sweet, curious boy.", // optional
  },
];
```

- While `AVAILABLE_PUPPIES` is empty (`[]`), the site automatically shows the **“No Puppies Currently Available — Upcoming Litter Soon!”** banner with the VIP Waitlist form.
- As soon as there is at least one puppy, the puppy card grid appears, with the waitlist shown below it.

## Add photos

1. Put the image file in the `assets/` folder (for example `assets/milo.jpg`).
2. Set `photo: "assets/milo.jpg"` on that parent or puppy in `data.js`.

If `photo` is left empty (`""`), a tasteful Nordic monogram placeholder is shown instead.

## Update the parents

In `data.js`, under `PARENTS`:

- `sires.current` is **Milo**. `sires.upcoming` is a template for a new Viking Frenchies sire — fill it in with his details. Visitors can switch between the two with the tabs above the sire card.
- `dams.upcoming` is the placeholder for the upcoming Viking Frenchies dam. `dams.frankie` and `dams.teddy` are the foundation legacy dams.

## Connect the waitlist form

Right now the form checks the entries and shows a thank-you message that asks visitors to call/text (510) 205-1089 or message on Instagram, because no form service is connected yet. To have sign-ups delivered to you, edit `FORM_CONFIG` in `data.js`:

```js
const FORM_CONFIG = {
  provider: "formspree",                      // or "web3forms" or "mailto"
  endpoint: "https://formspree.io/f/XXXXXXX", // Formspree
  accessKey: "",                              // Web3Forms access key
  mailto: "",                                 // e.g. "info@frenchieluvbugs.com"
};
```

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (for example `viking-frenchies`).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select branch **main** and folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/viking-frenchies/`.

GitHub Pages serves `index.html` automatically, so there is nothing to build. To use your own domain (such as `vikingfrenchies.com`), add it under **Settings → Pages → Custom domain** and point the domain's DNS to GitHub.
