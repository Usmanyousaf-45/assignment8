"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-green-700 mb-4">Welcome to Our Medical Store</h1>
      <p className="text-lg text-gray-600 mb-6">Your health, our priority 🏥</p>
      <div className="flex justify-center">
        <Image
          src="/hero.jpg"
          alt="Medical Store"
          width={400}
          height={400}
          className="rounded-2xl shadow-lg"
        />
      </div>
    </div>
  );
}
