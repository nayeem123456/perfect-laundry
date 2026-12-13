<h1 align="center">Perfect Laundry</h1>

<p align="center">
  Laundry and dry cleaning in Vijayanagara, Bengaluru<br>
  <strong><a href="https://perfectlaundrypl.netlify.app/">Visit the live site</a></strong>
  &nbsp; · &nbsp; <a href="https://perfectlaundrypl.netlify.app/#contact">Request a pickup</a>
  &nbsp; · &nbsp; <a href="#run-locally">Run locally</a>
</p>

[![Perfect Laundry homepage showing the pickup and service options beside a stack of folded towels](docs/homepage.jpg)](https://perfectlaundrypl.netlify.app/)

## Find the right care

A silk saree needs different care from a weekly load of shirts. Each service has its own page so customers can compare treatments and turnaround times before arranging a pickup.

| Explore the live site | What customers can choose |
| --- | --- |
| [Wash & Fold / Wash & Iron](https://perfectlaundrypl.netlify.app/services/wash-and-fold-iron) | Standard service or an 8-hour or 24-hour express option |
| [Dry Cleaning](https://perfectlaundrypl.netlify.app/services/dry-cleaning) | Individual care for formalwear and traditional garments |
| [Saree Care](https://perfectlaundrypl.netlify.app/services/saree-care) | Polishing and roll pressing, with guidance for silk |
| [Specialty Cleaning](https://perfectlaundrypl.netlify.app/services/specialty-cleaning) | Cleaning for carpets, curtains, bedding, shoes and soft toys |
| [Special Services](https://perfectlaundrypl.netlify.app/services/special-services) | Colour dyeing and starch treatments |

## From pickup request to WhatsApp

Customers can **book a pickup** or **ask a question** from the same form. Choosing a service category narrows the available options. For a pickup, the form also collects the address.

The browser checks the details and opens WhatsApp with a draft message. The customer can edit it before pressing **Send**. The website itself stores no booking records.

## Run locally

With Git and Python 3 installed, run the following commands. The preview server uses only the Python standard library.

```bash
git clone https://github.com/nayeem123456/perfect-laundry.git
cd perfect-laundry
python server.py
```

Open [localhost:3000](http://localhost:3000). Try [the saree care page](http://localhost:3000/services/saree-care) to check that URLs work without the `.html` extension. If port 3000 is busy, use `python server.py 8080`.

## Working on the site

- **Content** — Edit [index.html](index.html) for the homepage and [services/](services/) for the five service pages.
- **Design** — [css/style.css](css/style.css) defines the responsive layouts, typography and colours. The logo and photography live in [assets/](assets/).
- **Interaction** — [js/main.js](js/main.js) handles mobile navigation, form validation, service selection and WhatsApp messages.

### Netlify deployment

Publish the repository root (`.`) with the build command left blank. Netlify serves the HTML, CSS and JavaScript directly. [netlify.toml](netlify.toml) and [_redirects](_redirects) map clean service URLs to their HTML files. [server.py](server.py) provides the same URL pattern for local previews.
