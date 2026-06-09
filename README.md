# Solo Leveling System

A Solo Leveling-inspired mobile app built with Expo and React Native. The experience is styled like an in-world hunter interface, with daily quest tracking, rank progression, status windows, and shadow-themed presentation.

## Features

- Daily quest screen with swipe actions for complete or skip
- Hunter onboarding flow with profile selection
- Status window with rank re-evaluation and stat tracking
- Shadow-themed UI inspired by dungeon, system, and monarch motifs
- Audio-backed lore and system feedback moments

## Stack

- Expo
- React Native
- TypeScript
- Zustand

## Run Locally

```bash
npm install
npx expo start
```

For iPhone Expo Go on the same Wi-Fi network:

```bash
REACT_NATIVE_PACKAGER_HOSTNAME=<your-local-ip> npx expo start --host lan --port 8085 --clear
```

## Project Notes

This project is inspired by the tone and progression fantasy of Solo Leveling, while using original app UI, text treatment, and locally managed assets inside the codebase.

## License

MIT
