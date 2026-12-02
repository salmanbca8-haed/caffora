# CAFFORA Coffee

A responsive, dependency-free café ordering prototype. Serve `index.html` from a local web server (for example, run `python -m http.server 8000` in this folder and open `http://localhost:8000`). A server is recommended because browsers may restrict video and local storage when opening an HTML file directly.

## Replaceable media

- Replace `assets/videos/order-to-kitchen.mp4` with the kitchen handoff video. The app plays it muted once and only starts the preparation estimate when playback ends. If playback fails, the customer can choose to continue manually.
- `assets/videos/scroll-animation-video.mp4` is the supplied scroll feature clip. It plays muted while its story section is in view and pauses when scrolled away; replace this file to update that moment.
- Add café photos to `assets/images/` using each drink's product ID as its filename (for example, `espresso.jpg` or `cappuccino.jpeg`). Menu images automatically try `.jpg`, then `.jpeg`, then the SVG placeholder. The hero similarly tries `hero-coffee.jpeg`, then `.jpg`, then its SVG. Drink details, prices, and categories are in `app.js`.

## Prototype data

Orders and the active cart are stored in this browser's local storage. This is a clearly identified local prototype, not a connected café backend; it does not transmit orders or report physical preparation status. Order records include customer and table details, item sizes and quantities, customizations, timestamps, total, status, and estimated preparation time. The status model supports Order Received, Sent to Kitchen, Preparing, Ready for Serving, and Served; this prototype records only Order Received and never promotes an order automatically. Connect the order persistence calls in `app.js` to a configured backend before accepting real customer orders.
# caffora
