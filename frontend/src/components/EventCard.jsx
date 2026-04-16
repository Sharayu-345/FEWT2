import { Link } from 'react-router-dom';
import { Calendar, Tag } from 'lucide-react';


const EventCard = ({ event }) => {
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
            <div className="aspect-[4/3] overflow-hidden relative">
                {event.imageUrl ? (
                    <img 
                        src={event.imageUrl} 
                        alt={event.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-indigo-300">
                        <Tag size={48} />
                    </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 shadow-sm">
                    {event.category}
                </div>
            </div>
            
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1">{event.title}</h3>
                
                <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-grow">
                    {event.description}
                </p>
                
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                    <Calendar size={16} className="text-indigo-500" />
                    <span>{formattedDate}</span>
                </div>
                
                <Link 
                    to={`/event/${event._id}`} 
                    className="mt-auto items-center justify-center flex bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white font-medium py-2.5 rounded-xl transition-colors"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default EventCard;
