import React from 'react';
import { Link } from 'react-router';
import { Typewriter } from 'react-simple-typewriter';


const IntroSection = () => {
  return (
    <section className="bg-white dark:bg-gray-900 py-16 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          Welcome to <span className="text-blue-600">HobbyHub</span>
        </h1>
        <h2 className="text-3xl text-gray-700 dark:text-gray-300">
          A place for{' '}
          <span className="text-blue-500 font-semibold">
            <Typewriter
              words={['Artists', 'Coders', 'Gamers', 'Writers', 'Makers', 'You!']}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </span>
        </h2>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
          Create or join communities based on your hobbies and interests.
          Collaborate, share, and grow together.
        </p>
        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
           <Link to='/login' >Get Started</Link>
        </button>
      </div>
    </section>
  );
};

export default IntroSection;
