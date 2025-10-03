"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface City {
  id: number;
  name: string;
}

const CitiesPage = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<City | null>(null);
  const [cityName, setCityName] = useState("");

  // Lấy dữ liệu từ backend
  useEffect(() => {
    fetch("http://localhost:8668/api/cities")
      .then((res) => res.json())
      .then((data) => setCities(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSaveCity = () => {
    if (editingCity) {
      setCities(
        cities.map((c) =>
          c.id === editingCity.id ? { ...c, name: cityName } : c
        )
      );
    } else {
      const newCity: City = {
        id: Math.max(0, ...cities.map((c) => c.id)) + 1,
        name: cityName,
      };
      setCities([...cities, newCity]);
    }
    setCityName("");
    setEditingCity(null);
    setIsModalOpen(false);
  };

  const handleDeleteCity = (id: number) => {
    setCities(cities.filter((c) => c.id !== id));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Cities Management</h1>
        <Button
          onClick={() => {
            setEditingCity(null);
            setCityName("");
            setIsModalOpen(true);
          }}
        >
          Add City
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cities List</CardTitle>
          <CardDescription>Manage your cities</CardDescription>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cities.map((city, index) => (
                <tr key={city.id} className="border-b">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{city.name}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingCity(city);
                          setCityName(city.name);
                          setIsModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteCity(city.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{editingCity ? "Edit City" : "Add City"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cityName">City Name</Label>
                <Input
                  id="cityName"
                  value={cityName}
                  onChange={(e) => setCityName(e.target.value)}
                  placeholder="Enter city name"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveCity}>
                  {editingCity ? "Update" : "Create"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CitiesPage;
