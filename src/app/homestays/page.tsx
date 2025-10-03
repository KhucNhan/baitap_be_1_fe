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

interface Homestay {
  id: number;
  name: string;
  description: string;
  price: number;
  rooms: number;
  bathrooms: number;
  cityId: number;
  cityName: string;
}

const HomestayPage = () => {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHomestay, setEditingHomestay] = useState<Homestay | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    rooms: 0,
    bathrooms: 0,
    cityId: 0,
  });

  // Load homestays
  useEffect(() => {
    fetch("http://localhost:8668/api/homestays")
      .then((res) => res.json())
      .then((data) => setHomestays(data))
      .catch((err) => console.error(err));
  }, []);

  // Load cities
  useEffect(() => {
    fetch("http://localhost:8668/api/cities")
      .then((res) => res.json())
      .then((data) => setCities(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSave = async () => {
    if (editingHomestay) {
      // Update
      await fetch(`http://localhost:8668/api/homestays/${editingHomestay.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((res) => res.json())
        .then((data) => {
          setHomestays(homestays.map((h) => (h.id === data.id ? data : h)));
        });
    } else {
      // Create
      await fetch("http://localhost:8668/api/homestays", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
        .then((res) => res.json())
        .then((data) => {
          setHomestays([...homestays, data]);
        });
    }

    // Reset form
    setForm({
      name: "",
      description: "",
      price: 0,
      rooms: 0,
      bathrooms: 0,
      cityId: 0,
    });
    setEditingHomestay(null);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:8668/api/homestays/${id}`, {
      method: "DELETE",
    }).then(() => {
      setHomestays(homestays.filter((h) => h.id !== id));
    });
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Homestays Management</h1>
        <Button
          onClick={() => {
            setEditingHomestay(null);
            setForm({
              name: "",
              description: "",
              price: 0,
              rooms: 0,
              bathrooms: 0,
              cityId: 0,
            });
            setIsModalOpen(true);
          }}
        >
          Add Homestay
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Homestays List</CardTitle>
          <CardDescription>Manage your homestays</CardDescription>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left">#</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Rooms</th>
                <th className="p-4 text-left">Bathrooms</th>
                <th className="p-4 text-left">City</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {homestays.map((h, index) => (
                <tr key={h.id} className="border-b">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{h.name}</td>
                  <td className="p-4">{h.description}</td>
                  <td className="p-4">{h.price}</td>
                  <td className="p-4">{h.rooms}</td>
                  <td className="p-4">{h.bathrooms}</td>
                  <td className="p-4">{h.cityName}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingHomestay(h);
                          setForm({
                            name: h.name,
                            description: h.description,
                            price: h.price,
                            rooms: h.rooms,
                            bathrooms: h.bathrooms,
                            cityId: h.cityId, 
                          });
                          setIsModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(h.id)}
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
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>
                {editingHomestay ? "Edit Homestay" : "Add Homestay"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Price</Label>
                  <Input
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        price: Math.max(0, Number(e.target.value)),
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Rooms</Label>
                  <Input
                    type="number"
                    value={form.rooms}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        rooms: Math.max(0, Number(e.target.value)),
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Bathrooms</Label>
                  <Input
                    type="number"
                    value={form.bathrooms}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        bathrooms: Math.max(0, Number(e.target.value)),
                      })
                    }
                  />
                </div>
                <div>
                  <Label>City</Label>
                  <select
                    className="border p-2 rounded w-full"
                    value={form.cityId}
                    onChange={(e) =>
                      setForm({ ...form, cityId: Number(e.target.value) })
                    }
                  >
                    <option value={0}>-- Select City --</option>
                    {cities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  {editingHomestay ? "Update" : "Create"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default HomestayPage;
