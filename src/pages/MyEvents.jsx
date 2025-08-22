import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import EventCard from "../components/EventCard";

const MyEvents = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get("/events/myevents");
        setEvents(res.data);
      } catch (err) {
        console.error(err.response);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">My Events</h2>
      {events.length === 0 ? (
        <p className="text-center text-gray-500">No events created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEvents;
