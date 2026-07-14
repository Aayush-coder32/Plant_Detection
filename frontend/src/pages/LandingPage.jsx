import { motion } from "framer-motion";
import { FiArrowRight, FiCheckCircle, FiCpu, FiShield, FiTrendingUp } from "react-icons/fi";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

const LANDING_BACKGROUND_IMAGE = "https://cdn.wallpapersafari.com/96/21/IJXyG6.jpg";

const features = [
  {
    title: "Deep-learning diagnosis",
    text: "EfficientNetB0-powered inference estimates disease class, confidence score, and healthy-vs-diseased status in seconds.",
    icon: FiCpu,
  },
  {
    title: "Actionable agronomy guidance",
    text: "Every prediction includes disease context, treatment steps, prevention methods, fertilizer recommendations, and related risks.",
    icon: FiCheckCircle,
  },
  {
    title: "Farm-wide analytics",
    text: "Track prediction history, identify recurring disease pressure, and share reports with growers, advisors, or field teams.",
    icon: FiTrendingUp,
  },
  {
    title: "Secure operator workflows",
    text: "JWT-based auth, profile preferences, searchable history, and SaaS-grade UI patterns keep the platform production-ready.",
    icon: FiShield,
  },
];

const faqs = [
  {
    q: "Can I use this on mobile in the field?",
    a: "Yes. The upload experience supports mobile camera capture, and the app includes a lightweight PWA shell for installable access.",
  },
  {
    q: "Does it work with a real trained model?",
    a: "Yes. Once `model/model.keras` is generated from the training pipeline, the backend loads it automatically for prediction.",
  },
  {
    q: "Can teams review historical predictions?",
    a: "Yes. Authenticated users can search history, filter healthy versus diseased records, inspect analytics, and delete outdated entries.",
  },
];

export default function LandingPage() {
  return (
    <div
      className="overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 251, 240, 0.72), rgba(250, 245, 232, 0.8)), url("${LANDING_BACKGROUND_IMAGE}")`,
      }}
    >
      <section className="section-shell relative py-8 sm:py-10 lg:py-14">
        <div className="hero-grid absolute inset-x-8 top-10 -z-10 h-[28rem] rounded-[3rem] opacity-20" />
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg font-bold text-white dark:bg-brand-700">
              PV
            </div>
            <div>
              <h1 className="text-xl text-slate-900 dark:text-white">Plant Vision Detection System</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">AI crop diagnostics platform</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-secondary">
              Sign in
            </Link>
            <Link to="/register" className="btn-primary">
              Launch app
            </Link>
          </div>
        </header>

        <div className="grid gap-12 pb-12 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="pill">Portfolio-grade agritech SaaS</p>
            <h2 className="mt-6 max-w-3xl text-balance text-5xl font-bold leading-tight text-slate-900 dark:text-white sm:text-6xl">
              Detect plant diseases faster with a professional AI workflow built for modern growers.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Upload a leaf image, receive deep-learning predictions with confidence scores, and turn raw diagnosis into treatment decisions, prevention plans, and farm-wide insights.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/register">
                <Button className="gap-2">
                  Start for free
                  <FiArrowRight />
                </Button>
              </Link>
              <a href="#how-it-works" className="btn-secondary">
                See how it works
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { value: "38", label: "PlantVillage classes" },
                { value: "224x224", label: "Optimized image pipeline" },
                { value: "JWT", label: "Secure auth flow" },
              ].map((item) => (
                <div key={item.label} className="surface-panel rounded-[1.75rem] p-4">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="surface-panel overflow-hidden rounded-[2.5rem] p-6"
          >
            <div className="rounded-[2rem] border border-amber-200/80 bg-[#fff7e8] p-6 text-slate-900 shadow-[0_22px_60px_rgba(180,140,60,0.12)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Live dashboard</p>
                  <h3 className="mt-3 text-2xl">Operational crop intelligence</h3>
                </div>
                <div className="rounded-2xl border border-amber-200/80 bg-white/72 px-3 py-2 text-sm text-slate-700">AI Ready</div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <MetricCard title="Predictions" value="1,284" accent="bg-sky-50" />
                <MetricCard title="Healthy ratio" value="62%" accent="bg-emerald-50" />
                <MetricCard title="Top alert" value="Early blight" accent="bg-amber-50" />
                <MetricCard title="Avg confidence" value="96.4%" accent="bg-indigo-50" />
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-amber-200/80 bg-white/60 p-5">
                <p className="text-sm text-slate-500">Example insight</p>
                <h4 className="mt-2 text-xl">Tomato Early Blight</h4>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  Confidence is high. Remove infected lower leaves, mulch exposed soil, and protect healthy foliage before the next wet cycle.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map(({ title, text, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="surface-panel rounded-[2rem] p-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-brand-900/50 dark:text-brand-100">
                <Icon className="text-2xl" />
              </div>
              <h3 className="mt-5 text-2xl text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="section-shell py-14">
        <div className="surface-panel rounded-[2.5rem] p-8 lg:p-10">
          <p className="pill">How it works</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {[
              ["1. Capture", "Upload a plant leaf image from camera or gallery and optionally provide the crop hint."],
              ["2. Diagnose", "The backend preprocesses the image, runs EfficientNetB0 inference, and maps predictions to disease knowledge."],
              ["3. Act", "Review treatment guidance, prevention steps, weather context, analytics, and downloadable reports."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[1.75rem] bg-slate-100/80 p-5 dark:bg-white/5">
                <h3 className="text-2xl text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              name: "Farm operator",
              quote: "The diagnosis workflow feels like a real product, not a demo. Teams can upload images, compare trends, and export reports quickly.",
            },
            {
              name: "ML reviewer",
              quote: "The training pipeline is clear enough for internship portfolios and practical enough to extend into production retraining.",
            },
            {
              name: "Frontend mentor",
              quote: "This looks like a polished SaaS dashboard with strong information hierarchy, responsive behavior, and modern motion.",
            },
          ].map((testimonial) => (
            <div key={testimonial.name} className="surface-panel rounded-[2rem] p-6">
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">"{testimonial.quote}"</p>
              <p className="mt-5 font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-14">
        <div className="surface-panel rounded-[2.5rem] p-8 lg:p-10">
          <p className="pill">FAQ</p>
          <div className="mt-8 space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-[1.75rem] bg-slate-100/80 p-5 dark:bg-white/5">
                <h3 className="text-xl text-slate-900 dark:text-white">{item.q}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="section-shell pb-12 pt-6">
        <div className="surface-panel flex flex-col gap-6 rounded-[2.5rem] p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-3xl text-slate-900 dark:text-white">Ship agritech software that feels production-ready.</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Plant Vision Detection System brings together deep learning, farm guidance, analytics, and a polished user experience.
            </p>
          </div>
          <Link to="/register" className="btn-primary">
            Build with it
          </Link>
        </div>
      </footer>
    </div>
  );
}

function MetricCard({ title, value, accent }) {
  return (
    <div className={`rounded-[1.5rem] border border-amber-200/80 ${accent} p-5`}>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
