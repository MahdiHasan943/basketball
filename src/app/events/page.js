
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
    title: "Events | Pure Passion Sports",
    description: "Upcoming basketball tournaments and events."
};

const eventsList = [
    {
        id: 1,
        title: "Summer 3v3 Classic",
        date: "July 12, 2024",
        time: "9:00 AM - 4:00 PM",
        location: "Main Court",
        description: "Fast-paced 3v3 action for all age groups. Grab your teammates and compete for the championship.",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Back to School Clinic",
        date: "August 15, 2024",
        time: "10:00 AM - 2:00 PM",
        location: "Training Facility",
        description: "Get ready for the school season with intensive skill work and conditioning drills.",
        image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Winter League Tryouts",
        date: "October 1, 2024",
        time: "6:00 PM - 8:00 PM",
        location: "Elite Arena",
        description: "Showcase your talent and earn a spot on one of our competitive travel teams.",
        image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=800&auto=format&fit=crop"
    }
];

export default function EventsPage() {
    return (
        <main style={{ paddingTop: '80px' }}>
            <div className="container" style={{ padding: '4rem 2rem' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Upcoming <span className="text-gradient">Events</span></h1>
                <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem', color: 'var(--text-muted)' }}>
                    Mark your calendars. From tournaments to showcases, don't miss out on the action.
                </p>

                <div style={{ display: 'grid', gap: '3rem' }}>
                    {eventsList.map((event) => (
                        <div key={event.id} className="glass-panel" style={{
                            padding: '2rem',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '2rem',
                            alignItems: 'center'
                        }}>
                            <div style={{ height: '250px', borderRadius: '12px', overflow: 'hidden' }}>
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{event.title}</h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.5rem', color: 'var(--secondary)', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                    <span>📅 {event.date}</span>
                                    <span>⏰ {event.time}</span>
                                    <span>📍 {event.location}</span>
                                </div>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.7' }}>
                                    {event.description}
                                </p>
                                <button className="btn btn-primary">Register Now</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <CallToAction />
        </main>
    );
}
