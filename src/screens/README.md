# Screens

The UI for each screen lives here. Files in `src/app/` are routes only: Expo Router
turns every file there into a URL, so each route is a one-line re-export of a screen.
Tab screens live in `src/app/(tabs)/` (the folder name in parentheses doesn't appear in the URL);
the Add supplement flow in `src/app/add/` opens on top of the tabs.

| Route         | Screen                                          | Owner   |
| ------------- | ----------------------------------------------- | ------- |
| `/`           | `today-screen.tsx`                              | Mina    |
| `/biometrics` | `biometrics-screen.tsx`                         | Curtis  |
| `/insights`   | `insights-screen.tsx`                           | Mina    |
| `/add`        | `add-supplement/pick-supplement-screen.tsx`     | Yassine |
| `/add/[id]`   | `add-supplement/schedule-supplement-screen.tsx` | Yassine |

To add a screen: create it here, then add a route file in `src/app/` that re-exports it.
