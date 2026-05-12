import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Dashboard from "./pages/Dashboard";
import EmergencyRequest from "./pages/EmergencyRequest";
import Analytics from "./pages/Analytics";
import EmergencyFeed from "./pages/EmergencyFeed";
import HospitalDirectory from "./pages/HospitalDirectory";
import DonorSearch from "./pages/DonorSearch";
import LiveEmergencyMap from "./pages/LiveEmergencyMap";
import BloodStatistics from "./pages/BloodStatistics";
import DonorLeaderboard from "./pages/DonorLeaderboard";
import BloodAvailabilityTracker from "./pages/BloodAvailabilityTracker";
import DonationCampaigns from "./pages/DonationCampaigns";
import Messaging from "./pages/Messaging";
import Notifications from "./pages/Notifications";
import DonorHealthProfile from "./pages/DonorHealthProfile";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/about"} component={About} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/faq"} component={FAQ} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/emergency-request"} component={EmergencyRequest} />
      <Route path={"/analytics"} component={Analytics} />
      <Route path={"/emergency-feed"} component={EmergencyFeed} />
      <Route path={"/hospitals"} component={HospitalDirectory} />
      <Route path={"/donors"} component={DonorSearch} />
      <Route path={"/live-map"} component={LiveEmergencyMap} />
      <Route path={"/blood-statistics"} component={BloodStatistics} />
      <Route path={"/leaderboard"} component={DonorLeaderboard} />
      <Route path={"/blood-tracker"} component={BloodAvailabilityTracker} />
      <Route path={"/campaigns"} component={DonationCampaigns} />
      <Route path={"/messages"} component={Messaging} />
      <Route path={"/notifications"} component={Notifications} />
      <Route path={"/donor-health-profile"} component={DonorHealthProfile} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
