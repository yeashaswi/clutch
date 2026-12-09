# Clutch

A marketplace for getting project and hackathon parts delivered to your hostel at VIT Vellore.

[**Open Clutch on Vercel**](https://clutch-rose-five.vercel.app/)  
The demo is public. Pick a role and use **`circuit-demo`** as the password.

## Why I wanted this at VIT

Getting components for projects and hackathons is inconvenient, especially for freshers who can’t go out initially. If you need a sensor or a motor to finish a build, even getting that one part can be a hassle.

My idea was to link nearby shopkeepers with the delivery vans VIT already uses for packages. Students could order electronics and mechanical parts online and get them delivered straight to their hostel reception, ideally within the same day.

## What Clutch can do

- **Shop for project parts.** Search across shops, filter by category or seller, and check stock before adding parts to your cart.
- **Choose a hostel delivery slot.** Pick your hostel block at checkout. Same-day slots are available before the route’s cutoff. After the cutoff, the demo shows eligible slots for the next day.
- **Track each parcel.** See the van route, delivery window, and parcel status in **My orders**. An order from multiple shops shows each shop’s parcel separately.
- **Manage stock and deliveries.** Shopkeepers can add parts and update stock. Delivery partners can see which parcels and hostel stops are on each van run.

## How to use the demo

For a full walkthrough, place one order and switch roles in the same browser. Orders and stock changes are saved in that browser. The shops, stock, and deliveries are simulated, and there’s no payment step.

### Student

1. Choose **Student** and sign in as **Student 01**.
2. Open **Shop** and add a part to your cart. Try the **ESP32 DevKit V1** from **Circuit House** so you know which shop account to use next.
3. Open **Cart**, continue to checkout, choose your hostel block and delivery slot, and select **Place demo order**.
4. Open **My orders** to follow each parcel from **Placed** through **Confirmed**, **Ready for pickup**, **On the van**, and **Delivered**. The order also shows where to pick it up.

### Shopkeeper

1. Choose **Shopkeeper** and sign in to the shop that sold the part, such as **Circuit House**.
2. Find the order under **Shop orders**. Select **Confirm order**, then **Mark packed** when it’s ready for the van.
3. To manage listings, open **Inventory**. Change a stock quantity and select **Update**, or use **Add component** to publish a new part with its price, specifications, and starting stock.

### Delivery partner

1. Choose **Delivery partner** and sign in as **Campus Van Team**.
2. In **Van dispatch**, find the order’s run. Select **Start loading**, then **Load onto van** for each packed parcel.
3. Once all parcels are on board, select **Dispatch van**.
4. At each hostel reception, select **Mark delivered** for the parcel. Select **Complete run** after every parcel on that run is delivered.
