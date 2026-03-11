import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./screens/SplashScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { RoleSelectionScreen } from "./screens/RoleSelectionScreen";
import { MainLayout } from "./components/MainLayout";
import { ClientLayout } from "./components/ClientLayout";
import { MiddlemanLayout } from "./components/MiddlemanLayout";
import { ProviderLayout } from "./components/ProviderLayout";
import { DashboardScreen } from "./screens/DashboardScreen";
import { ClientDashboardScreen } from "./screens/ClientDashboardScreen";
import { ClientBrowseScreen } from "./screens/client/ClientBrowseScreen";
import { ClientMessagesScreen } from "./screens/client/ClientMessagesScreen";
import { ClientProfileScreen } from "./screens/client/ClientProfileScreen";
import { JobPostScreen } from "./screens/JobPostScreen";
import { MiddlemanOpportunityScreen } from "./screens/MiddlemanOpportunityScreen";
import { ProviderDashboardScreen } from "./screens/ProviderDashboardScreen";
import { LeadsScreen } from "./screens/LeadsScreen";
import { ProvidersScreen } from "./screens/ProvidersScreen";
import { ProviderProfileScreen } from "./screens/ProviderProfileScreen";
import { BookingConfirmationScreen } from "./screens/BookingConfirmationScreen";
import { NetworkScreen } from "./screens/NetworkScreen";
import { EarningsScreen } from "./screens/EarningsScreen";
import { LeaderboardScreen } from "./screens/LeaderboardScreen";
import { ReferralScreen } from "./screens/ReferralScreen";
import { GlobalTalentMapScreen } from "./screens/GlobalTalentMapScreen";
import { NetworkInsightsScreen } from "./screens/NetworkInsightsScreen";
import { CommissionWalletScreen } from "./screens/CommissionWalletScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/onboarding",
    Component: OnboardingScreen,
  },
  {
    path: "/role-selection",
    Component: RoleSelectionScreen,
  },
  // Client Interface
  {
    path: "/app/client",
    Component: ClientLayout,
    children: [
      {
        index: true,
        Component: ClientDashboardScreen,
      },
      {
        path: "browse",
        Component: ClientBrowseScreen,
      },
      {
        path: "messages",
        Component: ClientMessagesScreen,
      },
      {
        path: "profile",
        Component: ClientProfileScreen,
      },
      {
        path: "post-job",
        Component: JobPostScreen,
      },
      {
        path: "provider/:providerId",
        Component: ProviderProfileScreen,
      },
    ],
  },
  // Middleman Interface
  {
    path: "/app/middleman",
    Component: MiddlemanLayout,
    children: [
      {
        index: true,
        Component: MiddlemanOpportunityScreen,
      },
      {
        path: "opportunities",
        Component: MiddlemanOpportunityScreen,
      },
      {
        path: "wallet",
        Component: CommissionWalletScreen,
      },
      {
        path: "network",
        Component: NetworkInsightsScreen,
      },
      {
        path: "profile",
        Component: ClientProfileScreen, // Can create separate later
      },
    ],
  },
  // Provider Interface
  {
    path: "/app/provider",
    Component: ProviderLayout,
    children: [
      {
        index: true,
        Component: ProviderDashboardScreen,
      },
      {
        path: "jobs",
        Component: LeadsScreen,
      },
      {
        path: "messages",
        Component: ClientMessagesScreen, // Can create separate later
      },
      {
        path: "earnings",
        Component: EarningsScreen,
      },
      {
        path: "profile",
        Component: ClientProfileScreen, // Can create separate later
      },
    ],
  },
  // Legacy routes (keep for backwards compatibility)
  {
    path: "/app",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: DashboardScreen,
      },
      {
        path: "leads",
        Component: LeadsScreen,
      },
      {
        path: "providers",
        Component: ProvidersScreen,
      },
      {
        path: "providers/:providerId",
        Component: ProviderProfileScreen,
      },
      {
        path: "booking/:leadId/:providerId",
        Component: BookingConfirmationScreen,
      },
      {
        path: "network",
        Component: NetworkScreen,
      },
      {
        path: "earnings",
        Component: EarningsScreen,
      },
      {
        path: "leaderboard",
        Component: LeaderboardScreen,
      },
      {
        path: "referral",
        Component: ReferralScreen,
      },
      {
        path: "global-map",
        Component: GlobalTalentMapScreen,
      },
      {
        path: "network-insights",
        Component: NetworkInsightsScreen,
      },
    ],
  },
]);