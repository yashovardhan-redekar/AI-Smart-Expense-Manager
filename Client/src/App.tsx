
import { useContext } from "react";
import "./App.css";
import ExpenseTracker from "./components/ExpenseTracker";
import ThemeButton from "./components/ThemeButton";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeContext from "./context/ThemeContext";

function AppContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app ${theme}`}>
      <ThemeButton />
      <ExpenseTracker />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
