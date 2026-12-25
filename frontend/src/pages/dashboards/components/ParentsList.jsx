import { useState, useEffect } from 'react';
import { Search, Mail, Phone, Heart, Users, RefreshCw } from 'lucide-react';
import api from '../../../api';

const RELATIONSHIP_COLORS = {
    'Father': 'bg-blue-100 text-blue-800 border-blue-200',
    'Mother': 'bg-pink-100 text-pink-800 border-pink-200',
    'Guardian': 'bg-orange-100 text-orange-800 border-orange-200',
    'Other': 'bg-gray-100 text-gray-700 border-gray-200',
};

export default function ParentsList() {
    const [parents, setParents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [syncing, setSyncing] = useState(false);
    const [syncStatus, setSyncStatus] = useState('');

    const fetchParents = () => {
        setLoading(true);
        api.get('/api/admin/parents')
            .then(r => setParents(r.data))
            .catch(e => console.error(e))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchParents(); }, []);

    const handleSync = async () => {
        setSyncing(true);
        setSyncStatus('');
        try {
            const res = await api.post('/api/admin/parents/sync-links');
            setSyncStatus(res.data.message);
            fetchParents();
        } catch (e) {
            setSyncStatus('Sync failed: ' + (e.response?.data?.message || e.message));
        } finally { setSyncing(false); }
    };

    const filtered = parents.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.email.toLowerCase().includes(search.toLowerCase()) ||
        (p.childEmails || []).join(' ').toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="p-8 text-center text-gray-500">Loading parent directory...</div>;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-rose-500" /> Parent Directory
                    </h2>
                    <p className="text-sm text-gray-500 mt-0.5">
                        {parents.length} parent accounts · {parents.filter(p => p.children?.length > 0).length} with linked children
                    </p>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                    <div className="relative">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search parents..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 w-48"
                        />
                    </div>
                    <button
                        onClick={handleSync}
                        disabled={syncing}
                        className="flex items-center gap-2 text-sm font-bold px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
                    >
                        <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                        {syncing ? 'Syncing...' : 'Sync Child Links'}
                    </button>
                </div>
            </div>

            {/* Sync Status Banner */}
            {syncStatus && (
                <div className="px-5 py-3 bg-indigo-50 border-b border-indigo-100 text-sm text-indigo-700 font-medium">
                    ✓ {syncStatus}
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs text-gray-700 uppercase border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4">Parent</th>
                            <th className="px-6 py-4">Relationship</th>
                            <th className="px-6 py-4">Contact</th>
                            <th className="px-6 py-4">Linked Children</th>
                            <th className="px-6 py-4">Occupation</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length > 0 ? filtered.map(parent => (
                            <tr key={parent.id} className="border-b border-gray-50 hover:bg-rose-50/30 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold shrink-0">
                                            {parent.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{parent.name}</p>
                                            <p className="text-xs text-gray-400">Since {new Date(parent.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${RELATIONSHIP_COLORS[parent.relationship] || 'bg-gray-100 text-gray-700'}`}>
                                        {parent.relationship}
                                    </span>
                                </td>
                                <td className="px-6 py-4 space-y-1 text-xs">
                                    <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-400" />{parent.email}</p>
                                    <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-400" />{parent.phone}</p>
                                </td>
                                <td className="px-6 py-4">
                                    {parent.children?.length > 0 ? (
                                        <div className="flex flex-wrap gap-1">
                                            {parent.children.map(child => (
                                                <span key={child._id} className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs px-2.5 py-1 rounded-full border border-green-200 font-semibold">
                                                    <Users className="w-3 h-3" /> {child.name}
                                                </span>
                                            ))}
                                        </div>
                                    ) : parent.childEmails?.filter(Boolean).length > 0 ? (
                                        <div className="flex flex-wrap gap-1">
                                            {parent.childEmails.filter(Boolean).map((email, i) => (
                                                <span key={i} className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs px-2.5 py-1 rounded-full border border-yellow-200 font-medium">
                                                    ⚠ {email} <span className="text-yellow-500 ml-1">(not synced)</span>
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-xs text-gray-400 italic">No children linked</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-gray-600 font-medium text-xs">{parent.occupation || '—'}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                                    <Heart className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                                    <p>No parents found. Add parent accounts via Quick Actions.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
