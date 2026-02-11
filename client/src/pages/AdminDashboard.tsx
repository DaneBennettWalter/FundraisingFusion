import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  DollarSign, 
  Users, 
  MessageSquare, 
  Heart, 
  TrendingUp,
  Clock,
  AlertCircle,
  LogOut,
  Calendar
} from "lucide-react";

interface DashboardStats {
  totalRaised: number;
  monthlyRecurring: number;
  donationCount: number;
  volunteerCount: number;
  unreadMessageCount: number;
  urgentPrayerCount: number;
  recentDonations: any[];
  recentVolunteers: any[];
  unreadMessages: any[];
  urgentPrayers: any[];
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/admin/dashboard-stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const handleLogout = async () => {
    await logout();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Failed to load dashboard data</p>
      </div>
    );
  }

  const fundraisingProgress = (stats.totalRaised / 120000) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.username}</p>
          </div>
          <Button onClick={handleLogout} variant="outline" size="sm">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Raised</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${stats.totalRaised.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {fundraisingProgress.toFixed(1)}% of $120,000 goal
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Recurring</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                ${stats.monthlyRecurring.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Sustainable funding
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Volunteers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {stats.volunteerCount}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Active volunteers
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Urgent Items</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {stats.unreadMessageCount + stats.urgentPrayerCount}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Need attention
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Tabs */}
        <Tabs defaultValue="donations" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="donations">Recent Donations</TabsTrigger>
            <TabsTrigger value="volunteers">New Volunteers</TabsTrigger>
            <TabsTrigger value="messages">Unread Messages</TabsTrigger>
            <TabsTrigger value="prayers">Urgent Prayers</TabsTrigger>
          </TabsList>

          <TabsContent value="donations" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Donations</CardTitle>
                <CardDescription>
                  Latest donation activity ({stats.donationCount} total donations)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.recentDonations.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No donations yet</p>
                  ) : (
                    stats.recentDonations.map((donation) => (
                      <div key={donation.id} className="flex items-center justify-between border-b pb-2">
                        <div>
                          <p className="font-medium">{donation.name || "Anonymous"}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(donation.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">${parseFloat(donation.amount).toFixed(2)}</p>
                          <span className={`text-xs px-2 py-1 rounded ${donation.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                            {donation.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="volunteers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>New Volunteers</CardTitle>
                <CardDescription>
                  Recent volunteer signups ({stats.volunteerCount} total)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.recentVolunteers.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No volunteers yet</p>
                  ) : (
                    stats.recentVolunteers.map((volunteer) => (
                      <div key={volunteer.id} className="flex items-center justify-between border-b pb-2">
                        <div>
                          <p className="font-medium">{volunteer.name}</p>
                          <p className="text-sm text-gray-500">{volunteer.email}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">
                            {new Date(volunteer.createdAt).toLocaleDateString()}
                          </p>
                          <div className="flex gap-1 mt-1">
                            {volunteer.skills?.slice(0, 2).map((skill: string, idx: number) => (
                              <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Unread Messages</CardTitle>
                <CardDescription>
                  Messages requiring attention ({stats.unreadMessageCount} unread)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.unreadMessages.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No unread messages</p>
                  ) : (
                    stats.unreadMessages.map((message) => (
                      <div key={message.id} className="border border-amber-200 rounded-lg p-3 bg-amber-50">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium">{message.name}</p>
                          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {new Date(message.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-gray-700 mb-1">{message.subject}</p>
                        <p className="text-sm text-gray-600 line-clamp-2">{message.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prayers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Urgent Prayer Requests</CardTitle>
                <CardDescription>
                  Prayers marked as urgent ({stats.urgentPrayerCount} urgent)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.urgentPrayers.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No urgent prayer requests</p>
                  ) : (
                    stats.urgentPrayers.map((prayer) => (
                      <div key={prayer.id} className="border border-red-200 rounded-lg p-3 bg-red-50">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium">{prayer.name || "Anonymous"}</p>
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            Urgent
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-3">{prayer.request}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(prayer.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}