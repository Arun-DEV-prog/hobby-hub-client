import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthProvider';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const MyGroups = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://hobbyhub-server-lovat.vercel.app/groups?email=${user.email}`)
        .then(res => res.json())
        .then(data => setGroups(data));
    }
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "This group will be permanently deleted.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(result => {
      if (result.isConfirmed) {
        fetch(`https://hobbyhub-server-lovat.vercel.app/groups/${id}`, {
          method: 'DELETE'
        })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount > 0) {
              Swal.fire('Deleted!', 'Group has been deleted.', 'success');
              setGroups(groups.filter(group => group._id !== id));
            }
          });
      }
    });
  };

  return (
    <div className='p-6'>
      <h2 className='text-3xl text-center mb-6 font-bold dark:text-white'>My Groups</h2>

      <div className="overflow-x-auto">
        <table className="table w-full text-sm dark:text-white">
          <thead className="bg-gray-200 dark:text-white dark:bg-gray-700">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Category</th>
              <th>Location</th>
              <th>Max Members</th>
              <th>Start Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group, index) => (
              <tr key={group._id} className="hover:bg-gray-100 dark:hover:bg-gray-800">
                <td>{index + 1}</td>
                <td>{group.name}</td>
                <td>{group.category}</td>
                <td>{group.location}</td>
                <td>{group.maxMembers}</td>
                <td>{new Date(group.startDate).toLocaleDateString()}</td>
                <td className="space-x-2">
                  <button className="btn btn-xs btn-warning"><Link to={`/updategroup/${group._id}`}>Update</Link></button>
                  <button onClick={() => handleDelete(group._id)} className="btn btn-xs btn-error">Delete</button>
                </td>
              </tr>
            ))}
            {groups.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-4">No groups found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyGroups;
