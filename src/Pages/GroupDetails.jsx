import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const GroupDetails = () => {
  const { id } = useParams();
  const allData = useLoaderData();

  const singData = allData.find(data => data._id === id);

  if (!singData) {
    return <p className="text-center mt-10 text-red-500">Group not found.</p>;
  }

  return (
    <div className='p-4'>
      <h1 className='text-center text-3xl mt-5 dark:text-white'>Group Details</h1>
      <div className='p-4 mt-5'>
        <div className="card card-side bg-base-100 shadow-md dark:bg-gray-800">
          <figure className="w-1/2 p-4">
            <img src={singData.image} alt={singData.name} className="rounded-lg w-full h-auto object-cover" />
          </figure>
          <div className="card-body w-1/2">
            <h2 className="card-title text-2xl font-bold dark:text-white">{singData.name}</h2>
            <p className='dark:text-white'><strong>Category:</strong> {singData.category}</p>
            <p className='dark:text-white'><strong>Description:</strong> {singData.description}</p>
            <p className='dark:text-white'><strong>Location:</strong> {singData.location}</p>
            <p className='dark:text-white'><strong>Max Members:</strong> {singData.maxMembers}</p>
            <p className='dark:text-white'><strong>Start Date:</strong> {new Date(singData.startDate).toLocaleDateString()}</p>
            <p className='dark:text-white'><strong>Creator Name:</strong> {singData.username}</p>
            <p className='dark:text-white'><strong>Creator Email:</strong> {singData.email || 'N/A'}</p>
            <p className='dark:text-white'><strong>Created At:</strong> {new Date(singData.createdAt).toLocaleString()}</p>
            <div className="card-actions justify-end mt-4">
              <button className="btn btn-primary">Join Group</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupDetails;
