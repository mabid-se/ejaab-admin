import HealthStatus from "@/app/_components/health-status";
import messages from "@/messages/en.json";

const HomePage = () => (
  <main className="space-y-6 p-8">
    <h1 className="text-2xl font-semibold">{messages.appName}</h1>
    <section className="space-y-1">
      <h2 className="font-medium">{messages.home.apiStatus}</h2>
      <HealthStatus />
    </section>
  </main>
);

export default HomePage;
