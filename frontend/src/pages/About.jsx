import { Link } from 'react-router-dom';

const services = [
    {
        icon: '📊',
        color: 'blue',
        title: 'Academic Tracking',
        description:
            'Real-time grade, marks, and progress tracking for every student. Teachers can instantly record results while parents and students access them through their personal dashboards.',
    },
    {
        icon: '📅',
        color: 'green',
        title: 'Attendance Management',
        description:
            'Automated daily attendance marking and reports. Parents receive instant notifications when their child is absent, keeping them always in the loop.',
    },
    {
        icon: '📝',
        color: 'purple',
        title: 'Assignment & Resource Hub',
        description:
            'Teachers upload assignments, notes, and study materials in one place. Students download them anytime, anywhere, never missing deadlines again.',
    },
    {
        icon: '💬',
        color: 'orange',
        title: 'Secure Communication',
        description:
            'End-to-end secure messaging between teachers and parents. Role-based access ensures every conversation stays private, relevant, and professional.',
    },
    {
        icon: '💰',
        color: 'teal',
        title: 'Fee Management',
        description:
            'Transparent fee records, payment status, and history for every student. Administrators can manage fee structures while parents stay aware of pending dues.',
    },
    {
        icon: '🗓️',
        color: 'red',
        title: 'Timetable & Scheduling',
        description:
            'Dynamic class timetable management for both teachers and students. Admins can update schedules instantly and everyone sees the latest version automatically.',
    },
    {
        icon: '👨‍💼',
        color: 'indigo',
        title: 'Admin Control Center',
        description:
            'A powerful admin dashboard to manage users, roles, announcements, and school-wide data — all from a single, intuitive interface.',
    },
    {
        icon: '🔔',
        color: 'yellow',
        title: 'Announcements & Notices',
        description:
            'School-wide or class-specific announcements pushed instantly to all relevant users. Keep the entire school community informed and aligned.',
    },
];

const colorMap = {
    blue: { bg: 'bg-blue-50', icon: 'bg-blue-100 text-blue-600', border: 'border-blue-100', hover: 'hover:border-blue-300' },
    green: { bg: 'bg-green-50', icon: 'bg-green-100 text-green-600', border: 'border-green-100', hover: 'hover:border-green-300' },
    purple: { bg: 'bg-purple-50', icon: 'bg-purple-100 text-purple-600', border: 'border-purple-100', hover: 'hover:border-purple-300' },
    orange: { bg: 'bg-orange-50', icon: 'bg-orange-100 text-orange-600', border: 'border-orange-100', hover: 'hover:border-orange-300' },
    teal: { bg: 'bg-teal-50', icon: 'bg-teal-100 text-teal-600', border: 'border-teal-100', hover: 'hover:border-teal-300' },
    red: { bg: 'bg-red-50', icon: 'bg-red-100 text-red-600', border: 'border-red-100', hover: 'hover:border-red-300' },
    indigo: { bg: 'bg-indigo-50', icon: 'bg-indigo-100 text-indigo-600', border: 'border-indigo-100', hover: 'hover:border-indigo-300' },
    yellow: { bg: 'bg-yellow-50', icon: 'bg-yellow-100 text-yellow-600', border: 'border-yellow-100', hover: 'hover:border-yellow-300' },
};

const stats = [
    { value: '500+', label: 'Schools Empowered' },
    { value: '1M+', label: 'Students Connected' },
    { value: '50K+', label: 'Teachers Supported' },
    { value: '99.9%', label: 'Uptime Reliability' },
];

