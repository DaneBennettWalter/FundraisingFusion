import { useQuery } from "@tanstack/react-query";

interface DonationStats {
  totalRaised: number;
  monthlyRecurring: number;
  donationCount: number;
  monthlyDonationCount: number;
}

export function useDonationStats() {
  return useQuery<DonationStats>({
    queryKey: ["/api/donations/stats"],
    queryFn: async () => {
      const response = await fetch("/api/donations/stats");
      if (!response.ok) {
        throw new Error("Failed to fetch donation statistics");
      }
      return response.json();
    },
    refetchInterval: 30000, // Refetch every 30 seconds for real-time updates
  });
}