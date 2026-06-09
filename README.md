# Solo Leveling System

A dark, Solo Leveling-inspired hunter interface built with Expo, React Native, and TypeScript.

The app frames daily productivity like an in-world System window: accept quests, track stat growth, move through rank-style progression, and navigate a shadow-themed mobile UI designed for Expo Go.

## Features

- Daily quest flow with swipe-to-complete and swipe-to-skip interactions
- Hunter onboarding with name entry and character selection
- Status window with tracked attributes, rank logic, and progression feedback
- Shadow-themed interface with darker system panels and in-world copy
- Lore intro and audio-backed system moments for a more immersive feel

## Screens

- `Lore Intro`: awakening-style entry into the System
- `Hunter Login`: create or select your hunter identity
- `Daily Quest Window`: complete or skip quests and update progression
- `Status Window`: inspect stats, rank thresholds, and recent records
- `Shadow Army`: themed progression surface for the shadow side of the app

## Tech Stack

- Expo
- React Native
- TypeScript
- Zustand

## Getting Started

```bash
npm install
npx expo start
```

For iPhone Expo Go on the same Wi-Fi network, start Expo with your local IP:

```bash
REACT_NATIVE_PACKAGER_HOSTNAME=<your-local-ip> npx expo start --host lan --port 8085 --clear
```

Then scan the QR code from Expo Go.

## Design Direction

This project leans into a dark dungeon-monitor aesthetic: deep navy surfaces, icy system blue accents, rank-focused UI labels, and progression language inspired by hunter awakening and quest penalties.

## Inspiration Note

This app is inspired by the progression fantasy and interface tone associated with Solo Leveling, while using original app structure, UI treatment, and locally managed project assets.

## License

Released under the MIT License. See [LICENSE](/Users/raghav/Downloads/solo-leveling/LICENSE).
