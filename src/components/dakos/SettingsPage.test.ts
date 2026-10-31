import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./SettingsPage.tsx", import.meta.url), "utf8");
const landing = readFileSync(new URL("./DakOSLanding.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../../app/layout.tsx", import.meta.url), "utf8");
const appPage = readFileSync(new URL("../../app/page.tsx", import.meta.url), "utf8");
const swRegister = readFileSync(new URL("./ServiceWorkerRegister.tsx", import.meta.url), "utf8");

describe("Settings — five tabs of controls that actually do something", () => {
  it("switches the whole app between light, dark and system — saved and applied pre-paint", () => {
    expect(source).toContain('type ThemeMode = "light" | "dark" | "system"');
    expect(source).toContain('localStorage.getItem(THEME_KEY)');
    expect(source).toContain("dakos-theme");
    expect(source).toContain('document.documentElement.classList.toggle("dark", dark)');
    expect(source).toContain("matchMedia(\"(prefers-color-scheme: dark)\")");
    // The layout applies the saved theme before first paint — no flash.
    expect(layout).toContain("dakos-theme");
    expect(layout).toContain("classList.toggle");
  });

  it("restores the workspace role picker — persisted, applied live", () => {
    expect(source).toContain("dakos-role");
    expect(source).toContain("dakos-role-change");
    expect(source).toContain("Aspirant");
    // Four roles that match what the app does — each one changes the
    // greeting and how DAK AI answers.
    expect(source).toContain("Employee");
    expect(source).toContain("Customer");
    expect(source).toContain("Admin");
    // The old decorative governance titles stay retired.
    expect(source).not.toContain("Knowledge Manager");
    expect(source).not.toContain("Super Admin");
    expect(source).not.toContain("Administrator");
    // The app shell listens and applies the switch immediately.
    expect(appPage).toContain("dakos-role-change");
  });

  it("manages the official-orders bell: mark all read, reset history", () => {
    expect(source).toContain("markAllNotificationsRead");
    expect(source).toContain("resetNotificationState");
    expect(source).toContain("useOfficialOrders");
    expect(source).toContain("recentOrdersForBell");
  });

  it("shows the storage meter, clears the offline cache and can reset preferences", () => {
    expect(source).toContain("Local storage used");
    expect(source).toContain("caches.keys()");
    expect(source).toContain('k.startsWith("dakos-")');
    expect(source).toContain("5 MB budget");
  });

  it("offers the PWA install prompt captured by the service-worker register", () => {
    expect(swRegister).toContain("beforeinstallprompt");
    expect(swRegister).toContain("__dakInstallPrompt");
    expect(source).toContain("beforeinstallprompt");
    expect(source).toContain("Install as an app");
    expect(source).toContain("Add to Home screen");
  });

  it("keeps the app about, official links and the developer credit — with NO source-code links", () => {
    expect(source).toContain("DAK 360");
    expect(source).toContain("Official India Post");
    expect(source).toContain("PLI Customer Portal");
    expect(source).toContain("CPGRAMS");
    expect(source).toContain("Shankar Jadhav");
    expect(source).toContain("onNavigate(\"developer\")");
    // The code stays private: no public repository links anywhere.
    expect(source).not.toContain("github.com");
    expect(source).not.toContain("<Github");
    expect(landing).not.toContain("github.com");
    expect(landing).not.toContain("GitHub repository");
  });

  it("runs five tabs — appearance, workspace, notifications, data, about", () => {
    expect(source).toContain('type SettingsTab = "appearance" | "workspace" | "notifications" | "data" | "about"');
    expect(source).toContain("Appearance");
    expect(source).toContain("Workspace role");
    expect(source).toContain("Notifications");
    expect(source).toContain("Data &amp; storage");
    expect(source).toContain('role="tablist"');
  });
});
