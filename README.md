# Premium macOS-Style TodoApp

A beautiful, light pastel-blue macOS-style Todo Application built with **Next.js 13**, **TypeScript**, and **Tailwind CSS**. It runs entirely client-side using `localStorage` to save and persist your tasks.

## Preview

---

<img width="1469" height="694" alt="Image" src="https://github.com/user-attachments/assets/cca673b1-b82d-4dc7-bbed-30ea486ed8b5" />

---

<img width="1469" height="716" alt="Image" src="https://github.com/user-attachments/assets/1e90ab15-8558-4d68-929f-8f156e227ff8" />

---

---

## Getting Started

### Installation
1. Clone this repository (if not already done).
2. Install the project dependencies:
   ```bash
   npm install
   ```

### Running the App
1. Start the local development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)** (or the port shown in your terminal).

---

## Key Customization Details

### 👤 Username & Socials
The user name **"Rehan"** is defined in the following file:
- **File:** [src/app/page.tsx](file:///Users/rehanazim/Documents/self%20learning/nextjs/TodoApp/src/app/page.tsx)
- **Line Reference:** Line 41–43

#### Profiles:
- **LinkedIn:** [rehan-azim-64602a224](https://www.linkedin.com/in/rehan-azim-64602a224/)
- **X (Twitter):** [@for_rehanazim](https://x.com/for_rehanazim)

- **Code snippet:**
  ```tsx
  <h1 className="font-semibold text-lg tracking-tight text-gray-800">
    Hello, <span className="text-indigo-600 font-bold">Rehan</span>
  </h1>
  ```

---

## Features
- **macOS Window Interface:** Includes Traffic Light controls, settings gears, and a sleek title header.
- **Glassmorphic Cards:** Translucent panels with deep soft shadows and elegant borders.
- **No Login Required:** Authenticating middleware and database layers have been removed; task saving works directly and instantly on local storage.
- **Filter Tabs:** Easily switch between All Tasks, Active, and Completed filters using the segment control.
