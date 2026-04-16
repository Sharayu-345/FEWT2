import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Tag, ArrowLeft, Loader2 } from 'lucide-react';

const EventDetails = () => {
    const { id } = useParams();
    const [eventData, setEventData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/events/${id}`);
                setEventData(data);
            } catch (err) {
                setError('Event not found.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-indigo-600 h-10 w-10" />
            </div>
        );
    }

    if (error || !eventData) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">{error}</h2>
                <Link to="/" className="text-indigo-600 hover:underline">Back to Home</Link>
            </div>
        );
    }

    const formattedDate = new Date(eventData.date).toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
            <div className="h-64 md:h-96 w-full relative bg-slate-100">
                {eventData.imageUrl ? (
                    <img 
                        src={eventData.imageUrl} 
                        alt={eventData.title} 
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                        <Tag size={64} className="mb-4 opacity-50" />
                        <span>No image available</span>
                    </div>
                )}
                <Link to="/" className="absolute top-6 left-6 bg-white/80 hover:bg-white backdrop-blur-md p-2 rounded-full text-slate-800 hover:text-indigo-600 transition-colors shadow-sm">
                    <ArrowLeft />
                </Link>
            </div>
            
            <div className="p-8 md:p-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold">
                        {eventData.category}
                    </span>
                    <span className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                        <Calendar size={16} className="text-indigo-500" />
                        {formattedDate}
                    </span>
                </div>
                
                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8">{eventData.title}</h1>
                
                <div className="prose prose-indigo max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap mb-10">
                    {eventData.description}
                </div>

                <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                    <div className="bg-slate-50 p-6 rounded-2xl">
                        <h3 className="text-lg font-bold text-slate-800 mb-2">Location & Venue</h3>
                        <p className="text-slate-600 text-sm">
                            <strong>Grand Event Center</strong><br />
                            123 Main Boulevard, Tech District<br />
                            Pune, Maharashtra, India
                        </p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl">
                        <h3 className="text-lg font-bold text-slate-800 mb-2">Event Schedule</h3>
                        <ul className="text-slate-600 text-sm space-y-2">
                            <li><strong>09:00 AM:</strong> Registration & Welcome</li>
                            <li><strong>10:30 AM:</strong> Keynote Session</li>
                            <li><strong>01:00 PM:</strong> Networking Lunch</li>
                            <li><strong>04:00 PM:</strong> Closing Remarks</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
