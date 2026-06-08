import DashboardLayout from "./DashboardLayout";
import StressHeatmap from "./StressHeatmap";
import SentimentTrends from "./SentimentTrends";
import CalendarOverlay from "./CalendarOverlay";
import ReportExport from "./ReportExport";

export default function AdminDashboard() {
  const sampleHeatmap = [20, 40, 60, 80, 30, 55, 70, 90, 45, 65];
  const sampleTrends = [
    { date: "June 1", mood: "Mostly Neutral" },
    { date: "June 2", mood: "Mostly Happy" },
    { date: "June 3", mood: "Mostly Sad" },
  ];
  const sampleEvents = [
    { date: "June 10", title: "Exam Week" },
    { date: "June 15", title: "Counseling Session" },
  ];

  return (
    <DashboardLayout>
      <StressHeatmap data={sampleHeatmap} />
      <SentimentTrends trends={sampleTrends} />
      <CalendarOverlay events={sampleEvents} />
      <ReportExport />
    </DashboardLayout>
  );
}
