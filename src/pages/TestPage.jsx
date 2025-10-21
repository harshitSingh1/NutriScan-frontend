import React from 'react';

export default function TestPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Test basic Tailwind classes */}
        <div className="p-8 bg-white rounded-lg shadow-lg">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Tailwind CSS Test
          </h1>
          
          <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2">
            <div className="p-4 text-white bg-blue-500 rounded-lg">
              <p className="font-semibold">Blue Box</p>
              <p>If this is blue, colors work</p>
            </div>
            
            <div className="p-4 text-white bg-green-500 rounded-lg">
              <p className="font-semibold">Green Box</p>
              <p>If this is green, colors work</p>
            </div>
          </div>

          {/* Test custom colors */}
          <div className="p-4 mb-4 text-white rounded-lg bg-primary-500">
            <p className="font-semibold">Primary Color</p>
            <p>This should be teal/green</p>
          </div>

          <div className="p-4 mb-4 text-white rounded-lg bg-secondary-500">
            <p className="font-semibold">Secondary Color</p>
            <p>This should be lime green</p>
          </div>

          {/* Test responsive design */}
          <div className="p-4 bg-yellow-100 rounded-lg">
            <p className="text-lg font-bold text-yellow-800 font-heading">
              Responsive Test
            </p>
            <p className="text-sm text-yellow-700 md:text-base">
              This text should change size on different screens
            </p>
          </div>

          {/* Test buttons */}
          <div className="flex gap-4 mt-6">
            <button className="px-6 py-2 text-white transition-colors rounded-lg bg-primary-600 hover:bg-primary-700">
              Primary Button
            </button>
            <button className="px-6 py-2 text-white transition-colors rounded-lg bg-secondary-600 hover:bg-secondary-700">
              Secondary Button
            </button>
            <button className="px-6 py-2 text-white transition-colors bg-gray-600 rounded-lg hover:bg-gray-700">
              Neutral Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}