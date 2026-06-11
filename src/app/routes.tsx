import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { AgentLayout } from "./components/AgentLayout";
import { Home } from "./pages/Home";
import { Search } from "./pages/Search";
import { PropertyDetail } from "./pages/PropertyDetail";
import { AgentList } from "./pages/AgentList";
import { ListPropertyStart } from "./pages/ListPropertyStart";
import { ListPropertyAddress } from "./pages/ListPropertyAddress";
import { ListPropertyOptions } from "./pages/ListPropertyOptions";
import { ListPropertyPhotos } from "./pages/ListPropertyPhotos";
import { ListPropertyPrice } from "./pages/ListPropertyPrice";
import { ListPropertyFee } from "./pages/ListPropertyFee";
import { ListPropertyMatching } from "./pages/ListPropertyMatching";
import { ListPropertyAgents } from "./pages/ListPropertyAgents";
import { ListPropertySchedule } from "./pages/ListPropertySchedule";
import { ListPropertyComplete } from "./pages/ListPropertyComplete";
import { AgentHome } from "./pages/AgentHome";
import { AgentBidding } from "./pages/AgentBidding";
import { LoanCalculator } from "./pages/LoanCalculator";
import { AgentListings } from "./pages/AgentListings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "search", Component: Search },
      { path: "property/:id", Component: PropertyDetail },
      { path: "property/:id/agents", Component: AgentList },
      { path: "list-property/start", Component: ListPropertyStart },
      { path: "list-property/address", Component: ListPropertyAddress },
      { path: "list-property/options", Component: ListPropertyOptions },
      { path: "list-property/photos", Component: ListPropertyPhotos },
      { path: "list-property/price", Component: ListPropertyPrice },
      { path: "list-property/fee", Component: ListPropertyFee },
      { path: "list-property/matching", Component: ListPropertyMatching },
      { path: "list-property/agents", Component: ListPropertyAgents },
      { path: "list-property/schedule", Component: ListPropertySchedule },
      { path: "list-property/complete", Component: ListPropertyComplete },
      { path: "loan-calculator", Component: LoanCalculator },
    ],
  },
  {
    path: "/agent",
    Component: AgentLayout,
    children: [
      { index: true, Component: AgentHome },
      { path: "bid/:id", Component: AgentBidding },
      { path: "listings", Component: AgentListings },
      { path: "messages", Component: Home }, // Placeholder
      { path: "stats", Component: Home }, // Placeholder
      { path: "notifications", Component: Home }, // Placeholder
      { path: "profile", Component: Home }, // Placeholder
      { path: "settings", Component: Home }, // Placeholder
    ],
  },
]);