import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../api/client";
import Card from "../components/ui/Card";

const PIE_COLORS = ["#4e6653", "#64748b"];

function EmptyChartState({ title, message }) {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-200/80 bg-slate-50/70 px-6 text-center dark:border-white/10 dark:bg-white/5">
      <p className="text-base font-semibold text-slate-900 dark:text-white">{title}</p>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">{message}</p>
    </div>
  );
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    api.get("/analytics").then(({ data }) => setAnalytics(data)).catch(() => {});
  }, []);

  if (!analytics) {
    return (
      <Card>
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading analytics...</p>
      </Card>
    );
  }

  const summary = analytics.summary || {
    total_predictions: 0,
    healthy_plants: 0,
    diseased_plants: 0,
  };
  const hasPredictions = summary.total_predictions > 0;
  const hasDiseaseCategories = analytics.top_diseases.length > 0;
  const hasMonthlyData = analytics.monthly_predictions.length > 0;

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="h-[380px]">
        <p className="text-sm text-slate-500 dark:text-slate-400">Healthy vs diseased</p>
        <h2 className="mt-2 text-xl text-slate-900 dark:text-white">Plant health distribution</h2>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-100/80 p-4 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Healthy</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{summary.healthy_plants}</p>
          </div>
          <div className="rounded-2xl bg-slate-100/80 p-4 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Diseased</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{summary.diseased_plants}</p>
          </div>
        </div>
        <div className="mt-6 h-[220px]">
          {hasPredictions ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.healthy_vs_diseased} dataKey="value" nameKey="name" outerRadius={86}>
                  {analytics.healthy_vs_diseased.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChartState
              title="No prediction data yet"
              message="Run a few predictions and this chart will show the healthy versus diseased split."
            />
          )}
        </div>
      </Card>

      <Card className="h-[380px]">
        <p className="text-sm text-slate-500 dark:text-slate-400">Most common disease</p>
        <h2 className="mt-2 text-xl text-slate-900 dark:text-white">Top disease categories</h2>
        <div className="mt-6 h-[280px]">
          {hasDiseaseCategories ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.top_diseases} layout="vertical" margin={{ left: 12, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={140}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Bar dataKey="count" fill="#425645" radius={[0, 10, 10, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChartState
              title="No disease categories yet"
              message="Once diseased plants are detected, the most frequent categories will appear here."
            />
          )}
        </div>
      </Card>

      <Card className="xl:col-span-2">
        <p className="text-sm text-slate-500 dark:text-slate-400">Prediction trends</p>
        <h2 className="mt-2 text-xl text-slate-900 dark:text-white">Monthly prediction volume</h2>
        <div className="mt-6 h-[320px]">
          {hasMonthlyData ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.monthly_predictions}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#475569" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChartState
              title="No monthly trend yet"
              message="Your prediction activity over time will show up here after the first saved diagnosis."
            />
          )}
        </div>
      </Card>
    </div>
  );
}
