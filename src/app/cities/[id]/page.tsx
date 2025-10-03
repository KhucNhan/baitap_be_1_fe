"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CityFormModal from "@/components/ui/CityFormModal";

interface City {
  id: number;
  name: string;
  nation?: string;
  area?: number;
  numberOfPeople?: number;
  gdp?: number;
  description?: string;
}

const CityDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();

  const [city, setCity] = useState<City | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Lấy dữ liệu city
  const fetchCity = async () => {
    if (!id) return;
    try {
      const res = await fetch(`http://localhost:8668/api/cities/${id}`);
      const data = await res.json();
      setCity(data);
    } catch (err) {
      console.error("Failed to load city", err);
    }
  };

  useEffect(() => {
    fetchCity();
  }, [id]);

  // Cập nhật city
  const handleUpdate = async (data: Partial<City>) => {
    if (!city) return;
    try {
      await fetch(`http://localhost:8668/api/cities/${city.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...city, ...data }),
      });
      await fetchCity(); // lấy lại dữ liệu mới nhất
      setIsEditModalOpen(false);
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  // Xóa city
  const handleDelete = async () => {
    if (!city) return;
    try {
      await fetch(`http://localhost:8668/api/cities/${city.id}`, { method: "DELETE" });
      router.push("/cities");
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  if (!city) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">City Details</h1>

      <Card>
        <CardHeader>
          <CardTitle>{city.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p><strong>Nation:</strong> {city.nation}</p>
          <p><strong>Area:</strong> {city.area} km²</p>
          <p><strong>Population:</strong> {city.numberOfPeople?.toLocaleString()}</p>
          <p><strong>GDP:</strong> {city.gdp?.toLocaleString()} USD</p>
          <p><strong>Description:</strong> {city.description}</p>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setIsEditModalOpen(true)}>Edit</Button>
        <Button size="sm" variant="destructive" onClick={() => setIsDeleteModalOpen(true)}>Delete</Button>
        <Button size="sm" variant="secondary" onClick={() => router.push("/cities")}>Back</Button>
      </div>

      {/* Modal Edit */}
      <CityFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        city={city}
        onSave={handleUpdate}
      />

      {/* Modal Delete */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Confirm Delete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Are you sure you want to delete <strong>{city.name}</strong>?</p>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                >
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

export default CityDetailPage;
