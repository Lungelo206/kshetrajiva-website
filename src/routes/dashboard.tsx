import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, SprayCan, Cpu, Mail, BarChart3, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const summaryCards = [
  { title: "Total Detections", value: "1,248", icon: Eye, color: "from-emerald-500 to-emerald-800", label: "Camera" },
  { title: "Repellent Activations", value: "936", icon: SprayCan, color: "from-lime-500 to-emerald-700", label: "Spray" },
  { title: "Active Devices", value: "12", icon: Cpu, color: "from-teal-500 to-emerald-700", label: "Devices" },
  { title: "Alert Emails Sent", value: "1,102", icon: Mail, color: "from-slate-500 to-emerald-700", label: "Alerts" },
];

const animalData = [
  { name: "Wild Boar", count: 420 },
  { name: "Deer", count: 310 },
  { name: "Monkey", count: 230 },
  { name: "Elephant", count: 160 },
  { name: "Fox", count: 85 },
  { name: "Birds", count: 43 },
];

const heatZones = [
  { zone: "North Fence", level: "High Activity", intensity: "high" },
  { zone: "East Crop Border", level: "Medium Activity", intensity: "medium" },
  { zone: "South Water Area", level: "High Activity", intensity: "high" },
  { zone: "West Storage Area", level: "Low Activity", intensity: "low" },
];

const historyRows = [
  { time: "06:45 AM", animal: "Wild Boar", zone: "North Fence", action: "Alarm + Spray", status: "Resolved" },
  { time: "08:10 AM", animal: "Monkey", zone: "East Border", action: "Alarm", status: "Monitored" },
  { time: "11:35 AM", animal: "Deer", zone: "South Water Area", action: "Spray Activated", status: "Resolved" },
  { time: "02:20 PM", animal: "Fox", zone: "West Storage Area", action: "Email Alert", status: "Resolved" },
  { time: "07:55 PM", animal: "Elephant", zone: "North Fence", action: "Alarm + Spray + Email", status: "Critical" },
];

const deviceStatus = [
  { title: "Main Camera", value: "Online", tone: "success" },
  { title: "Spray Tank", value: "76%", tone: "warning" },
  { title: "Battery", value: "88%", tone: "success" },
  { title: "Email Alert System", value: "Active", tone: "success" },
  { title: "Last Sync", value: "2 minutes ago", tone: "success" },
];

const repellentStats = [
  { label: "Today", value: "18 activations" },
  { label: "This Week", value: "126 activations" },
  { label: "This Month", value: "482 activations" },
  { label: "Estimated Crop Protection", value: "92%" },
];

const intensityClass = {
  high: "bg-rose-100 text-rose-800",
  medium: "bg-amber-100 text-amber-900",
  low: "bg-emerald-100 text-emerald-900",
};

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Kshetrajiva Dashboard" },
      { name: "description", content: "Wildlife detection analytics, device status, and farm activity monitoring." },
    ],
  }),
  component: Dashboard,
});

export default Dashboard;

