import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';

import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthProvider';

const CreateGroup = () => {
  const { user } = useContext(AuthContext); // assumes user object contains displayName & email
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    const groupData = {
      ...data,
      maxMembers: parseInt(data.maxMembers),
      createdAt: new Date()
    };

    try {
      const res = await fetch('https://hobbyhub-server-lovat.vercel.app/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(groupData),
      });

      if (res.ok && user) {
        Swal.fire('Success!', 'Group created successfully!', 'success');
        reset();
      } else {
        Swal.fire('Error', 'Failed to create group.', 'error');
      }
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-black dark:text-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6">Create a New Hobby Group</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 dark:text-white">
        <input {...register('name')} placeholder="Group Name " className="input w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 " required />

        <select {...register('category')} className="select w-full bg-white dark:bg-gray-800 dark:text-white" required>
          <option value="">Select Hobby Category</option>
          <option value="Drawing & Painting">Drawing & Painting</option>
          <option value="Photography">Photography</option>
          <option value="Video Gaming">Video Gaming</option>
          <option value="Fishing">Fishing</option>
          <option value="Running">Running</option>
          <option value="Cooking">Cooking</option>
          <option value="Reading">Reading</option>
          <option value="Writing">Writing</option>
        </select>

        <textarea {...register('description')} placeholder="Group Description" className="textarea w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400" rows="3" required />

        <input {...register('location')} placeholder="Meeting Location" className="input w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400" required />

        <input {...register('maxMembers')} type="number" placeholder="Max Members" className="input w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400" required />

        <input {...register('startDate')} type="date" className="input w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400" required />

        <input {...register('image')} placeholder="Image URL" className="input w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400" required />

        <input
          {...register('username')}
          value={user?.displayName || 'Anonymous'}
          readOnly
          className="input w-full  bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
        />

        <input
          {...register('email')}
          value={user?.email || ''}
          readOnly
          className="input w-full bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
        />

        <button type="submit" className="btn bg-blue-500 text-white hover:bg-blue-600 w-full">
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateGroup;
