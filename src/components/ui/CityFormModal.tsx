"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "./textarea";

export interface City {
  id: number;
  name: string;
  nation?: string;
  area?: number;
  numberOfPeople?: number;
  gdp?: number;
  description?: string;
}

interface CityFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  city?: City | null;
  onSave: (data: Partial<City>) => void;
}

const CityFormModal: React.FC<CityFormModalProps> = ({
  isOpen,
  onClose,
  city,
  onSave,
}) => {
  const [formData, setFormData] = useState<{
    name: string;
    nation: string;
    area: string;
    numberOfPeople: string;
    gdp: string;
    description: string;
  }>({
    name: "",
    nation: "",
    area: "0",
    numberOfPeople: "0",
    gdp: "0",
    description: "",
  });

  useEffect(() => {
    if (city) {
      setFormData({
        name: city.name || "",
        nation: city.nation || "",
        area: city.area?.toString() || "0",
        numberOfPeople: city.numberOfPeople?.toString() || "0",
        gdp: city.gdp?.toString() || "0",
        description: city.description || "",
      });
    } else {
      setFormData({
        name: "",
        nation: "",
        area: "0",
        numberOfPeople: "0",
        gdp: "0",
        description: "",
      });
    }
  }, [city]);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      name: formData.name,
      nation: formData.nation,
      area: parseFloat(formData.area) || 0,
      numberOfPeople: parseInt(formData.numberOfPeople) || 0,
      gdp: parseFloat(formData.gdp) || 0,
      description: formData.description,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{city ? "Edit City" : "Add City"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Nation</Label>
            <select
              className="w-full border rounded px-2 py-1"
              value={formData.nation}
              onChange={(e) => handleInputChange("nation", e.target.value)}
            >
              <option value="">-- Select Nation --</option>
              <option value="Vietnam">Vietnam</option>
              <option value="USA">USA</option>
              <option value="Japan">Japan</option>
              <option value="France">France</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label>Area (km²)</Label>
            <Input
              type="number"
              min={0}
              value={formData.area}
              onChange={(e) => handleInputChange("area", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Population</Label>
            <Input
              type="number"
              min={0}
              value={formData.numberOfPeople}
              onChange={(e) => handleInputChange("numberOfPeople", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>GDP (USD)</Label>
            <Input
              type="number"
              min={0}
              value={formData.gdp}
              onChange={(e) => handleInputChange("gdp", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>{city ? "Update" : "Create"}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CityFormModal;
