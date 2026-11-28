# Woof Dost: Product and Build Documentation

*A smart feeding-station system that keeps a dog engaged and safe through the working day, plus the online shop that sells it.*

## 1. One-line pitch

Woof Dost turns your dog's daily meals into a day-long treasure hunt: five smart feeding stations around the house unlock one at a time, guide the dog with sound, light and scent, and leave 20-45 minutes of rest in between, while the owner gets behaviour alerts and an emergency live-video option.

## 2. The problem

Most working owners are away 6-9 hours. Current products each solve only a slice of that:

- **Puzzle toys and snuffle mats** are finished in 10-20 minutes, so the dog is bored for the remaining hours.
- **Automatic feeders** drop food into one bowl on a timer. There is no thinking, movement or fun.
- **Pet cameras** let the owner watch, but do nothing to occupy the dog.
- **Anxiety products** such as recorded voice and calming music are one-size-fits-all and can backfire for some dogs.

No single product plans the dog's whole day, moves the dog around the home, and keeps the owner informed.

*Note for the pitch: before submitting, search Amazon, Google Patents and Kickstarter for "multi-room feeding puzzle", "timed puzzle feeder" and "dog treasure hunt feeder", and write one sentence on how Woof Dost differs from whatever you find.*

## 3. The product

### 3.1 Components

| Component | What it is | Purpose |
| --- | --- | --- |
| **PawHub** | Small plug-in unit with Wi-Fi, speaker and optional camera | The brain: holds the Day Plan, talks to stations and the app |
| **PawStation (x1 to x5)** | Chew-proof feeding box with a servo-locked lid, LED ring, small speaker/chime, scent chamber and weight sensor | Releases one portion at its scheduled time and reports whether the dog ate |
| **Puzzle Modules** | Snap-in inserts: lid-flip, slide tray, spin wheel, nose-poke pad, pull-rope | Change the challenge at each station |
| **Woof Dost app** | Phone app for the owner | Day Plan, alerts, watch-list, emergency video call |

Stations are battery-powered (USB-C rechargeable) and talk to the hub over Wi-Fi or Bluetooth Low Energy.

### 3.2 Why the dog moves around

The dog's daily meal is split into up to five portions. Each portion sits in a different station in a different room or corner. Only one station is "live" at a time, so the dog has a reason to walk, sniff and solve something, then rest.

## 4. How the dog knows where to go

Dogs cannot read directions, so the system uses cues they actually respond to, learned by association:

1. **Sound cue.** Each station has its own short chime. When a station goes live, only that chime plays. After a few days the dog links the chime with the location.
2. **Light cue.** The live station's LED ring glows **blue or yellow**. Dogs distinguish these colours well, but red and green look similar to them, so those are avoided.
3. **Scent cue.** The live station releases a faint food scent from its scent chamber. Scent is a dog's strongest sense, so this is the cue that does most of the work.
4. **Trail cue (advanced).** The owner can lay a short scent trail (a treat-scented cloth wiped along the floor) from the dog's bed to the live station on harder levels.

### Onboarding: the 3-day training mode

The system must be taught to the dog while the owner is home:

- **Day 1:** The live station is placed in plain sight. Owner rewards the dog for visiting it when it chimes.
- **Day 2:** Stations move to different rooms. Owner walks with the dog to the live one.
- **Day 3:** Owner stays out of sight for short periods. The app marks "training complete" when the dog reaches stations alone for 3 chimes in a row.

The app should not allow "Away mode" until training is marked complete.

## 5. A day with Woof Dost

Example for an owner who leaves at 9:00 and returns at 6:30:

| Time | Block | What happens |
| --- | --- | --- |
| 9:15 | **Feed 1: Puzzle** | Station 1 (kitchen) goes live; lid-flip module |
| 9:45 to 11:15 | **Rest** | All stations locked, quiet |
| 11:30 | **Feed 2: Sniff** | Station 2 (hallway); scent-scatter tray |
| 12:15 to 1:45 | **Rest** | Locked |
| 2:00 | **Feed 3: Chew** | Station 3 (living room); long-lasting chew insert |
| 2:45 to 4:15 | **Rest** | Locked; optional calming sound |
| 4:30 | **Feed 4: Chase** | Station 4 (balcony or far room); slide tray |
| 5:15 to 6:00 | **Rest** | Locked |
| 6:10 | **Feed 5: Welcome-home** | Station 5 near the door; owner arrives soon after |

The owner sets the rest duration (20, 30 or 45 minutes minimum) and the number of feeds (3 to 5). The plan changes slightly every day so the dog cannot predict it.

A dog sleeps 12-14 hours a day, so the goal is not constant activity. It is short, rewarding bursts spread through the day, with rest protected in between.

## 6. Game library

Each feed uses one game. The Day Plan rotates through them and raises difficulty only when the dog succeeds consistently.

