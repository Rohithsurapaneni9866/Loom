import { useState } from 'react';
import { X, UploadCloud, UserPlus, FileSpreadsheet, Heart } from 'lucide-react';
import api from '../../../api';

export default function AddParentModal({ onClose }) {
    const [tab, setTab] = useState('single');
    const [loading, setLoading] = useState(false);
    const [statusText, setStatusText] = useState('');
    const [isError, setIsError] = useState(false);

    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', relationship: 'Guardian', occupation: '', childEmail: '', password: ''
    });
    const [file, setFile] = useState(null);

    const handleSingleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setStatusText(''); setIsError(false);
        try {
            const res = await api.post('/api/admin/parents/single', formData);
            setStatusText(res.data.message);
            setFormData({ name: '', email: '', phone: '', relationship: 'Guardian', occupation: '', childEmail: '', password: '' });
        } catch (error) {
            setIsError(true);
            setStatusText(error.response?.data?.message || 'Failed to add parent');
        } finally { setLoading(false); }
    };

    const handleBulkSubmit = async (e) => {
        e.preventDefault();
        if (!file) { setIsError(true); setStatusText('Please select an Excel or CSV file first.'); return; }
        setLoading(true); setStatusText('Uploading and parsing details...'); setIsError(false);
        const form = new FormData();
        form.append('file', file);
        try {
            const res = await api.post('/api/admin/parents/bulk', form, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const rowErrors = res.data.errors || [];
            if (rowErrors.length > 0) {
                setStatusText(`${res.data.message}\n\nRow issues:\n${rowErrors.join('\n')}`);
                setIsError(rowErrors.length === res.data.added?.length ? false : rowErrors.length > 0);
            } else {
                setStatusText(res.data.message);
            }
        } catch (error) {
            setIsError(true);
            const detail = error.response?.data?.error || error.response?.data?.message || error.message;
            setStatusText(`Upload failed: ${detail}`);
            console.error('Bulk parent upload error:', error.response?.data || error);
        } finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-fade-in">
                {/* Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-rose-500" />
                        Create Parent Account
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition"><X className="w-6 h-6" /></button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 bg-white">
                    <button onClick={() => setTab('single')}
                        className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition ${tab === 'single' ? 'bg-rose-50 text-rose-600 border-b-2 border-rose-500' : 'text-gray-500 hover:bg-gray-50'}`}>
                        <UserPlus className="w-4 h-4" /> Single Registration
                    </button>
                    <button onClick={() => setTab('bulk')}
                        className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 transition ${tab === 'bulk' ? 'bg-green-50 text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                        <FileSpreadsheet className="w-4 h-4" /> Bulk Excel/CSV Upload
                    </button>
                </div>

                <div className="p-6">
                    {statusText && (
                        <div className={`mb-5 p-4 rounded-lg text-sm font-medium ${isError ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                            {statusText}
                        </div>
                    )}

                    {tab === 'single' && (
                        <form onSubmit={handleSingleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none" placeholder="Parent Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-gray-400 text-xs">(Unique)</span></label>
                                    <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none" placeholder="parent@gmail.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input required type="text" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none" placeholder="+910000000000" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                    <input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none" placeholder="Default: parent123" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                                    <select value={formData.relationship} onChange={e => setFormData({ ...formData, relationship: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none bg-white">
                                        <option value="Father">Father</option>
                                        <option value="Mother">Mother</option>
                                        <option value="Guardian">Guardian</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                                    <input type="text" value={formData.occupation} onChange={e => setFormData({ ...formData, occupation: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none" placeholder="e.g. Engineer" />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Child's Email <span className="text-gray-400 text-xs">(to link accounts)</span></label>
                                    <input type="email" value={formData.childEmail} onChange={e => setFormData({ ...formData, childEmail: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:outline-none" placeholder="student@loom.com (existing student email)" />
                                </div>
                            </div>
                            <div className="mt-2 flex justify-end">
                                <button disabled={loading} type="submit" className="bg-rose-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-rose-600 hover:shadow-lg transition disabled:opacity-50">
                                    {loading ? 'Creating...' : 'Create Parent Account'}
                                </button>
                            </div>
                        </form>
                    )}

                    {tab === 'bulk' && (
                        <form onSubmit={handleBulkSubmit}>
                            <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:bg-gray-50 transition cursor-pointer relative">
                                <input type="file" accept=".xlsx,.xls,.csv" onChange={e => setFile(e.target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" required />
                                <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                                <h4 className="text-gray-800 font-bold mb-1">Drag and drop file here, or click to upload</h4>
                                <p className="text-sm text-gray-500 mb-4">Supported files: .XLSX, .CSV</p>
                                {file && (
                                    <div className="bg-green-50 text-green-700 text-sm font-bold py-2 px-4 rounded-full inline-flex items-center gap-2">
                                        <FileSpreadsheet className="w-4 h-4" /> Ready: {file.name}
                                    </div>
                                )}
                            </div>
                            <div className="bg-rose-50 text-rose-800 p-4 rounded-lg text-sm mt-5">
                                <strong>Required columns:</strong> <code className="bg-white px-1 rounded font-bold text-rose-600">name</code>, <code className="bg-white px-1 rounded font-bold text-rose-600">email</code>, <code className="bg-white px-1 rounded font-bold text-rose-600">phone</code>.&nbsp;
                                Optional: <code className="bg-white px-1 rounded font-bold text-rose-600">relationship</code>, <code className="bg-white px-1 rounded font-bold text-rose-600">occupation</code>, <code className="bg-white px-1 rounded font-bold text-rose-600">childEmail</code>, <code className="bg-white px-1 rounded font-bold text-rose-600">password</code>.
                            </div>
                            <div className="mt-5 flex justify-end">
                                <button disabled={loading} type="submit" className="bg-green-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-green-700 hover:shadow-lg transition disabled:opacity-50 flex items-center gap-2">
                                    <UploadCloud className="w-5 h-5" />
                                    {loading ? 'Uploading...' : 'Upload & Process File'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
