import { useEffect, useState } from "react";
import api from "../api/client";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useApp } from "../context/AppContext";

export default function HistoryPage() {
  const { t } = useApp();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [items, setItems] = useState([]);

  const loadHistory = async () => {
    const query = new URLSearchParams();
    if (search) {
      query.set("search", search);
    }
    if (status !== "all") {
      query.set("status", status);
    }
    const { data } = await api.get(`/history?${query.toString()}`);
    setItems(data.items);
  };

  useEffect(() => {
    loadHistory().catch(() => {});
  }, [search, status]);

  const removeItem = async (id) => {
    await api.delete(`/history/${id}`);
    await loadHistory();
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          <input
            className="input-shell"
            placeholder={`${t("common.search")} disease...`}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select className="input-shell" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All records</option>
            <option value="healthy">{t("common.healthy")}</option>
            <option value="diseased">{t("common.diseased")}</option>
          </select>
        </div>
      </Card>

      <div className="space-y-4">
        {items.length ? (
          items.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.crop} | {new Date(item.created_at).toLocaleString()}
                  </p>
                  <h2 className="mt-2 text-2xl text-slate-900 dark:text-white">{item.disease}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.similar_diseases.map((disease) => (
                      <span
                        key={disease}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-200"
                      >
                        {disease}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-200">
                    {item.confidence}% confidence
                  </div>
                  <Button variant="secondary" onClick={() => removeItem(item.id)}>
                    {t("common.delete")}
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card>
            <p className="text-sm text-slate-500 dark:text-slate-400">No prediction history found for the current filters.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
