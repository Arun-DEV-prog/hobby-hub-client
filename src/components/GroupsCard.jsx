import React, { use } from 'react'
import { AuthContext } from '../context/AuthProvider'
import { Link, NavLink } from 'react-router'

const GroupsCard = ({groups}) => {
    const {user}=use(AuthContext)
     const {name,category,image,description,_id}=groups
  return (
    <div>
       
           

           <div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={image}
      alt="Shoes" />
  </figure>
  <div class="card-body dark:bg-black">
    <h2 class="card-title">{category}</h2>
    <p>{description}</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary"> <Link to={`/allgroups/${_id}`}>See More</Link> </button>
    </div>
  </div>
</div>
       
    </div>
  )
}

export default GroupsCard
