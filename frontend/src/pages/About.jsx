import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto mt-12 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
            <h1 className="text-4xl font-extrabold text-slate-800 mb-6 text-center">About Evently</h1>
            <div className="space-y-8 text-lg text-slate-600 leading-relaxed font-light">
                <div className="w-full h-80 rounded-2xl overflow-hidden shadow-md">
                    <img 
                        src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop" 
                        alt="Event Conference" 
                        className="w-full h-full object-cover"
                    />
                </div>

                <p>
                    Welcome to <span className="font-semibold text-indigo-600">Evently</span>, your premier platform for managing and discovering exceptional events. Our mission is to simplify the process of hosting and attending events, whether they are professional conferences, joyous celebrations, or intimate gatherings.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-8">
                    <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                        <h3 className="text-xl font-bold text-indigo-800 mb-3">Our Vision</h3>
                        <p className="text-indigo-900/80 text-base">
                            We believe that bringing people together should be effortless and inspiring. Evently provides the tools you need to create memorable experiences without the typical administrative hassle.
                        </p>
                    </div>
                    <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                        <h3 className="text-xl font-bold text-emerald-800 mb-3">What We Do</h3>
                        <p className="text-emerald-900/80 text-base">
                            From robust ticketing to seamless user management and beautiful event showcases, Evently is built on the modern MERN stack to deliver a fast, reliable, and secure platform for all your event coordination needs.
                        </p>
                    </div>
                </div>

                <p>
                    Our team is dedicated to continuous improvement and innovation. We regularly update Evently with new features to better serve our diverse community of organizers and attendees. Join us in making event management a breeze!
                </p>

                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 mt-12">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-200 pb-4">Know More</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4 text-base text-slate-700 mt-4">
                            <p><strong>Event Manager:</strong> Sharayu Shankar More</p>
                            <p><strong>Address:</strong> 101 Evently Tower, Tech Park, City Center</p>
                            <p><strong>Email:</strong> sharayu.more@evently.com</p>
                            <p><strong>Phone:</strong> +91 98765 43210</p>
                        </div>
                        <div className="w-full h-48 md:h-full rounded-xl overflow-hidden border border-slate-200 shadow-sm min-h-[200px]">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.04711155981!2d73.78054817578052!3d18.524598599427613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                                width="100%" 
                                height="100%" 
                                style={{border:0}} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