| Game | How it works | Difficulty |
| --- | --- | --- |
| **Chime Chase** | Dog follows the chime to the live station and eats from an open bowl | Easy |
| **Lid Lift** | Dog flips a lid with nose or paw to reach food | Easy |
| **Spin and Seek** | Rotating wheel with sections; dog spins to line up the food | Medium |
| **Slide Tray** | Dog pushes a tray open with its nose | Medium |
| **Nose-Poke Pad** | Dog presses a pad with its nose a set number of times; the lid then opens | Medium |
| **Sniff Scatter** | Food scattered across a textured tray; dog must sniff it out | Easy to Medium |
| **Pull-Rope** | Dog tugs a rope to release the lid | Medium |
| **Treasure Trail** | A scent trail leads to the station; the dog tracks it | Medium to Hard |
| **Double Lock** | Two simple puzzles must be solved in order | Hard |
| **Chew Block** | Frozen or sticky chew insert that lasts 20-30 minutes | Easy (long-lasting) |

### Adaptive logic

- The weight sensor and activity data tell the system whether the dog ate and how long it took.
- Solved quickly 3 times in a row: move up one level.
- Not touched or abandoned twice: move down one level and notify the owner.
- Uneaten food after 30 minutes: the station relocks, the app logs it, and the watch-list (below) can fire.

## 7. Core features

### 7.1 Routine learning and the Day Plan

