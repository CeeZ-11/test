import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Landing } from './pages/Landing';
import { RSVPFlow } from './pages/RSVPFlow';
import { Confirmation } from './pages/Confirmation';
import { EventDetails } from './pages/EventDetails';
import { Gallery } from './pages/Gallery';
import { AdminDashboard } from './pages/AdminDashboard';
import { SeatingPlanner } from './pages/SeatingPlanner';
// Placeholder components for routes we haven't built yet
const PlaceholderPage = ({ title }: {title: string;}) =>
<div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-4xl font-serif text-charcoal mb-4">{title}</h1>
      <p className="text-muted">This page is under construction.</p>
    </div>
  </div>;

export function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/rsvp" element={<RSVPFlow />} />
            <Route path="/rsvp/confirmation" element={<Confirmation />} />
            <Route path="/details" element={<EventDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/seating" element={<SeatingPlanner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>);

}