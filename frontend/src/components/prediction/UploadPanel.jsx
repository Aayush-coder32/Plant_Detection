import { useMemo, useState } from "react";
import { FiCamera, FiImage, FiUploadCloud } from "react-icons/fi";
import Button from "../ui/Button";
import Card from "../ui/Card";

const crops = [
  "Apple",
  "Blueberry",
  "Cherry",
  "Corn",
  "Grape",
  "Orange",
  "Peach",
  "Bell Pepper",
  "Potato",
  "Raspberry",
  "Soybean",
  "Squash",
  "Strawberry",
  "Tomato"
];

export default function UploadPanel({ onPredict, loading }) {
  const [file, setFile] = useState(null);
  const [cropHint, setCropHint] = useState("Tomato");

  const preview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file || loading) {
      return;
    }

    await onPredict({ file, cropHint });
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Prediction module</p>
          <h3 className="mt-2 text-xl text-slate-900 dark:text-white">Upload leaf image</h3>
        </div>
        <FiUploadCloud className="text-2xl text-slate-700 dark:text-brand-100" />
      </div>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-[2rem] border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-brand-700">
            <FiImage className="text-2xl" />
          </div>
          <p className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
            Drag, drop, or tap to select an image
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Supports JPG, PNG, JPEG, and WEBP. Camera capture works on mobile.
          </p>
        </label>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            Crop hint
          </label>
          <select className="input-shell" value={cropHint} onChange={(event) => setCropHint(event.target.value)}>
            {crops.map((crop) => (
              <option key={crop} value={crop}>
                {crop}
              </option>
            ))}
          </select>
        </div>

        {preview && (
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/70 dark:border-white/10">
            <img src={preview} alt="Preview" className="h-64 w-full object-cover" />
          </div>
        )}

        <Button className="w-full" disabled={!file || loading} type="submit">
          {loading ? "Analyzing..." : "Analyze leaf"}
        </Button>

        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
          <FiCamera />
          Camera-friendly mobile workflow included
        </div>
      </form>
    </Card>
  );
}
