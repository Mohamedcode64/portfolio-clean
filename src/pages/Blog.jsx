import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../config/blog';

// SVG Icons
function CalendarIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 002.856-3.515 10.009 10.009 0 01-2.878.856c1.034-.624 1.828-1.613 2.201-2.788-.97.575-2.045.997-3.188 1.223-.916-.976-2.217-1.584-3.659-1.584-2.769 0-5.009 2.24-5.009 5.009 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.738.886 3.272 2.231 4.177-.823-.026-1.599-.25-2.275-.621v.061c0 2.424 1.724 4.449 4.015 4.904-.42.115-.863.174-1.321.174-.323 0-.635-.031-.94-.089.635 1.978 2.478 3.418 4.664 3.459-1.713 1.342-3.869 2.142-6.212 2.142-.404 0-.801-.025-1.193-.072 2.231 1.43 4.882 2.265 7.721 2.265 9.266 0 14.325-7.694 14.325-14.353 0-.215-.005-.431-.014-.646.983-.71 1.835-1.6 2.511-2.616z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.836 0-9.754h3.554v1.391c.43-.665 1.198-1.61 2.915-1.61 2.132 0 3.732 1.39 3.732 4.377v5.596zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.71 0-.956.77-1.71 1.952-1.71 1.18 0 1.913.754 1.938 1.71 0 .952-.758 1.71-1.975 1.71zm1.946 11.597H3.392V9.558h3.891v10.894zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// Right Sidebar Component
function RightSidebar({ currentPost, latestPosts }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Get unique categories
  const categories = Array.from(new Set(BLOG_POSTS.map(p => p.category)));

  // Calendar state - highlight a random day
  const [highlightedDay] = useState(Math.floor(Math.random() * 28) + 1);

  return (
    <div className="space-y-6">
      {/* Search Widget */}
      <div className="bg-white border border-gray-200 p-5">
        <div className="relative">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-7 pr-3 py-2 border border-gray-300 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Latest Posts Widget */}
      <div className="bg-white border border-gray-200 p-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Latest Posts</h3>
        <ul className="space-y-3">
          {latestPosts.map((post) => (
            <li key={post.id}>
              <a
                href={`/blog/${post.id}`}
                className="text-xs text-gray-600 hover:text-orange-500 transition-colors line-clamp-2"
              >
                {post.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories Widget */}
      <div className="bg-white border border-gray-200 p-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Categories</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <a
                href="#"
                className="text-xs text-gray-600 hover:text-orange-500 transition-colors"
              >
                {cat}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Calendar Widget */}
      <div className="bg-white border border-gray-200 p-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Calendar</h3>
        <div className="text-xs">
          <div className="text-center mb-4">
            <p className="font-semibold text-gray-700">January 2026</p>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
              <div key={day} className="font-semibold text-gray-500 py-1">
                {day}
              </div>
            ))}
            {Array.from({ length: 35 }).map((_, i) => {
              const day = i - 3 + 1;
              const isCurrentMonth = day > 0 && day <= 31;
              const isHighlighted = isCurrentMonth && day === highlightedDay;

              return (
                <div
                  key={i}
                  className={`py-1 ${
                    isHighlighted
                      ? 'bg-orange-500 text-white font-semibold'
                      : isCurrentMonth
                      ? 'text-gray-600'
                      : 'text-gray-300'
                  }`}
                >
                  {isCurrentMonth ? day : ''}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Blog Component - Show listing only
export default function Blog() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-8 py-10">
      {/* Center White Container */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">

        {/* Watermark Header */}
        <div className="text-center mb-12 relative">
          <h1 className="text-7xl font-bold text-gray-100 leading-none">
            Blog
          </h1>

          <span className="inline-block bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded mt-2">
            My Diary
          </span>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => navigate(`/blog/${post.id}`)}
              className="cursor-pointer border border-gray-200 hover:border-orange-400 transition bg-white"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />

                {/* Date Badge */}
                <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-2 leading-none">
                  {post.date.split(" ")[0]}
                </div>
              </div>

              {/* Text */}
              <div className="p-5">
                <p className="text-xs uppercase text-gray-400 mb-2">
                  {post.category}
                </p>

                <h2 className="text-sm font-semibold text-gray-900 leading-snug">
                  {post.title}
                </h2>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-12">
          <button className="border border-orange-500 text-orange-500 px-6 py-2 text-sm font-semibold hover:bg-orange-500 hover:text-white transition">
            See All Posts
          </button>
        </div>
      </div>
    </div>
  );
}
