import { useEffect, useState } from "react";
import { FiAlertTriangle, FiArrowUpRight } from "react-icons/fi";
import api from "../api/client";
import StatCard from "../components/dashboard/StatCard";
import WeatherCard from "../components/dashboard/WeatherCard";
import UploadPanel from "../components/prediction/UploadPanel";
import PredictionInsightCard from "../components/prediction/PredictionInsightCard";
import Card from "../components/ui/Card";
import { useApp } from "../context/AppContext";

export default function DashboardPage() {
  const { t } = useApp();
  const [prediction, setPrediction] = useState(null);
  const [engineNotice, setEngineNotice] = useState("");
  const [history, setHistory] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loadingPrediction, setLoadingPrediction] = useState(false);

  const loadDashboard = async () => {
    const [{ data: historyData }, { data: analyticsData }] = await Promise.all([
      api.get("/history?limit=5"),
      api.get("/analytics"),
    ]);

    setHistory(historyData.items);
    setAnalytics(analyticsData);
  };

  useEffect(() => {
    loadDashboard().catch(() => {});
  }, []);

  const handlePredict = async ({ file, cropHint }) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("crop_hint", cropHint);
    setLoadingPrediction(true);

    try {
      const { data } = await api.post("/predict", formData);
      setPrediction(data.prediction);
      setEngineNotice(data.engine_notice || "");
      await loadDashboard();
    } finally {
      setLoadingPrediction(false);
    }
  };

  const summary = analytics?.summary || {
    total_predictions: 0,
    healthy_plants: 0,
    diseased_plants: 0,
    average_confidence: 0,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl text-slate-900">{t("dashboard.title")}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">
          {t("dashboard.subtitle")}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total predictions" value={summary.total_predictions} accent="bg-sky-100" />
        <StatCard label="Healthy plants" value={summary.healthy_plants} accent="bg-emerald-100" />
        <StatCard label="Diseased plants" value={summary.diseased_plants} accent="bg-amber-100" />
        <StatCard label="Avg confidence" value={`${summary.average_confidence}%`} accent="bg-rose-100" />
      </div>

      {analytics?.alerts?.length ? (
        <Card className="border-amber-200 bg-amber-50/90">
          <div className="flex items-start gap-3">
            <FiAlertTriangle className="mt-1 text-xl text-amber-700" />
            <div>
              <p className="font-semibold text-slate-900">{analytics.alerts[0].title}</p>
              <p className="mt-1 text-sm text-slate-700">{analytics.alerts[0].message}</p>
            </div>
          </div>
        </Card>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <UploadPanel onPredict={handlePredict} loading={loadingPrediction} />
        <PredictionInsightCard prediction={prediction} engineNotice={engineNotice} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{t("dashboard.recent")}</p>
              <h3 className="mt-2 text-xl text-slate-900">Latest diagnosis log</h3>
            </div>
            <a href="/app/history" className="text-sm font-semibold text-brand-600 dark:text-brand-300">
              View all
            </a>
          </div>

          <div className="mt-6 space-y-4">
            {history.length ? (
              history.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-[1.5rem] border border-slate-200/80 bg-slate-100/80 p-4 dark:border-white/10 dark:bg-white/5 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.disease}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.crop} | {new Date(item.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.healthy
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.confidence}% confidence
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">Your recent predictions will appear here.</p>
            )}
          </div>
        </Card>

        <div className="grid gap-6">
          <WeatherCard />
          <Card>
            <p className="text-sm text-slate-500">Nearby support</p>
            <h3 className="mt-2 text-xl text-slate-900">Find agriculture centers near you</h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Open a maps search to connect with nearby extension offices, crop advisors, or agriculture centers when disease pressure escalates.
            </p>
            <a
              href="https://www.google.com/maps/search/agriculture+extension+center+near+me"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-6 gap-2"
            >
              Open maps search
              <FiArrowUpRight />
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
}