- One week of "learning mode" records when the owner leaves and returns (from the phone's location or calendar) and when the dog is usually active.
- The app proposes a Day Plan. The owner can edit any block.
- The system does not record the owner's activities. It only uses departure and arrival signals.

### 7.2 Optional owner voice (safety-checked)

Recorded voice can calm some dogs and unsettle others. So:

- Voice is **off by default**.
- If turned on, the owner records short phrases such as "Puzzle time!" and the device plays one **only at the moment a station goes live**, so the voice means "game starts" and not "owner is nearby". Several owners can record their own phrases.
- **Safety check:** if pacing, whining or door-scratching is detected right after voice plays, voice turns off automatically and the owner is notified.
- There is no on-screen face. A moving face on a screen invites scratching and can damage the product.

### 7.3 Activity tracking

The hub camera or motion sensor records: eating, active play, long inactivity, pacing, excessive barking. Only summaries and short flagged clips are sent to the owner.

### 7.4 Owner Watch-List (behaviour alerts)

The owner adds behaviours to watch for, such as:

- Not eating at a station
- Barking for more than a set number of minutes
- Pacing or scratching at the door
- Unusual stillness
- Going near a restricted area

When one is detected, the owner gets a push notification with a timestamp and short clip.

**Important:** these are *behaviour alerts*, never diagnoses. Wording should be "Bruno hasn't eaten since morning, you may want to check", not "Bruno is ill".

### 7.5 Emergency live video and two-way audio

- The owner taps **"Check on my dog"** in the app to start a live video session from the home camera with two-way audio, so the owner can see the dog and speak to it.
- Used only when the owner chooses, or from an alert such as "not eating" or "unusual stillness".
- Shows video from the home to the owner. Nothing shows the owner's face on any home device.
- **Emergency contacts:** the owner lists a neighbour, family member or vet. A one-tap "Ask someone to check" button sends them a message with the home address and a note.

### 7.6 Bring your own camera (no extra hardware needed)

Owners should not have to buy a camera if they already have one. Three supported options:

1. **PawHub built-in camera** (for owners who have nothing).
2. **Existing Wi-Fi camera** using standard protocols (ONVIF or RTSP), which most home cameras support. Two-way audio depends on the camera model.
3. **Old phone as a camera:** a spare phone running the Woof Dost app in "Camera mode", left on a shelf. This is the cheapest option and works for most households.

## 8. Safety, and do's and don'ts

| Do | Don't |
| --- | --- |
| Train the dog with the owner at home first (3-day onboarding) | Don't enable Away mode before training is complete |
| Use dog-safe, food-grade, chew-resistant materials | Don't use small detachable parts a dog could swallow |
| Keep voice optional and safety-checked | Don't play voice at random times or on a loop |
| Show only behaviour alerts, with neutral wording | Don't claim to diagnose illness |
| Send the owner a clear "station did not open / food not eaten" alert | Don't leave food in a station that failed to open without telling the owner |
| Keep cords and chargers out of reach (batteries are sealed) | Don't use loud sounds; keep chimes quiet and short |
| Store video locally or encrypted; let the owner delete it | Don't keep recordings longer than needed |
| Tell owners to confirm portion plans with their vet | Don't apply the plan to dogs on medical or special diets without vet approval |
| Advise vet or trainer help for signs of separation anxiety | Don't present the product as a cure for anxiety |

## 9. What makes it different

1. It plans the **whole day**, not one toy session.
2. It makes the dog **move between rooms**, adding exercise and variety.
3. It teaches with **sound, light and scent** the dog already understands.
4. Voice is **optional and safety-checked** instead of a default talk button.
5. The owner can add **custom watch-list alerts** and see the dog live on demand.
6. It works with **cameras the owner already has**, including an old phone.

## 10. The online shop

### 10.1 Pages

1. **Home:** hero, three-line pitch, "How a day works" strip, featured bundles.
2. **Product page (Woof Dost):** gallery, how it works, game library, safety, specs, FAQ.
3. **Shop:** all products with filters.
4. **Plan My Dog's Day (quiz):** owner's hours away, dog size, age, energy, chew style, number of owners, home size. Outputs a sample Day Plan and recommends a bundle with an "Add to cart" button.
5. **Demo Lab:** a clearly labelled simulation of the app (see 10.4).
6. **Cart.**
7. **Checkout:** name, phone, email, address, payment (mock), validation.
8. **Order confirmation:** order number and summary.
9. **Order lookup (optional):** enter an email and order number to see an order.

### 10.2 Suggested catalogue (adjust prices as you like)

| Product | Contents | Suggested price |
| --- | --- | --- |
| **Woof Dost Starter** | 1 PawHub + 3 PawStations + 3 starter modules | ₹12,999 |
| **Woof Dost Full** | 1 PawHub + 5 PawStations + 5 modules | ₹18,999 |
| **Extra PawStation** | 1 station | ₹2,499 |
| **Puzzle Module Pack** | 5 inserts (easy, medium, hard) | ₹1,299 |
| **Sniff Scatter Tray** | Textured foraging tray | ₹699 |
| **Chew Block Refills** | 6 refill inserts | ₹499 |
| **PawHub Camera Add-on** | Camera module for the hub | ₹2,999 |

### 10.3 Data model

- **Product:** id, name, slug, description, price, images, category, stock, specs.
- **CartItem:** productId, quantity (kept in the browser).
- **Order:** id, customer name, email, phone, address, items, total, status, created at.
- **QuizResult (optional):** hours away, dog profile, recommended bundle.

### 10.4 Demo Lab (what is real vs simulated)

Be honest in the UI: the shop is real, the hardware is a concept, and the Demo Lab is a simulation. It should show:

- A **Day Plan timeline** generated from the quiz answers.
- A **sample alert** ("Bruno hasn't eaten since 11:30. Check on him?") with buttons to view clip or start a call.
- A **mock video-call screen** (placeholder image of a dog, mute and end-call buttons, labelled "Simulated demo").
- A **watch-list editor** where the visitor adds behaviours to watch for.

Labelling it as simulated protects credibility, and it still shows judges the whole idea working.

## 11. Tech stack and architecture

- **Frontend:** React + Vite + Tailwind CSS, React Router, cart in context with localStorage.
- **Backend (small):** one API for products and orders. A simple option is a serverless function with a lightweight database, so "place order" saves a real record. Fallback if time is short: store orders in a JSON file or a hosted free database.
- **Validation:** client and server side on every form.
- **Deployment:** any free host that gives a live URL (Vercel, Netlify or Cloudflare Pages).
- **Images:** generate with an AI tool outside OpenCode, as the brief allows: hero shot, station close-up, lifestyle shot, exploded diagram, and one image per game if time permits.

## 12. Two-hour plan (few prompts)

Because OpenCode's free models are limited, build in **four large prompts**, testing between each.

| Time | Task |
| --- | --- |
| 0:00 to 0:15 | Generate images; set up repo; paste this document into the project as `SPEC.md` |
| 0:15 to 0:45 | **Prompt 1:** project scaffold, routes, layout, product data (JSON) and Home, Shop and Product pages |
| 0:45 to 1:15 | **Prompt 2:** cart, checkout with validation, order saving, order confirmation |
| 1:15 to 1:40 | **Prompt 3:** Plan My Dog's Day quiz and Demo Lab |
| 1:40 to 1:55 | **Prompt 4:** polish, responsive fixes, empty and error states, deploy |
| 1:55 to 2:00 | Open the live URL and test as a visitor |

### Prompt outlines

- **Prompt 1:** "Read SPEC.md. Create a React + Vite + Tailwind app with routes for Home, Shop, Product, Cart, Checkout, Confirmation, Quiz and Demo Lab. Add products from section 10.2 as JSON. Build Home, Shop and Product pages fully, with working navigation."
- **Prompt 2:** "Add a cart (add, remove, change quantity, persists on refresh). Build checkout with full validation, a mock payment step, and an order API that saves the order and returns an order number. Build the confirmation page."
- **Prompt 3:** "Build the Plan My Dog's Day quiz and generate a Day Plan timeline from the answers using the rules in section 5, with a recommended bundle and Add to cart. Build the Demo Lab with the alert, simulated video call, and watch-list editor from section 10.4."
- **Prompt 4:** "Fix any broken buttons and forms, make every page responsive, add empty states and error messages, add FAQ and safety sections, then prepare for deployment."

## 13. Final checklist before submitting

- [ ] Every button, link and form does what it says
- [ ] Cart persists, quantities update, totals are correct
- [ ] Checkout rejects bad input and accepts good input
- [ ] Order confirmation shows the right order
- [ ] Demo Lab is labelled as a simulation
- [ ] Works on a phone-sized screen
- [ ] Product images load
- [ ] Live URL tested end to end

## 14. Limits and disclaimers (include on the site)

- Woof Dost is a concept product. The shop demonstrates the experience.
- It does not diagnose illness or treat anxiety. Owners should consult a vet or trainer about health or behaviour concerns.
- Feeding plans should be confirmed with the dog's vet, especially for dogs with medical or special dietary needs.
