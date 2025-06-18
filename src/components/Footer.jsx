import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-2">HobbyHub</h3>
            <p className="text-sm">
              Explore, join, or create hobby groups and connect with like-minded people!
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/allgroups" className="hover:underline">All Groups</Link></li>
              <li><Link to="/create-group" className="hover:underline">Create Group</Link></li>
              <li><Link to="/myGroups" className="hover:underline">My Groups</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Categories</h4>
            <ul className="space-y-1 text-sm">
              <li>Drawing & Painting</li>
              <li>Photography</li>
              <li>Gaming</li>
              <li>Cooking</li>
              <li>Writing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p className="text-sm">Email: support@hobbyhub.com</p>
            <p className="text-sm">Location: Dhaka, Bangladesh</p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-300 dark:border-gray-700 pt-4 text-center text-sm">
          &copy; {new Date().getFullYear()} HobbyHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
