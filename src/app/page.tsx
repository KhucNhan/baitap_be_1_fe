"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="p-6 space-y-8">
      {/* Hero Image and Quote */}
      <div className="relative rounded-lg overflow-hidden">
        <img
          src="https://placeholder-image-service.onrender.com/image/1200x600?prompt=Beautiful+modern+luxury+home+with+stunning+architecture+and+landscaping&id=dashboard-hero-1"
          alt="Modern luxury home with beautiful architecture and professional landscaping featuring clean lines and elegant design"
          className="w-full h-96 object-cover rounded-lg"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center max-w-2xl mx-auto p-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              A house is made of walls and beams; a home is built with love and dreams
            </h2>
            <p className="text-xl text-white/90">
              Building extraordinary experiences, one property at a time
            </p>
          </div>
        </div>
      </div>

      {/* Two Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Welcome to PropertyManager
            </CardTitle>
            <CardDescription>
              Your trusted partner in property management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Streamline your property management operations with our
              comprehensive suite of tools. Whether you are managing a single
              homestay or a portfolio across multiple cities, we have got you
              covered.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                • Manage properties and bookings
              </p>
              <p className="text-sm text-muted-foreground">
                • Track revenue and performance
              </p>
              <p className="text-sm text-muted-foreground">
                • Coordinate maintenance and services
              </p>
              <p className="text-sm text-muted-foreground">
                • Expand to new locations seamlessly
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Get Started</CardTitle>
            <CardDescription>Quick access to key features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              🏠 Manage Homestays
            </Button>
            <Button className="w-full justify-start" variant="outline">
              🏙️ Manage Cities
            </Button>
            <Button className="w-full justify-start" variant="outline">
              📊 View Reports
            </Button>
            <Button className="w-full justify-start" variant="outline">
              📅 Calendar View
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
