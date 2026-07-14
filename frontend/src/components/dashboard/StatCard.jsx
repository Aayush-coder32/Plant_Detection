import Card from "../ui/Card";

export default function StatCard({ label, value, accent }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`h-14 w-14 rounded-2xl ${accent}`} />
      </div>
    </Card>
  );
}

