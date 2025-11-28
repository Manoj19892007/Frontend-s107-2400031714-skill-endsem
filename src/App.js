import React, { useState, useCallback, memo, useEffect, useRef } from 'react';
import './App.css';

const BookingModal = ({ event, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-8 rounded-lg max-w-md w-full mx-4">
      <h2 className="text-2xl font-bold mb-4">{event.name}</h2>
      <p className="mb-6">Booking confirmation modal</p>
      <button onClick={onClose} className="px-6 py-2 border rounded-lg hover:bg-gray-100">
        Close
      </button>
    </div>
  </div>
);

const EventItem = memo(({ event, onBook }) => {
  useEffect(() => {
    console.log(`${event.name} rendered`);
  });

  return (
    <div className="p-6 border rounded-lg shadow-md hover:shadow-lg">
      <h3 className="text-xl font-semibold mb-2">{event.name}</h3>
      <p className="text-gray-600 mb-4">Seats: {event.seats}</p>
      <button
        onClick={() => onBook(event.id)}
        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
      >
        Book Event
      </button>
    </div>
  );
});

const EventList = memo(({ events, onBookEvent }) => {
  useEffect(() => {
    console.log('EventList rendered');
  });

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {events.map(event => (
        <EventItem key={event.id} event={event} onBook={onBookEvent} />
      ))}
    </div>
  );
});

const EventPortal = () => {
  const [events] = useState([
    { id: 1, name: 'Tech Conference', seats: 50 },
    { id: 2, name: 'Music Festival', seats: 100 },
    { id: 3, name: 'Workshop', seats: 20 }
  ]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Use a ref to count renders safely
  const renderRef = useRef(0);
  renderRef.current += 1;
  console.log(`Portal render #${renderRef.current}`);

  const bookEvent = useCallback((eventId) => {
    console.log('✅ Book clicked:', eventId);
    const event = events.find(e => e.id === eventId);
    setSelectedEvent(event);
  }, [events]);

  const closeModal = useCallback(() => {
    console.log('❌ Modal closed');
    setSelectedEvent(null);
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1 className="text-4xl font-bold mb-8 text-gray-800 text-center">Event Booking Portal</h1>
      <EventList events={events} onBookEvent={bookEvent} />
      {selectedEvent && <BookingModal event={selectedEvent} onClose={closeModal} />}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg text-sm">
        <strong>Performance Test:</strong> Click buttons → Watch console
      </div>
    </div>
  );
};

function App() { return <EventPortal />; }
export default App;
