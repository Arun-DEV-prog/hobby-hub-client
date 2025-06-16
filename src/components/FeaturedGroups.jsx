import React, { useEffect, useState } from 'react'


const FeaturedGroups = () => {
     const [groups,setGroups]=useState([]);
     useEffect(()=>{
        fetch('feturedData.json')
        .then(res=>res.json())
        .then(data=>setGroups(data))
     },[])
    const ongoingGroups=groups.filter(group=>group.status==='ongoing').slice(0,6);
  return (
    <div>
      <section id="featured-groups" className="py-12 px-4 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
        🌟 Featured Hobby Groups
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {ongoingGroups.map(group => (
          <div key={group.id} className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden transition transform hover:scale-[1.02]">
            <img src={group.image} alt={group.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{group.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{group.description}</p>
              <p className="mt-2 text-xs text-green-500 font-medium uppercase">{group.status}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  )
}

export default FeaturedGroups
