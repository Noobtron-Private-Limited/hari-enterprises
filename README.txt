AVATAR — HOUSEHOLD PEST CONTROL WEBSITE (multi-page)

Pages: index.html (Home) · products.html (Our Products) · about.html · enquiry.html · contact.html
OPEN: unzip and open index.html. No framework needed. (Use a local server, e.g. `python3 -m http.server`, for videos.)

FILES
  script.js  data + pages (slides, products, PRICES, blogs, VIDEOS)
  pencil.js  pencil-art icons for "Usage instructions" (edit PENCIL / PENCIL_MAP)
  shop.js    cart + checkout (GPay, PhonePe, UPI, card, cash on delivery) — see settings at top of file
  videos/    your .mp4 files for "Avatar Videos"

WHAT CHANGED IN THIS VERSION
  1. Know your enemy: light theme, honeycomb background, hexagon frame and hexagon pest tiles.
  2. Avatar Blogs: one advertisement at a time with arrows, dots and swipe.
  3. Avatar Videos: plays your own MP4 files from /videos. The 7 included clips are PLACEHOLDERS made
     from the banner images. Replace each file (same name) or change file:'videos/...' in VIDEOS in script.js.
  4. Header spans the full window width.
  5. Buy options: price + quantity + Buy now / Add to cart on product pages, Buy button on product cards,
     cart button in the header, 3-step checkout (cart -> delivery details -> payment).
  6. Usage instructions: pencil-sketch icons chosen automatically from the instruction text.

BEFORE GOING LIVE (shop.js / script.js)
  - PRICES in script.js are SAMPLE prices. Set real MRP and selling price.
  - Coupons AVATAR10 / WELCOME50 in PAY.coupons are samples.
  - No payment is processed by this site yet. Set PAY.upiId (GPay/PhonePe/UPI open the app with the amount),
    PAY.gatewayUrl (card payments go to your gateway page), PAY.orderEndpoint (orders are POSTed there),
    then PAY.demo=false.
  - UPI deep links do not confirm payment. Confirm payments on your server / bank statement before shipping.
  - Delivery fee and free-delivery limit: PAY.shipFee / PAY.freeShipOver.

SLIDERS: banner images from images/banners/. Edit the SLIDES list at the top of script.js.
PRODUCT PAGES: products.html#household/<id>. Edit the HOUSEHOLD list in script.js.
Sample copy in the pages is marked "(Sample copy — replace ...)".
