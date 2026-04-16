import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Plus, MessageSquare, Calendar as CalendarIcon, Loader2 } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [messages, setMessages] = useState([]);
    const [activeTab, setActiveTab] = useState('events'); // events, msgs, add
    const [loading, setLoading] = useState(true);

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [category, setCategory] = useState('Professional Events');
    const [image, setImage] = useState(null);

    const config = {
        headers: { Authorization: `Bearer ${user?.token}` }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const [eventsRes, msgsRes] = await Promise.all([
                axios.get('http://localhost:5000/api/events'),
                axios.get('http://localhost:5000/api/messages', config)
            ]);
            setEvents(eventsRes.data);
            setMessages(msgsRes.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) fetchData();
    }, [user]);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this event?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/events/${id}`, config);
            fetchData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddEvent = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);
            formData.append('date', date);
            formData.append('category', category);
            if (image) formData.append('image', image);

            await axios.post('http://localhost:5000/api/events', formData, config);
            
            // Reset and switch tab
            setTitle(''); setDescription(''); setDate(''); setImage(null);
            setActiveTab('events');
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Error adding event');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-indigo-600 h-10 w-10" />
            </div>
        );
    }

    if (user?.role !== 'admin') {
        return <div className="text-center mt-20 text-red-600 font-bold text-2xl">Access Denied</div>;
    }

    return (
        <div className="max-w-6xl mx-auto mt-8">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-8">Admin Dashboard</h1>

            <div className="flex gap-4 mb-8">
                <button 
                    onClick={() => setActiveTab('events')} 
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${activeTab === 'events' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                >
                    <CalendarIcon size={18} /> Manage Events
                </button>
                <button 
                    onClick={() => setActiveTab('add')} 
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${activeTab === 'add' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                >
                    <Plus size={18} /> Add Event
                </button>
                <button 
                    onClick={() => setActiveTab('msgs')} 
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${activeTab === 'msgs' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                >
                    <MessageSquare size={18} /> Contact Messages
                </button>
            </div>

            {/* Events List View */}
            {activeTab === 'events' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100 uppercase tracking-wide">
                                <th className="p-4 rounded-tl-2xl">Event</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Date</th>
                                <th className="p-4 text-right rounded-tr-2xl">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map(ev => (
                                <tr key={ev._id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                    <td className="p-4 font-semibold text-slate-800">{ev.title}</td>
                                    <td className="p-4 text-slate-500"><span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs">{ev.category}</span></td>
                                    <td className="p-4 text-slate-500">{new Date(ev.date).toLocaleDateString()}</td>
                                    <td className="p-4 text-right">
                                        <button 
                                            onClick={() => handleDelete(ev._id)} 
                                            className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {events.length === 0 && (
                                <tr><td colSpan="4" className="p-8 text-center text-slate-500">No events found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Contact Messages View */}
            {activeTab === 'msgs' && (
                <div className="grid gap-4">
                    {messages.map(msg => (
                        <div key={msg._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg">{msg.name}</h4>
                                    <p className="text-indigo-600 text-sm font-medium">{msg.email}</p>
                                </div>
                                <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{new Date(msg.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-slate-600 bg-slate-50 p-4 rounded-xl">{msg.message}</p>
                        </div>
                    ))}
                    {messages.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-2xl">
                            <MessageSquare className="mx-auto text-slate-300 h-12 w-12 mb-3" />
                            <p className="text-slate-500">No messages yet.</p>
                        </div>
                    )}
                </div>
            )}

            {/* Add Event Form */}
            {activeTab === 'add' && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 max-w-2xl">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Create New Event</h2>
                    <form onSubmit={handleAddEvent} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
                            <input value={title} onChange={e => setTitle(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                            <textarea value={description} onChange={e => setDescription(e.target.value)} required rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"></textarea>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                                <input type="date" value={date} onChange={e => setDate(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white">
                                    <option value="Birthday">Birthday</option>
                                    <option value="Anniversary">Anniversary</option>
                                    <option value="Professional Events">Professional Events</option>
                                    <option value="Celebration">Celebration</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Event Image</label>
                            <input type="file" onChange={e => setImage(e.target.files[0])} accept="image/*" className="w-full px-4 py-3 rounded-xl border border-slate-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                        </div>
                        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl mt-4 transition-colors">Submit Event</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