const values = [
    { icon: '🎯', title: 'Transparency', description: 'We believe every stakeholder in education deserves clear, real-time visibility into academic progress and school activities.' },
    { icon: '🤝', title: 'Collaboration', description: 'Loom is built to bring teachers, parents, students, and administrators together in a single, unified digital workspace.' },
    { icon: '🔒', title: 'Security & Privacy', description: 'We enforce role-based access, data encryption, and secure authentication to protect every user\'s information.' },
    { icon: '🚀', title: 'Innovation', description: 'Continuous improvement drives us. We listen to schools and keep evolving the platform to meet real-world educational needs.' },
];

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold tracking-wider flex items-center gap-2 hover:opacity-90 transition">
                        <span>📚</span> LOOM
                    </Link>
                    <nav className="hidden md:flex space-x-8 text-sm font-medium">
                        <Link to="/" className="hover:text-blue-200 transition">Home</Link>
                        <Link to="/about" className="text-blue-200 border-b border-blue-300 pb-0.5">About</Link>
                        <a href="/#features" className="hover:text-blue-200 transition">Features</a>
                    </nav>
                    <div className="flex items-center space-x-4">
                        <Link to="/login" className="text-sm font-medium hover:text-blue-200 transition">Login</Link>
                        <Link to="/register" className="bg-white text-blue-600 px-5 py-2 rounded-full text-sm font-bold shadow-sm hover:shadow-md hover:bg-gray-50 transition">Register</Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 text-white py-28 overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-x-32 -translate-y-32 pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-white opacity-5 rounded-full translate-x-24 translate-y-24 pointer-events-none"></div>
                <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-5 py-2 rounded-full mb-6 backdrop-blur-sm border border-white/20">
                        📚 About Loom
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
                        Weaving the Future of<br />
                        <span className="text-blue-200">School Communication</span>
                    </h1>
                    <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
                        Loom is a next-generation school management and communication platform that connects every stakeholder —
                        administrators, teachers, parents, and students — in one powerful, transparent, and secure digital ecosystem.
                    </p>
                </div>
            </section>

            {/* Stats Banner */}
            <section className="bg-blue-50 border-y border-blue-100 py-12">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col items-center">
                                <span className="text-4xl font-extrabold text-blue-600 mb-1">{s.value}</span>
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Story</span>
                            <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-6 leading-tight">
                                Born from the Need for<br /> Better School Connectivity
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                Loom was founded with a singular vision: to eliminate the communication gaps that exist in schools between
                                teachers, parents, and students. Traditional schools rely on paper notices, informal WhatsApp groups, and
                                manual registers — a system ripe for errors, delays, and missed information.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                We built Loom to be the central nervous system of any school. From the moment a teacher marks attendance
                                to the moment a parent approves a fee payment, every interaction flows through a single, auditable,
                                and reliable platform.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Today, Loom is trusted by hundreds of schools, empowering over a million students with a transparent and
                                modern educational experience.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg flex flex-col gap-3">
                                <div className="text-4xl mb-2">🎯</div>
                                <h3 className="text-xl font-bold">Our Mission</h3>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    To make school communication seamless, transparent, and accessible — empowering every student to thrive.
                                </p>
                            </div>
                            <div className="bg-white border-2 border-blue-100 p-8 rounded-2xl shadow-sm flex flex-col gap-3">
                                <div className="text-4xl mb-2">🌟</div>
                                <h3 className="text-xl font-bold text-gray-900">Our Vision</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    A world where every school operates with the efficiency, transparency, and collaboration of a modern organisation.
                                </p>
                            </div>
                            <div className="bg-white border-2 border-blue-100 p-8 rounded-2xl shadow-sm flex flex-col gap-3">
                                <div className="text-4xl mb-2">💡</div>
                                <h3 className="text-xl font-bold text-gray-900">Our Approach</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Role-specific dashboards that give each user exactly what they need — no clutter, no confusion.
                                </p>
                            </div>
                            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-8 rounded-2xl shadow-lg flex flex-col gap-3">
                                <div className="text-4xl mb-2">🏆</div>
                                <h3 className="text-xl font-bold">Our Promise</h3>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    99.9% uptime, enterprise-grade security, and constant innovation — so schools can focus on teaching.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-gray-50 border-y border-gray-100">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
                        <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">Services Provided by Loom</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                            A comprehensive suite of tools designed for every role in the school ecosystem — from administration to the classroom.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service) => {
                            const c = colorMap[service.color];
                            return (
                                <div
                                    key={service.title}
                                    className={`bg-white p-7 rounded-2xl border-2 ${c.border} ${c.hover} shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group`}
                                >
                                    <div className={`w-14 h-14 ${c.icon} rounded-xl flex items-center justify-center text-2xl mb-5 transition-transform group-hover:scale-110`}>
                                        {service.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">What Drives Us</span>
                        <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">Our Core Values</h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Every decision at Loom is guided by these principles, ensuring we always build for the people we serve.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((v) => (
                            <div key={v.title} className="text-center p-8 rounded-2xl bg-gradient-to-b from-blue-50 to-white border border-blue-100 shadow-sm hover:shadow-md transition">
                                <div className="text-5xl mb-5">{v.icon}</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">{v.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Who It's For */}
            <section className="py-24 bg-blue-600 text-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Who Loom is Built For</h2>
                        <p className="text-blue-200 max-w-2xl mx-auto">
                            Loom is designed to serve every role in the school community with dedicated, purpose-built tools.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: '🏛️', role: 'Administrators', desc: 'Full control over school operations, user management, announcements, and reports.' },
                            { icon: '👨‍🏫', role: 'Teachers', desc: 'Effortless attendance, marks entry, assignment uploads, and parent communication.' },
                            { icon: '👪', role: 'Parents', desc: 'Stay informed about academic progress, attendance, fees, and school notices.' },
                            { icon: '🎓', role: 'Students', desc: 'Access grades, study materials, timetables, and track personal academic journey.' },
                        ].map((item) => (
                            <div key={item.role} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all">
                                <div className="text-5xl mb-5">{item.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{item.role}</h3>
                                <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-gradient-to-br from-gray-900 to-blue-950 text-white text-center">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-4xl font-extrabold mb-6">Ready to Transform Your School?</h2>
                    <p className="text-gray-300 text-lg mb-10 leading-relaxed">
                        Join hundreds of forward-thinking schools already using Loom to create a more connected, transparent, and effective educational environment.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/register"
                            className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-10 py-4 rounded-full shadow-xl transition transform hover:-translate-y-1"
                        >
                            Get Started for Free
                        </Link>
                        <Link
                            to="/login"
                            className="bg-white/10 hover:bg-white/20 text-white font-bold px-10 py-4 rounded-full border border-white/30 transition transform hover:-translate-y-1"
                        >
                            Login to Your Account
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12">
                <div className="container mx-auto px-6 text-center">
                    <Link to="/" className="text-2xl font-bold text-white tracking-wider flex items-center justify-center gap-2 mb-6">
                        <span>📚</span> LOOM
                    </Link>
                    <p className="mb-6">Weave the Future of Education.</p>
                    <div className="flex justify-center gap-8 text-sm mb-6">
                        <Link to="/" className="hover:text-white transition">Home</Link>
                        <Link to="/about" className="hover:text-white transition">About</Link>
                        <Link to="/login" className="hover:text-white transition">Login</Link>
                        <Link to="/register" className="hover:text-white transition">Register</Link>
                    </div>
                    <div className="border-t border-gray-800 pt-6">
                        <p>&copy; {new Date().getFullYear()} Loom Portal. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
