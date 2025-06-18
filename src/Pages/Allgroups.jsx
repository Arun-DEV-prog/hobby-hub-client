import React, { Suspense } from 'react'
import { useLoaderData } from 'react-router'
import GroupsCard from '../components/GroupsCard';
import Loading from '../components/Loading';

const Allgroups = () => {
    const groupsData=useLoaderData();
 
  return (
    <div>
       <div className=' grid md:grid-cols-3 lg:grid-cols-3 justify-items-center p-4 items-center gap-4 '>
          <Suspense fallback={<Loading/>}>
                 {
            groupsData.map(groups=><GroupsCard key={Math.random()} groups={groups}></GroupsCard>)
          }
          </Suspense>
       </div>
    </div>  
  )
}

export default Allgroups
