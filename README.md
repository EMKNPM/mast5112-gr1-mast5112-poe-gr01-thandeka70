# Chef Christoffel's Kitchen - Mobile Menu Management App

A cross-platform mobile application built with React Native and Expo, designed to help chefs and kitchen managers create, organize, search, analyze statistics, and manage their restaurant menu items seamlessly.

---

## ✨ Features

* **Welcome Homepage:** A clean entry screen featuring custom full-screen branding, imagery, and smooth fade-in animations (`Animated` API) to welcome users into the portal.
* **User Profile Login:** Captures and validates the chef's personal details (First Name, Surname, and Phone Number) before granting secure access to the menu management system.
* **Menu Items Dashboard:** Displays a comprehensive list of current dishes with their pricing and course categories.
* **Menu Statistics & Overview:** Automatically calculates and displays real-time menu metrics, including total dish count, average item price, and a course breakdown tally (Starters, Mains, and Desserts).
* **Course Category Filtering:** Interactive filter chips ('All', 'Starter', 'Main', 'Dessert') allowing instant categorization alongside real-time name searching.
* **Add & Edit Dishes:** Dedicated input forms featuring text inputs for dish names, multi-line inputs for ingredient descriptions, course selection pickers (`@react-native-picker/picker`), and numeric price fields with validation.
* **Detailed View Screen:** Reviews finalized dish details before pushing them live to the active menu list.
* **Item Management:** Robust CRUD options to delete or update existing culinary entries with automated state synchronization.

---

## 🛠️ Tech Stack & Libraries

* **Framework:** React Native (via Expo)
* **Navigation:** `@react-navigation/native` & `@react-navigation/native-stack`
* **UI Components:** `react-native-safe-area-context`, `@react-native-picker/picker`
* **Animations:** React Native Animated API (`FadeInView`)

---

## 📱 Application Flow

1. **Homepage** $\rightarrow$ Click **Start** to access the system.
2. **User Login Screen** $\rightarrow$ Enter your First Name, Surname, and Phone Number, then click **Continue**.
3. **Menu Items Screen** $\rightarrow$ View existing dishes, inspect the **Menu Overview & Statistics** card, use course filter chips, search by name, or tap **+ Add New Dish**.
4. **Add New Dish Screen** $\rightarrow$ Fill out the name, description, category picker, and price, then click **Save Dish**.
5. **Dish Details Screen** $\rightarrow$ Review your dish summary, then click **Proceed to Menu Items** to update the live list.

---

## 🚀 Installation & Setup

1. Clone the repository or open the project folder in your code editor (e.g., VS Code).
2. Install dependencies by running:
   ```bash
   npm install
3. Then run your application by :
   npx expo start

# Youtube Video Link: 
https://youtu.be/R_icRuRioA4

# References
GeekMode School of React Native, 2022.Learn React Native and Create a custom picker. [online video] Available at:https://eur03.safelinks.protection.outlook.com/?url=https%3A%2F%2Fyoutu.be%2FskOeXVsfxLk%3Fsi%3DGoM3015NO9vlcKq6&data=05%7C02%7CST10505979%40myemeris.edu.za%7Ca48b7806d59b42f4e21808df288425b2%7Ce10c8f44f469448fbc0dd781288ff01b%7C0%7C0%7C639274220176030534%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zMiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=bM0VHa0c3eLbeN6e7T6xkqEH6tIjRXsxz6oykbchQHg%3D&reserved=0 [Accessed 9 October 2026]


Nyeche C,2026.FlatList — Rendering Lists of Data | React Native Beginner Tutorial.[online video] Available at:https://youtu.be/hyi20KBZwZM?si=95AwhO-HkDx7OG7w [Accessed 9 October 2026]


Debnath P,2023.How to Create Search Filter in React Native | Search in FlatList.[online video] Available at:https://youtu.be/Q4S9M9rJAxk?si=4VU1_Tcy9uPPFfY7 [Accessed 9 October 2026]

Academind (2026) React Native vs Flutter – What to choose. Available at: https://www.youtube.com/@academind (Accessed: 15 November 2026).

HeroDev (2026) How to Navigate Between Two Screens in React Native (React Navigation Tutorial). Available at:https://www.youtube.com/watch?v=0_v4y4w8h_8 (Accessed: 15 November 2026).

MissCoding (2026) How to Set Background Image in React Native Apps - ImageBackground Component and Resize Modes. Available at: https://www.youtube.com/watch?v=pwzENbUVv4A (Accessed: 15 November 2026).

StrockCake,2026. Chef Preparing Dish.Pinterest.[image online]. Available at: https://i.pinimg.com/1200x/70/16/45/7016456d08027365222999c9d5c7ceda.jpg [Accessed 15 November 2026].

Net Ninja (2026) Full React Tutorial #14 - useEffect Hook (the basics). Available at: https://www.youtube.com/watch?v=gv9ugDJ1ynU (Accessed: 15 November 2026).

PedroTech (2026) All React Hooks Explained - React Hooks Tutorial. Available at: https://www.youtube.com/watch?v=7Xz6q_sJ5A4 (Accessed: 15 November 2026).

Programming with Mosh (2026) React Native Tutorial for Beginners - Build a React Native App. Available at: https://www.youtube.com/watch?v=0-S5a0eXPoc (Accessed: 15 November 2026).

React Native Documentation (2026). Image - React Native. Available at: https://reactnative.dev/docs/image (Accessed: 15 November 2026).

React Native Documentation (2026). Layout Props (Positioning). Available at: https://reactnative.dev/docs/layout-props (Accessed: 15 November 2026).

React Documentation (2026). Updating Arrays in State – React. Available at: https://react.dev/learn/updating-arrays-in-state (Accessed: 15 November 2026).

React Documentation (2026). State: A Component’s Memory. Available at: https://react.dev/learn/state-a-components-memory (Accessed: 15 November 2026).

MDN Web Docs (2026). Array.prototype.reduce() - JavaScript | MDN. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce (Accessed: 15 November 2026).

MDN Web Docs (2026). Number.prototype.toFixed() - JavaScript | MDN. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed (Accessed: 15 November 2026).

MDN Web Docs (2026). String.prototype.toLowerCase() - JavaScript | MDN. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase (Accessed: 15 November 2026).

MDN Web Docs (2026). String.prototype.includes() - JavaScript | MDN. Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes (Accessed: 15 November 2026).

React Documentation (2026). Responding to Events – React. Available at: https://react.dev/learn/responding-to-events (Accessed: 15 November 2026).

React Documentation (2026). Synchronizing with Effects – React. Available at: https://react.dev/learn/synchronizing-with-effects (Accessed: 15 November 2026).

React Navigation Documentation (2026). Passing parameters to routes. Available at: https://reactnavigation.org/docs/passing-data (Accessed: 15 November 2026)
