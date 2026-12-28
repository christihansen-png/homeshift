# 🏡 HomeShift

**Plan a room before you lift a thing.**

HomeShift is a web app for homeowners and home stagers to lay out furniture
room by room, using real measurements. Users never do math: enter each wall's
length, drop in furniture, and drag it around until it feels like home.

## Why I built it

Ever since I was a kid, I've loved rearranging my room. A fresh layout made
the space feel new and kept it cleaner, and I just love change. But every
makeover started the same way: sketching my room on a piece of paper,
guessing at measurements, and erasing until something fit. Even with a plan
on paper, I'd still end up moving the same pieces again and again, because a
guess or a bit of math was off. (My trick was sitting on the floor and
pushing the dresser with my legs to save my back!) HomeShift is the tool I always wished I had,
and it's built for anyone who'd rather plan the move than push the couch
around ten times.

🔗 **Live demo:** https://homeshift.vercel.app

![HomeShift screenshot](./screenshot.png)

## Features

- **Houses → rooms → furniture.** Each house is its own "packet" with its own rooms.
- **Add a house** with address, beds and baths; bedrooms, bathrooms, kitchen,
  living room and more are created automatically at standard sizes.
- **Build any room shape** by entering each wall's length and which way it turns.
  The app warns you if the walls don't meet.
- **Drag, rotate and lock furniture.** Live distance-to-wall labels while you drag.
  Locked pieces (counters, fridge, toilet) block other pieces.
- **20+ furniture types** (beds with size picker and pillows, L-shaped desks,
  round rugs and tables, kitchen and bath fixtures).
- **My Garage:** a stager's own furniture inventory, ready to drop into any room,
  or save a piece from a room into the garage.
- **Search** houses by address or name.
- **Saves automatically** in the browser (localStorage).
- Works on phones and tablets.

## Built with

- React 19 + Vite
- React Router
- SVG for drawing rooms and furniture (1 inch = 3 px)
- Plain CSS (custom "Sage Studio" palette)

## Run it locally

```bash
git clone https://github.com/christihansen-png/homeshift.git
cd homeshift
npm install
npm run dev
```

## What's next

- Door swing space that furniture can't block
- Stairs, steps and multiple floor levels
- A measuring tool to check the distance between any two points
- Windows, doors and closets on any wall
- Rename and add rooms on the house page
- Accounts and cloud saving, then iOS and Android apps
- 3D view

## About

Built by **Christi Moore**. After 20 years in retail, I'm changing careers into
front-end development, and HomeShift is my first original React app: not a
tutorial copy, but my own idea from start to finish. I've downloaded plenty of
room-planning apps that were so complicated they were hard to use, so I set
out to build one that's simple, friendly and actually works.

I designed and wrote the app myself, and used an AI tutor (Claude) as an
editor and trainer: it reviewed my code, explained new concepts, and helped me
level up in areas I hadn't learned yet.

💼 [Connect with me on LinkedIn](https://www.linkedin.com/in/christina-hansen-moore-bba62b43a/)