function Dashboard() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(126,227,166,0.14),_transparent_30%),linear-gradient(180deg,_#f0f7ef_0%,_#f8fbf4_100%)] text-foreground">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-white/90 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid place-items-center h-10 w-10 rounded-full bg-[#14532d] text-white">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-gray-900">Kshetrajiva</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-800">
            <Link to="/" className="hover:text-[#0b3a23]">Home</Link>
            <span className="text-[#0b3a23] font-medium">Dashboard</span>
          </nav>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#14532d] text-white px-4 py-2 text-sm font-medium shadow-sm hover:opacity-95 transition"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-6 space-y-10">
          <section className="rounded-[2rem] border border-border bg-white/95 p-8 shadow-[var(--shadow-card)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-700">Kshetrajiva Dashboard</p>
                <h1 className="mt-3 text-3xl md:text-4xl font-semibold text-[#0f3c24]">Real-time wildlife detection analytics and device activity overview.</h1>
              </div>
              <div className="inline-flex flex-col rounded-3xl border border-green-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900 shadow-sm">
                <span className="font-medium">Farm monitoring</span>
                <span className="mt-1 text-lg font-semibold text-[#14532d]">AgriTech operations at a glance</span>
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-4">
            {summaryCards.map((card) => (
              <div key={card.title} className="rounded-[1.75rem] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.color} text-white`}>
                  <card.icon className="h-5 w-5" />
                </div>
                <p className="mt-6 text-sm uppercase tracking-[0.16em] text-gray-500">{card.title}</p>
                <div className="mt-3 text-3xl font-semibold text-[#14532d]">{card.value}</div>
                <p className="mt-2 text-sm text-gray-600">{card.label}</p>
              </div>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Animal Frequency</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#0f3c24]">Most spotted species this week</h2>
                </div>
                <BarChart3 className="h-6 w-6 text-emerald-700" />
              </div>
              <div className="mt-6 h-[310px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={animalData} margin={{ top: 20, right: 10, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#d8e6d5" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: "#3f5d46", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#3f5d46", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 20, border: "1px solid #d8e6d5", backgroundColor: "#f8fbf4" }} />
                    <Legend wrapperStyle={{ marginTop: 10 }} />
                    <Bar dataKey="count" fill="#14532d" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Heat Map</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#0f3c24]">Farm activity zones</h2>
                </div>
                <MapPin className="h-6 w-6 text-[#14532d]" />
              </div>
              <div className="mt-6 grid gap-4">
                {heatZones.map((zone) => (
                  <div key={zone.zone} className="rounded-3xl border border-border bg-slate-50 p-4 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#14532d]">{zone.zone}</p>
                        <p className="text-sm text-gray-600">{zone.level}</p>
                      </div>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${intensityClass[zone.intensity]}`}>
                        {zone.intensity === "high" ? "High" : zone.intensity === "medium" ? "Medium" : "Low"}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="mt-2 rounded-[1.75rem] border border-border bg-gradient-to-br from-emerald-50 via-lime-50 to-white p-4 text-sm text-emerald-900 shadow-inner">
                  <p className="font-semibold">Farm monitoring legend</p>
                  <div className="mt-3 grid gap-2 text-sm">
                    <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-rose-500" /> High Activity</div>
                    <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-amber-500" /> Medium Activity</div>
                    <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-emerald-500" /> Low Activity</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6">
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[var(--shadow-card)] overflow-x-auto">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Detection History</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#0f3c24]">Latest farm events</h2>
                </div>
              </div>
              <div className="mt-6 min-w-full">
                <table className="min-w-full table-auto border-separate border-spacing-y-3 text-left">
                  <thead>
                    <tr className="text-sm uppercase tracking-[0.18em] text-gray-500">
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3">Animal</th>
                      <th className="px-4 py-3">Zone</th>
                      <th className="px-4 py-3">Action Taken</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historyRows.map((row) => (
                      <tr key={row.time} className="rounded-3xl bg-slate-50 shadow-sm">
                        <td className="px-4 py-4 text-sm text-gray-700">{row.time}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{row.animal}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{row.zone}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{row.action}</td>
                        <td className="px-4 py-4 text-sm font-semibold text-[#14532d]">{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Device Status</p>
                    <h2 className="mt-2 text-2xl font-semibold text-[#0f3c24]">Connectivity and health</h2>
                  </div>
                </div>
                <div className="mt-6 grid gap-4">
                  {deviceStatus.map((status) => (
                    <div key={status.title} className="rounded-3xl border border-border bg-slate-50 p-4 shadow-sm">
                      <div className="flex items-center justify-between gap-4">
                        <div className="text-sm text-gray-700">{status.title}</div>
                        <span
                          className={`rounded-full px-3 py-1 text-sm font-semibold ${
                            status.tone === "success"
                              ? "bg-emerald-100 text-emerald-800"
                              : status.tone === "warning"
                              ? "bg-amber-100 text-amber-900"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {status.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Repellent Activations</p>
                    <h2 className="mt-2 text-2xl font-semibold text-[#0f3c24]">Protection impact</h2>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  {repellentStats.map((stat) => (
                    <div key={stat.label} className="rounded-3xl bg-slate-50 p-4 shadow-sm">
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <div className="mt-2 text-xl font-semibold text-[#14532d]">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
