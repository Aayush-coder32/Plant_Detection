import { FiDownload, FiVolume2, FiVolumeX } from "react-icons/fi";
import { useApp } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { useSpeech } from "../../hooks/useSpeech";
import { downloadPredictionReport } from "../../utils/report";
import Button from "../ui/Button";
import Card from "../ui/Card";

export default function PredictionInsightCard({ prediction, engineNotice }) {
  const { language } = useApp();
  const { user } = useAuth();
  const { isSpeaking, speak, stop } = useSpeech(language);

  if (!prediction) {
    return (
      <Card className="flex h-full min-h-[420px] items-center justify-center text-center">
        <div>
          <p className="pill">Ready for analysis</p>
          <h3 className="mt-4 text-2xl text-slate-900 dark:text-white">Prediction insights will appear here</h3>
          <p className="mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
            After you upload a leaf image, Plant Vision Detection System will estimate disease confidence and generate treatment guidance.
          </p>
        </div>
      </Card>
    );
  }

  const speechText = `${prediction.disease} detected in ${prediction.crop} with ${prediction.confidence} percent confidence. Treatment recommendation: ${prediction.treatment}`;

  return (
    <Card>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Prediction result</p>
          <h3 className="mt-2 text-3xl text-slate-900 dark:text-white">{prediction.disease}</h3>
          <div className="mt-4 inline-flex rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            {prediction.confidence}% confidence
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => (isSpeaking ? stop() : speak(speechText))}
            className="gap-2"
          >
            {isSpeaking ? <FiVolumeX /> : <FiVolume2 />}
            {isSpeaking ? "Stop audio" : "Voice output"}
          </Button>
          <Button
            variant="secondary"
            onClick={() => downloadPredictionReport(prediction, user)}
            className="gap-2"
          >
            <FiDownload />
            PDF report
          </Button>
        </div>
      </div>

      <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/5">
        <div className="h-full rounded-full bg-slate-900 dark:bg-brand-700" style={{ width: `${prediction.confidence}%` }} />
      </div>

      {engineNotice && (
        <div className="mt-4 rounded-2xl border border-stone-300 bg-stone-100/80 px-4 py-3 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-900/30 dark:text-stone-200">
          {engineNotice}
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <DetailBlock label="Description" value={prediction.description} />
        <DetailBlock label="Treatment" value={prediction.treatment} />
        <DetailBlock label="Prevention" value={prediction.prevention} />
        <DetailBlock label="Fertilizer" value={prediction.fertilizer} />
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Similar diseases</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {prediction.similar_diseases.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-300/80 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

function DetailBlock({ label, value }) {
  return (
    <div className="rounded-[1.5rem] bg-slate-100/80 p-4 dark:bg-white/5">
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</p>
      <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{value}</p>
    </div>
  );
}
