# AI Starter Game Content Template

This project is the reusable engine for books 02-06. Keep the interface,
progression, battle, shop, achievement, equipment, and certificate systems.
Replace only the content layer and visual theme for each book.

## Required Book Data

- Book number and localized title in `zh`, `en`, and `ms`
- One clean chapter-map background
- 12 localized level records
- 12 equipment records with icons, descriptions, and stat bonuses
- Five questions per level
- Teacher prompt, observation point, and activity for every level
- Four themed monsters and battle reward values
- Certificate title and completion statement

## Level Record

Each level must provide:

1. Title
2. Knowledge concept
3. Student mission
4. Teacher discussion question
5. Teacher observation point
6. Reward name
7. Five interactive questions

Supported interaction patterns include multiple choice, classification,
sequence ordering, visual recognition, sound recognition, and scanning.

## Progression Rules

- Levels unlock in order.
- Every level awards 0-3 stars.
- Three stars automatically equips that level's treasure.
- Equipment stats affect monster battles.
- Achievements and battles award star coins.
- The shop spends star coins on consumables and permanent upgrades.
- Twelve equipped treasures unlock the book certificate.

## Localization Rule

Visible text must come from the language data. Artwork should not contain
language-specific text unless three localized image variants are supplied.

## Production Checklist

- No placeholder or prototype copy
- All 12 levels playable
- Chinese, English, and Malay layouts verified
- Desktop and mobile layouts verified
- Progress survives reload
- Reset requires two clicks
- Certificate unlock condition tested
- No browser console errors
