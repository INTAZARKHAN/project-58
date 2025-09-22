import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg mb-6">
        This is the Home Page. Explore our About, Services, Portfolio, and Contact pages.
      </p>

      {/* Home Banner Image */}
      <div className="flex justify-center mb-6">
        <Image
          src="/khan.jpg"
          alt="Home Banner"
          width={200}
          height={200}
          className="rounded-lg shadow-lg"
        />
      </div>

      {/* Quick Links to Other Pages */}
      <div className="flex justify-center gap-4">
        <Link href="/about" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          About
        </Link>
        <Link href="/services" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Services
        </Link>
        <Link href="/portfolio" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
          Portfolio
        </Link>
        <Link href="/contact" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Contact
        </Link>
      </div>
    </section>
  );
}
