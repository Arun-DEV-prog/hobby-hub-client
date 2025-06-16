import React from 'react'

const WhyJoin = () => {
  return (
   <section className="bg-white dark:bg-gray-900 py-16 px-4" id="why-join">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
          💡 Why Join HobbyHub?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-10">
          Discover your passions, connect with like-minded people, and explore new hobbies — all in one place!
        </p>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="p-6 border rounded-lg dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">👥 Community Groups</h3>
            <p className="text-gray-600 dark:text-gray-400">Join and create hobby-based groups with people near you.</p>
          </div>
          <div className="p-6 border rounded-lg dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">🎯 Skill Sharing</h3>
            <p className="text-gray-600 dark:text-gray-400">Attend workshops, webinars, or host your own events.</p>
          </div>
          <div className="p-6 border rounded-lg dark:border-gray-700">
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">📅 Event Calendar</h3>
            <p className="text-gray-600 dark:text-gray-400">Stay up to date with hobby meetups, contests, and fests.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyJoin
