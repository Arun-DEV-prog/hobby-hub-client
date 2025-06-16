import React from 'react'

const CommunityHighlight = () => {
  return (
   <section className="bg-gray-50 dark:bg-gray-800 py-16 px-4" id="highlights">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-10">
          📸 Community Highlights
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            "https://i.ibb.co/NnK56SJN/chang-duong-Sj0i-Mtq-Z4w-unsplash.jpg",
            "https://i.ibb.co/Cs0pHkHj/band-performing-studio.jpg",
            "https://i.ibb.co/7J0Y4wmZ/young-children-making-diy-project-from-upcycled-materials-23-2149391106.jpg",
            "https://i.ibb.co/jkBS3mDN/medium-shot-people-book-club.jpg",
            "https://i.ibb.co/sdxDzS10/group-multiracial-teens-playing-video-games-video-game-club-with-blue-red-illumination-excited-becau.jpgg",
            "https://i.ibb.co/MyYC9GKW/istockphoto-542933588-612x612.jpg"
          ].map((url, idx) => (
            <img
              key={idx}
              src={url}
              alt={`Highlight ${idx + 1}`}
              className="rounded-lg shadow-md w-full h-48 object-cover hover:scale-[1.02] transition"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityHighlight
