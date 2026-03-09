# Theme Switcher using React Context API 🌓

This is a React application built with [Vite](https://vitejs.dev/) that demonstrates how to implement a global Theme Switcher (Light/Dark mode) using the **React Context API**. 

## 🚀 Features
- Global state management using `ThemeContext`.
- Toggle between Light and Dark themes.
- Clean and modular folder structure.
- Fast development environment powered by Vite.

## 🛠️ Technologies Used
- React (with Hooks like `useState`, `useContext`)
- Context API
- Vite
- CSS / Tailwind CSS (if applicable)

## 📂 Project Structure
Based on the components directory:
- `src/components/context/ThemeContext.jsx` - Contains the Context Provider and logic for theme state.
- `src/components/button/SwitchButton.jsx` - The button component used to toggle the theme.
- `src/components/card/CardBox.jsx` - A sample UI card component to display how the theme affects the UI.

## 💻 How to Run Locally

Follow these steps to run the project on your local machine:

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>


   1=> Navigate to the project directory:
       cd your-repo-name
   2=> Install dependencies:
       npm install
   3=> Start the development server:
       npm run dev
   4=> Open your browser and visit http://localhost:5173/ (or the port Vite provides).