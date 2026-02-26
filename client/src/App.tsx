import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Splash from "@/pages/Splash";
import OnboardWelcome from "@/pages/OnboardWelcome";
import OnboardTopics from "@/pages/OnboardTopics";
import OnboardPrefs from "@/pages/OnboardPrefs";
import Feed from "@/pages/Feed";
import Explore from "@/pages/Explore";
import Library from "@/pages/Library";
import Profile from "@/pages/Profile";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Splash} />
      <Route path="/onboard-welcome" component={OnboardWelcome} />
      <Route path="/onboard-topics" component={OnboardTopics} />
      <Route path="/onboard-prefs" component={OnboardPrefs} />
      <Route path="/feed" component={Feed} />
      <Route path="/explore" component={Explore} />
      <Route path="/library" component={Library} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
