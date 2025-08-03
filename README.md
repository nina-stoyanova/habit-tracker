# 📘 Habit Tracker App – Specifications

## 🧠 Concept

A simple habit tracker to help users monitor daily or weekly habits. Users can:

- Add/edit/delete habits
- Mark habits as completed for today
- View today's progress
- (Optionally) view past progress

---

## 🛠️ Tech Stack

- **React**
- **Redux Toolkit** – for state management
- **Material UI (MUI)** – for UI components
- **LocalStorage** – for basic persistence

---

## 📁 Folder Structure

```
habit-tracker/
├── public/
├── src/
│   ├── components/
│   ├── features/habits/
│   ├── app/
│   │   └── store.js
│   ├── styles/
│   ├── App.jsx
│   └── index.js
```

---

## 📦 Redux Setup

### src/app/store.js

```js
import { configureStore } from "@reduxjs/toolkit";
import habitsReducer from "../features/habits/habitsSlice";

export const store = configureStore({
  reducer: {
    habits: habitsReducer,
  },
});
```

---

## 🌐 Entry Point

### src/index.js

```js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./app/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

---

## ✨ Planned Features

### MVP

- [ ] Add a new habit (input + save)
- [ ] List of all habits
- [ ] Mark a habit done for today
- [ ] Show today’s % completion

### Bonus

- [ ] Calendar or weekly view
- [ ] Stats (e.g., streaks)
- [ ] Reminders / notifications
- [ ] Dark/light mode toggle

---

## 📦 Dependencies Installation

```bash
npm install @mui/material @emotion/react @emotion/styled
npm install @reduxjs/toolkit react-redux
npm install @mui/icons-material  # optional
```
