import EventCard from "./EventCard";

import img1 from "../assets/pro.jpg";
import img2 from "../assets/bday.jpg";
import img3 from "../assets/music.jpg";
import img4 from "../assets/start.jpg";
import img5 from "../assets/yoga.jpg";

const events = [
  {
    _id: "1",
    title: "Professional Event",
    description: "Business meeting and seminars",
    date: "2026-05-10",
    category: "Professional",
    imageUrl: img1
  },
  {
    _id: "2",
    title: "Birthday Party",
    description: "Fun birthday celebration",
    date: "2026-06-15",
    category: "Birthday",
    imageUrl: img2
  },
  {
    _id: "3",
    title: "Music Event",
    description: "Live music concert",
    date: "2026-07-20",
    category: "Entertainment",
    imageUrl: img3
  },
  {
    _id: "4",
    title: "Startup Meetup",
    description: "Entrepreneur networking",
    date: "2026-08-10",
    category: "Business",
    imageUrl: img4
  },
  {
    _id: "5",
    title: "Yoga Session",
    description: "Health and wellness event",
    date: "2026-09-05",
    category: "Wellness",
    imageUrl: img5
  }
];

const EventList = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
};

export default EventList;