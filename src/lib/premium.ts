// Premium subscription management

export function isPremiumUser(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("isPremium") === "true";
}

export function setPremiumStatus(isPremium: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("isPremium", isPremium.toString());
  if (isPremium) {
    localStorage.setItem("premiumSince", new Date().toISOString());
  }
}

export function getPremiumSince(): Date | null {
  if (typeof window === "undefined") return null;
  const since = localStorage.getItem("premiumSince");
  return since ? new Date(since) : null;
}

export function cancelPremium(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("isPremium");
  localStorage.removeItem("premiumSince");
}

export function showAds(): boolean {
  return !isPremiumUser();
}
