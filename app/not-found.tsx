import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="bg-navy min-h-screen flex items-center justify-center text-center px-4">
      <div className="flex flex-col items-center">

        {/* 404 */}
        <span className="font-display font-extrabold text-9xl text-pink leading-none select-none">
          404
        </span>

        {/* Heading */}
        <h2 className="font-display font-bold text-3xl text-white mt-4">
          Page Not Found
        </h2>

        {/* Body */}
        <p className="text-gray-custom-400 font-body text-base mt-2 max-w-sm leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="mt-8 inline-flex items-center bg-pink hover:bg-pink-light text-white font-body font-semibold px-8 py-3 rounded-full transition-colors duration-200"
        >
          Back to Home
        </Link>

      </div>
    </div>
  )
}
