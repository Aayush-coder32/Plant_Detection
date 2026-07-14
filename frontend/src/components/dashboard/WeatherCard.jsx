import { useEffect, useState } from "react";
import { FiCloud, FiMapPin, FiSun } from "react-icons/fi";
import Card from "../ui/Card";

export default function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation unavailable");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,relative_humidity_2m,weather_code`
          );
          const data = await response.json();
          setWeather({
            temperature: data.current.temperature_2m,
            humidity: data.current.relative_humidity_2m,
          });
        } catch {
          setError("Weather unavailable");
        }
      },
      () => setError("Location blocked")
    );
  }, []);

  return (
    <Card className="h-full">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Weather snapshot</p>
          <h3 className="mt-2 text-xl text-slate-900 dark:text-white">Field conditions</h3>
        </div>
        <FiCloud className="text-2xl text-slate-700 dark:text-brand-100" />
      </div>

      {weather ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-100/90 p-4 dark:bg-white/5">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <FiSun />
              Temperature
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{weather.temperature} deg C</p>
          </div>
          <div className="rounded-2xl bg-slate-100/80 p-4 dark:bg-white/5">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <FiMapPin />
              Humidity
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{weather.humidity}%</p>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          {error || "Fetching live weather using your location..."}
        </p>
      )}
    </Card>
  );
}
