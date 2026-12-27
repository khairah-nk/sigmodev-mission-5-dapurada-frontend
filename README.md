# DapurAda

**Masak apa yang ada.** Tell DapurAda what is in your kitchen, and it shows which recipes you can cook today.

![DapurAda home page](screenshot.png)

**Live website:** coming soon

This is the website. The API is in [dapurada-backend](https://github.com/khairah-nk/sigmodev-mission-5-dapurada-backend).

Built with React, Vite and React Bootstrap.

## What you can do

- See which recipes are ready to cook, and what is missing from the others
- Add, view, edit and delete recipes
- Give each recipe a category, and show one category at a time
- Send missing ingredients to a grocery list. Press **Bought** to move them to your kitchen.
- Press **Pick for me** when you can't decide
- Earn a stamp for each recipe you cook, and level up from Budak dapur to Ketua dapur
- See which one ingredient would unlock the most recipes

## Run it on your computer

1. Start the API first. The steps are in its README.
2. Run `npm install`.
3. Copy `.env.example` and name the copy `.env`.
4. Run `npm run dev`, then open the address it shows.

`VITE_API_URL` in `.env` is the address of the API, with no `/` at the end.

## Recipe credits

The starter recipes are from [Che Nom](https://www.youtube.com/@CheNom) and [Che Sayang Kitchen](https://www.youtube.com/@chesayangkitchen). Each one links to the original video. Card pictures are the videos' own thumbnails, loaded from YouTube. They belong to the chefs. DapurAda is a student project and is not connected to them.
