"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import CityFormModal, { City } from "@/components/ui/CityFormModal";
import { useRouter } from "next/navigation";

const CitiesPage = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<City | null>(null);

  const [deleteCity, setDeleteCity] = useState<City | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const router = useRouter();

  const fetchCities = async () => {
    try {
      const res = await fetch("http://localhost:8668/api/cities");
      const data = await res.json();
      setCities(data);
    } catch (err) {
      console.error("Failed to load cities", err);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const handleSaveCity = async (data: Partial<City>) => {
    try {
      if (editingCity) {
        await fetch(`http://localhost:8668/api/cities/${editingCity.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      } else {
        await fetch("http://localhost:8668/api/cities", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      }
      await fetchCities();
      setIsModalOpen(false);
      setEditingCity(null);
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  const handleDeleteCity = async () => {
    if (!deleteCity) return;
    try {
      await fetch(`http://localhost:8668/api/cities/${deleteCity.id}`, {
        method: "DELETE",
      });
      setCities(cities.filter((c) => c.id !== deleteCity.id));
      setIsDeleteModalOpen(false);
      setDeleteCity(null);
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Cities Management</h1>
        <Button
          onClick={() => {
            setEditingCity(null);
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
                <th className="p-4 text-left">Nation</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cities.map((city, index) => (
                <tr key={city.id} className="border-b">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{city.name}</td>
                  <td className="p-4">{city.nation}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => router.push(`/cities/${city.id}`)}
                      >
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingCity(city);
                          setIsModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          setDeleteCity(city);
                          setIsDeleteModalOpen(true);
                        }}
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

      {/* Modal Add/Edit */}
      <CityFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCity(null);
        }}
        city={editingCity}
        onSave={handleSaveCity}
      />

      {/* Modal Xác nhận xóa */}
      {isDeleteModalOpen && deleteCity && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Confirm Delete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Are you sure you want to delete <strong>{deleteCity.name}</strong>?</p>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsDeleteModalOpen(false);
                    setDeleteCity(null);
                  }}
                >
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleDeleteCity}>
                  Delete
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
