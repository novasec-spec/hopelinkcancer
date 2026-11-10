import React from 'react';

export default function LandingPage() {
  return (
    <div className="container">
      <div className="card">
        <h1>HopeLinkCancer: A Community of Hope</h1>
        <p className="text-lg text-gray-700">Connect with others affected by cancer through shared experiences, trusted resources, and supportive community events.</p>
        <div className="mt-6 flex gap-4">
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-secondary transition">Join the Community</button>
          <button className="px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition">Explore Resources</button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-2">10,000+</h3>
          <p>Active Community Members</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-2">500+</h3>
          <p>Educational Resources</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-2">200+</h3>
          <p>Monthly Support Events</p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Featured Survivor Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white font-bold mr-4">A</div>
              <div>
                <h3>Alex Morgan</h3>
                <p className="text-sm text-gray-600">Survivor, Breast Cancer</p>
              </div>
            </div>
            <p>"HopeLinkCancer helped me find my voice and connect with others who truly understand."</p>
          </div>
          <div className="card">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white font-bold mr-4">J</div>
              <div>
                <h3>Jamie Chen</h3>
                <p className="text-sm text-gray-600">Caregiver, Prostate Cancer</p>
              </div>
            </div>
            <p>"The community resources eased my anxiety during my family member's treatment."</p>
          </div>
        </div>
      </div>
    </div>
  );
}