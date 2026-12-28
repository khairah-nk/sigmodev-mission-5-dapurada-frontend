# AnakMakanApa

**Masak apa yang ada.** Tell AnakMakanApa what is in your kitchen, and it shows which baby and toddler recipes you can cook today, for ages 6 months to 2 years.

![AnakMakanApa home page](screenshot.png)

**Live website:** https://sigmodev-mission-5-dapurada-fronten.vercel.app

This is the website. The API is in [dapurada-backend](https://github.com/khairah-nk/sigmodev-mission-5-dapurada-backend).

Built with React, Vite and React Bootstrap.

## What you can do

- See which recipes are ready to cook, and what is missing from the others
- Add, view, edit and delete recipes
- Choose your child's age, and see only recipes for that age
- See estimated calories, protein and iron
- Turn on the Admin switch to show the Edit and Delete buttons. It only hides buttons and is not a login.
- Give each recipe a category, and show one category at a time
- Send missing ingredients to a grocery list. Press **Bought** to move them to your kitchen.
- Press **Pick for me** when you can't decide
- Earn a stamp for each recipe you cook, and level up from Baru mula to Legenda dapur

## Run it on your computer

1. Start the API first. The steps are in its README.
2. Run `npm install`.
3. Copy `.env.example` and name the copy `.env`.
4. Run `npm run dev`, then open the address it shows.

`VITE_API_URL` in `.env` is the address of the API, with no `/` at the end.

## API endpoints

The website gets and saves all its data through these endpoints. Every request goes through `sendRequest` in `src/services/api.js`.

**Live API:** https://sigmodev-mission-5-dapurada-backend.vercel.app

### Recipes

| Method | Address | What it does | When the website uses it |
|---|---|---|---|
| GET | `/recipes` | Get all recipes, newest first | The page opens |
| GET | `/recipes/:id` | Get one recipe | You press **View** |
| POST | `/recipes` | Add a recipe | You save a new recipe |
| PATCH | `/recipes/:id` | Edit a recipe. Send only what changed. | You save an edited recipe |
| PATCH | `/recipes/:id/cooked` | Add 1 to the cooked count | You mark a recipe as cooked |
| DELETE | `/recipes/:id` | Delete a recipe | You press **Delete** |

### Kitchen and grocery items

| Method | Address | What it does | When the website uses it |
|---|---|---|---|
| GET | `/items` | Get all items | The page opens |
| POST | `/items` | Add an item | You add to your kitchen or grocery list |
| PATCH | `/items/:id` | Change an item's status | You press **Bought** |
| DELETE | `/items/:id` | Remove an item | You remove an item |

`:id` is the number of the recipe or item, for example `/recipes/1`.

### Example: add a recipe

Send this to `POST /recipes`:

```json
{
  "name": "Telur Dadar",
  "category": "Egg",
  "age": "1-2 years",
  "chef": "Mak",
  "ingredients": ["egg", "onion"],
  "instructions": "Beat the eggs, add the onion, then fry.",
  "video_url": "https://www.youtube.com/",
  "calories": 95,
  "protein": 7,
  "iron": 1.3
}
```

Only `name`, `category`, `age` and `ingredients` are required. `age` must be `6-8 months`, `9-11 months` or `1-2 years`.

The API replies with status 201 and the saved recipe, including its new `id` and `times_cooked`.

### Example: add an item

Send this to `POST /items`:

```json
{ "name": "egg", "status": "have" }
```

`status` is `have` (in the kitchen) or `to_buy` (on the grocery list).

### Errors

When something goes wrong, the API sends a message, and the website shows it on the page:

```json
{ "error": "Recipe not found" }
```

| Status | Meaning |
|---|---|
| 400 | Something you sent is missing or wrong |
| 404 | Not found |
| 500 | Something went wrong on the server |

## Folders

- `src/components`: the parts of the page, such as the header and the recipe card
- `src/services`: `api.js`, which sends requests to the API
- `src/utils`: helper functions, and the lists of ages, categories and ingredients

## Recipe credits

- **Baby recipes:** Amalina Mohd Daud, Baby Led Weaning Baby Kaiya's Tummy, Bento Noods, c4cooking, Cerita Jasmine, Ciera Sideri, Dapur Emak Benjamin di Jerman, NikomoguBaby&Kids and Sajian Sedap
- **Family recipes we adapted for toddlers:** [Che Nom](https://www.youtube.com/@CheNom) and [Che Sayang Kitchen](https://www.youtube.com/@chesayangkitchen)
- **Ideas for what to cook:** *200 Resipi Baby Real Food* by JomEbook. The recipes themselves come from the videos.
- Every recipe links to its video. The steps are written in our own words.
- Card pictures are the videos' own thumbnails, loaded from YouTube. They belong to the creators.

AnakMakanApa is a student project and is not connected to them.

## Please note

Ages are only a guide, and nutrition numbers are estimates worked out from the amounts and typical USDA food values. This is not medical advice. Ask your doctor about allergies and feeding.
