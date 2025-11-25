"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

export default function FarmerDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState({
    farm_location: "",
    farm_type: "",
    irrigation_method: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      router.push("/farmer/login");
      return;
    }

    setUser(JSON.parse(userData));
    fetchProfile(token);
  }, []);

  const fetchProfile = async (token: string) => {
    try {
      const response = await fetch("http://localhost:3001/api/v1/auth/farmer/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch profile");
      }

      const data = await response.json();
      
      if (data.profile) {
        setProfile({
          farm_location: data.profile.farm_location || "",
          farm_type: data.profile.farm_type || "",
          irrigation_method: data.profile.irrigation_method || "",
        });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:3001/api/v1/auth/farmer/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      setSuccess("Profile updated successfully!");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/farmer/login");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, {user?.full_name}!
            </h1>
            <p className="text-gray-600">Farmer Dashboard</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Complete Your Profile</CardTitle>
            <CardDescription>
              Update your farm information to get personalized recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
                  {error}
                </div>
              )}

              {success && (
                <div className="p-3 text-sm text-green-600 bg-green-50 rounded-md">
                  {success}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="farm_location">Farm Location</Label>
                <Input
                  id="farm_location"
                  type="text"
                  placeholder="Enter your farm location or GPS coordinates"
                  value={profile.farm_location}
                  onChange={(e) =>
                    setProfile({ ...profile, farm_location: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="farm_type">Farm Type</Label>
                <Input
                  id="farm_type"
                  type="text"
                  placeholder="e.g., Crop farming, Livestock, Mixed farming"
                  value={profile.farm_type}
                  onChange={(e) =>
                    setProfile({ ...profile, farm_type: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="irrigation_method">Irrigation Method</Label>
                <Input
                  id="irrigation_method"
                  type="text"
                  placeholder="e.g., Drip irrigation, Sprinkler, Rain-fed"
                  value={profile.irrigation_method}
                  onChange={(e) =>
                    setProfile({ ...profile, irrigation_method: e.target.value })
                  }
                />
              </div>

              <Button type="submit" className="w-full" disabled={saving}>
                {saving ? <Spinner className="mr-2" /> : null}
                Update Profile
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
