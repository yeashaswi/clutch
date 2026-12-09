# Clutch

Clutch is a campus marketplace demo for VIT Vellore. Say you need an ESP32 and jumper wires for a lab project. In Clutch, you can find both at nearby shops, add them to your cart, and pick a van run that drops them at your hostel reception.

[**Try the live demo**](https://clutch-rose-five.vercel.app/) · Use `circuit-demo` for every demo account.

## Try an order from start to finish

1. Sign in as **Student 01**, add an **ESP32 DevKit V1** to your cart, and choose a hostel block and delivery slot at checkout.
2. Sign out and sign in as the **Circuit House** shopkeeper. Confirm the order and mark it packed. The Inventory tab is also where you can update stock or add a component.
3. Switch to the **Campus Van Team** account. Start loading, put the parcel on the van, dispatch the run, and mark the parcel delivered.
4. Sign back in as **Student 01** and open **My orders** to see the delivery status.

Use the same browser throughout. Clutch stores demo orders and inventory locally, so each role can pick up where the last one left off. Stock and deliveries are simulated, and there’s no payment step.

## Run it locally

Clutch uses plain HTML, CSS, and JavaScript. If you have Python 3, run:

```sh
git clone https://github.com/yeashaswi/clutch.git
cd clutch
python3 -m http.server 8000
```

Then open [localhost:8000](http://localhost:8000).

The page is in [`index.html`](index.html), the styling is in [`style.css`](style.css), and the catalog, cart, and order logic are in [`app.js`](app.js). Vercel serves the files directly with no build step.
