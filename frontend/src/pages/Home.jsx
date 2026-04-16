import { useState, useEffect } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';
import { Loader2 } from 'lucide-react';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/events');
                setEvents(data);
            } catch (error) {
                console.error("Error fetching events:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-indigo-600 h-10 w-10" />
            </div>
        );
    }

    return (
        <div>
            {/* Hero Section */}
            <div className="text-center mb-16 mt-8">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                    Discover Amazing <span className="text-indigo-600">Events</span>
                </h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                    Explore our curated list of birthdays, anniversaries, and professional events. Join us to celebrate and connect.
                </p>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.length > 0 ? (
                    events.map((event) => (
                        <EventCard key={event._id} event={event} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 bg-white rounded-2xl shadow-sm border border-slate-100">
                        <p className="text-slate-500 text-lg">No events found. Check back later!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
