import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 gap-8 bg-gray-800">
      <Image
        src="/logo.svg"
        alt="Action Stopwatch Logo"
        width={240}
        height={240}
        className="mb-4"
        priority
      />
      <h1 className="text-4xl font-bold mb-4 text-center text-white">Welcome to Action Stopwatch!</h1>
      <p className="text-lg text-center max-w-xl text-gray-300">
        Action Stopwatch is a revolutionary device designed to solve your need for performance tracking. Whether you're an athlete, a coach, or just someone who loves to measure progress, this device is for you.
      </p>
      <p className="text-md text-center max-w-xl text-gray-300">
        This product is a wearable stopwatch. By applying pressure with your fingers, you can easily activate or deactivate the timer—no more fumbling with buttons or losing focus during your activity.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLScDXsqIcfPXpXtIxsLNe9CHqZhh3bGKNow78rvmZ_Nbw-xQaA/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 text-center transition-colors duration-300"
        >
          Sign up for Newsletter
        </a>
        <Link
          href="/preorder"
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-700 text-center transition-colors duration-300"
        >
          Preorder Now
        </Link>
      </div>
      <div className="mt-8">
        <Link href="/specs" className="text-blue-400 hover:text-blue-300 transition-colors duration-300">
          See Product Specs
        </Link>
      </div>
    </div>
  );
}
