"use client";

import React, { useMemo, useState } from "react";

const cars = [
  {
    id: 1,
    title: "2021 Toyota Camry SE",
    price: 21900,
    year: 2021,
    miles: "48,200",
    fuel: "Gas",
    transmission: "Automatic",
    type: "Sedan",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1200&auto=format&fit=crop",
    badge: "Clean Title",
  },
  {
    id: 2,
    title: "2020 Honda Accord Sport",
    price: 23800,
    year: 2020,
    miles: "55,100",
    fuel: "Gas",
    transmission: "Automatic",
    type: "Sedan",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&auto=format&fit=crop",
    badge: "Great Deal",
  },
  {
    id: 3,
    title: "2019 Ford Escape SEL",
    price: 17450,
    year: 2019,
    miles: "72,600",
    fuel: "Gas",
    transmission: "Automatic",
    type: "SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
    badge: "Financing Available",
  },
  {
    id: 4,
    title: "2022 Chevrolet Malibu LT",
    price: 19950,
    year: 2022,
    miles: "39,800",
    fuel: "Gas",
    transmission: "Automatic",
    type: "Sedan",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
    badge: "Low Miles",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesSearch = car.title.toLowerCase().includes(search.toLowerCase());
      const matchesType = type === "All" || car.type === type;
      return matchesSearch && matchesType;
    });
  }, [search, type]);

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-white shadow p-5 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold">Dream Whips Auto Sales</h1>
          <p className="text-sm text-gray-500">Quality used cars you can trust</p>
        </div>
        <a href="tel:3130000000" className="bg-black text-white px-4 py-2 rounded-xl">
          Call Now
        </a>
      </header>

      <section className="bg-black text-white px-6 py-24 text-center">
        <h2 className="text-4xl md:text-6xl font-bold">Find Your Next Car Today</h2>
        <p className="mt-4 text-lg text-gray-300">
          Browse clean reliable used cars with easy financing options.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">Available Cars</h2>
            <p className="text-gray-500">Replace these cars with your real inventory.</p>
          </div>

          <div className="flex gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cars..."
              className="border p-3 rounded-xl"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border p-3 rounded-xl"
            >
              <option>All</option>
              <option>Sedan</option>
              <option>SUV</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCars.map((car) => (
            <div key={car.id} className="bg-white rounded-2xl shadow overflow-hidden">
              <div className="relative h-48">
                <img src={car.image} alt={car.title} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 bg-white text-black text-xs font-bold px-3 py-1 rounded-full">
                  {car.badge}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold">{car.title}</h3>
                <p className="text-2xl font-bold mt-2">${car.price.toLocaleString()}</p>

                <div className="grid grid-cols-2 gap-2 mt-4 text-sm text-gray-600">
                  <p>Year: {car.year}</p>
                  <p>Miles: {car.miles}</p>
                  <p>Fuel: {car.fuel}</p>
                  <p>{car.transmission}</p>
                </div>

                <button className="w-full mt-5 bg-black text-white py-3 rounded-xl">
                  Ask About This Car
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-gray-100 p-6 rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Clean Inventory</h3>
            <p>Reliable vehicles that are ready for the road.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Easy Financing</h3>
            <p>Flexible payment options for qualified buyers.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">Friendly Service</h3>
            <p>Call or message us to schedule a test drive.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="bg-black text-white rounded-3xl p-8 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold">Interested in a car?</h2>
            <p className="text-gray-300 mt-3">Replace this contact information with your real details.</p>
            <div className="mt-6 space-y-2">
              <p>Phone: (313) 000-0000</p>
              <p>Email: sales@dreamwhipsautosales.com</p>
              <p>Location: Detroit, Michigan</p>
            </div>
          </div>

          <div className="bg-white text-black rounded-2xl p-5 space-y-3">
            <input placeholder="Your name" className="w-full border p-3 rounded-xl" />
            <input placeholder="Phone number" className="w-full border p-3 rounded-xl" />
            <input placeholder="Car you are interested in" className="w-full border p-3 rounded-xl" />
            <textarea placeholder="Message" rows="4" className="w-full border p-3 rounded-xl" />
            <button className="w-full bg-black text-white py-3 rounded-xl">Send Message</button>
          </div>
        </div>
      </section>
    </main>
  );
}