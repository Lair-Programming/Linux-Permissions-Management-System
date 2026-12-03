# MIDORI – Japanese Matcha House

*A Taste of Japan, in Every Moment.*

## 1. Introduction

MIDORI is a responsive, static website for a fictional Japanese matcha and dessert shop. It uses **only HTML and CSS**: no JavaScript, no framework, no build step, no backend.

## 2. Brand concept

*Midori* (緑) means "green". The design pairs Japanese minimalism (whitespace, calm layouts, soft transitions) with a palette taken from matcha and paper.

| Name | Hex |
|---|---|
| Matcha Green | `#657B45` |
| Deep Forest Green | `#263B2B` |
| Warm Cream | `#F6F2E8` |
| Soft Beige | `#E9DFC9` |
| White | `#FFFFFF` |
| Dark Text | `#292D27` |

Headings use Shippori Mincho (Japanese-style serif). Body text uses Zen Kaku Gothic New.

## 3. Features

- Sticky navigation, CSS-only mobile menu (hidden checkbox), smooth scrolling
- Hero, welcome, menu, desserts, story, "Why MIDORI", gallery, reviews, contact, footer
- 6 drinks and 6 desserts with All / Matcha Drinks / Japanese Desserts filters (CSS radio buttons)
- "Order Now" links to the contact details. There is no ordering or payment
- Contact form checked by the browser (`required`, `minlength`, `type="email"`). Nothing is sent or stored
- Back-to-top link and a hero entrance animation (turned off for reduced-motion users)
- Photos are stored in the `images/` folder. If a photo file is missing, a green placeholder shows instead

All shop details and reviews are **sample content**.

## 4. Technology stack

HTML5, CSS3 (variables, grid, flexbox, `:checked`), Google Fonts (CDN). Fonts need an internet connection.

## 5. Folder structure

```
midori-japanese-matcha/
├── index.html
├── css/
│   └── style.css
├── images/            (all photos; keep this folder next to css/)
└── README.md
```

## 6. Run locally

Open `index.html` in a browser, or serve the folder:

```bash
cd midori-japanese-matcha
python3 -m http.server 8000
# open http://localhost:8000
```

## 7. Customize

- **Colors / fonts:** edit the variables at the top of `css/style.css`.
- **Menu items:** copy an `<article class="card">` block in `index.html`. Edit the name, text, price, and the `img-...` class.
- **Contact details and text:** edit `index.html`.

## 8. Replace images

Photos live in `images/`. If photos don't show, the `images/` folder is missing or not next to `css/`. To change one, open `css/style.css`, find the `:root` block with the `--ph-...` lines, and point a line at your file, for example `--ph-mochi: url("../images/my-mochi.jpg");`. A web URL also works: `url("https://example.com/photo.jpg")`.

## 9. AWS EC2 deployment preparation

1. Launch an Ubuntu EC2 instance. Allow SSH (22) from your IP and HTTP (80) in the security group.
2. `sudo apt update && sudo apt install nginx -y`
3. `sudo mkdir -p /var/www/mysite`
4. Copy `index.html`, the `css/` folder and the `images/` folder into `/var/www/mysite/`.

## 10. Nginx hosting compatibility

Everything is static and every path is relative, so it works from `/var/www/mysite/` as-is. Minimal server block:

```nginx
server {
    listen 80;
    server_name _;
    root /var/www/mysite;
    index index.html;
    location / { try_files $uri $uri/ =404; }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/mysite /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

No Node.js, build command, or backend is needed.
