import { useThemeStore } from "../store/themeStore";

export default function Settings() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  return (
    <div className="space-y-10">

      <h1 className="text-3xl font-semibold">Settings</h1>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl shadow border border-zinc-200 dark:border-zinc-800">

        <h2 className="text-xl font-semibold mb-4">Appearance</h2>

        <div className="flex items-center justify-between">

          <div>
            <p className="font-medium">Theme</p>
            <p className="text-zinc-500 text-sm">
              Switch between light and dark mode
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700"
          >
            {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
          </button>

        </div>
      </div>
    </div>
  );
}
