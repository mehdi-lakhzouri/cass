"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Spinner } from "@/components/ui/spinner";

type UserRole = "INDIVIDUAL" | "TECHNICIAN";

export default function AuthSignup() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [role, setRole] = useState<UserRole | "">("");
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    // Individual fields
    system_capacity_kwp: "",
    has_battery: "",
    address: "",
    // Technician fields
    maintenance_type: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload: any = {
        full_name: formData.full_name,
        email: formData.email,
        phone_number: formData.phone_number,
        role,
      };

      if (role === "INDIVIDUAL") {
        payload.system_capacity_kwp = parseFloat(formData.system_capacity_kwp);
        payload.has_battery = formData.has_battery === "true";
        payload.address = formData.address;
      } else if (role === "TECHNICIAN") {
        payload.maintenance_type = formData.maintenance_type;
      }

      const response = await fetch("http://localhost:3001/api/v1/auth/individual-technician/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      // Store token
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect based on role
      if (role === "INDIVIDUAL") {
        router.push("/individual/dashboard");
      } else {
        router.push("/technician/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-green-50 to-blue-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Create Your Account</CardTitle>
          <CardDescription>Sign up as an Individual or Technician</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
                {error}
              </div>
            )}

            {/* Shared Fields */}
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                type="text"
                required
                value={formData.full_name}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input
                id="phone_number"
                type="tel"
                required
                placeholder="+1234567890"
                value={formData.phone_number}
                onChange={(e) =>
                  setFormData({ ...formData, phone_number: e.target.value })
                }
              />
            </div>

            {/* Role Selection */}
            <div className="space-y-3">
              <Label>Select Your Role</Label>
              <RadioGroup
                value={role}
                onValueChange={(value) => setRole(value as UserRole)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="INDIVIDUAL" id="individual" />
                  <Label htmlFor="individual" className="cursor-pointer font-normal">
                    Individual (Particulier)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="TECHNICIAN" id="technician" />
                  <Label htmlFor="technician" className="cursor-pointer font-normal">
                    Technician
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Individual-specific fields */}
            {role === "INDIVIDUAL" && (
              <div className="space-y-4 border-t pt-4">
                <h3 className="font-semibold text-lg">Individual Details</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="system_capacity_kwp">
                    System Capacity (kWp)
                  </Label>
                  <Input
                    id="system_capacity_kwp"
                    type="number"
                    step="0.01"
                    required
                    placeholder="e.g., 5.5"
                    value={formData.system_capacity_kwp}
                    onChange={(e) =>
                      setFormData({ ...formData, system_capacity_kwp: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-3">
                  <Label>Do you have a battery?</Label>
                  <RadioGroup
                    value={formData.has_battery}
                    onValueChange={(value) =>
                      setFormData({ ...formData, has_battery: value })
                    }
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="true" id="has_battery_yes" />
                      <Label htmlFor="has_battery_yes" className="cursor-pointer font-normal">
                        Yes
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="false" id="has_battery_no" />
                      <Label htmlFor="has_battery_no" className="cursor-pointer font-normal">
                        No
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    type="text"
                    required
                    placeholder="Enter your address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            {/* Technician-specific fields */}
            {role === "TECHNICIAN" && (
              <div className="space-y-4 border-t pt-4">
                <h3 className="font-semibold text-lg">Technician Details</h3>
                
                <div className="space-y-3">
                  <Label>Maintenance Type</Label>
                  <RadioGroup
                    value={formData.maintenance_type}
                    onValueChange={(value) =>
                      setFormData({ ...formData, maintenance_type: value })
                    }
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="company" id="company" />
                      <Label htmlFor="company" className="cursor-pointer font-normal">
                        Company
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="solo" id="solo" />
                      <Label htmlFor="solo" className="cursor-pointer font-normal">
                        Solo (Independent Worker)
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading || !role}>
              {loading ? <Spinner className="mr-2" /> : null}
              Sign Up
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
