"use client";

export default function TastingRoom() {
    return (
        <main className="min-h-screen text-neutral-900 bg-[#f8f8f2] flex flex-col items-center justify-center pt-32 px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-serif italic mb-6">Tasting Room</h1>
            <p className="text-sm tracking-widest uppercase text-gray-500 mb-12">Savor Top-tier Culinary Creations.</p>
            <a href="/" className="px-6 py-3 border border-neutral-900 text-neutral-900 rounded-full text-xs uppercase tracking-wider hover:bg-neutral-900 hover:text-white transition">Back to Home</a>
        </main>
    );
}
