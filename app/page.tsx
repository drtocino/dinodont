import Image from "next/image";

export default function Home() {
  return (
    <div className="light">
      <div className="bg-white p-4 flex items-center justify-center text-[var(--secondary)]">
        <div className="flex">
          <Image
            src="/assets/images/dentist-logo.png"
            alt="Logo"
            width={100}
            height={100}
            className="mr-4"
          />
          <h2 className="text-4xl items-center justify-center font-bold">Cuidamos tu sonrisa en Odonto plus</h2>
        </div>
        <Image
          src="/assets/images/dentist-logo.png"
          alt="Logo"
          width={100}
          height={100}
          className="ml-4"
        />
      </div>
      <div className="bg-[var(--primary)] text-[var(--secondary)] flex items-center justify-center">
        <h1 className="text-3xl font-bold">Odontoplus</h1>
        <p className="mt-4 text-gray-600">
          This is a simple Next.js application with Tailwind CSS.
        </p>
      </div>
    </div>
  );
}
