import { useState, useEffect, useCallback } from 'react';
import {
    Banknote, Users, CheckCircle, AlertCircle, Clock, TrendingUp,
    RefreshCw, IndianRupee, ChevronDown, Search, Briefcase
} from 'lucide-react';
import api from '../../../api';

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const MONTHS = [
    'January 2026', 'February 2026', 'March 2026', 'April 2026',
    'May 2026', 'June 2026', 'July 2026', 'August 2026',
    'September 2026', 'October 2026', 'November 2026', 'December 2026'
];

const CURRENT_MONTH = MONTHS[new Date().getMonth()];

export default function FeesFinance() {
    const [activeTab, setActiveTab] = useState('fees');
    const [feeRecords, setFeeRecords] = useState([]);
    const [salaryRecords, setSalaryRecords] = useState([]);
    const [loadingFees, setLoadingFees] = useState(true);
    const [loadingSalary, setLoadingSalary] = useState(true);
    const [feeFilter, setFeeFilter] = useState('all');
    const [feeSearch, setFeeSearch] = useState('');
    const [salaryMonth, setSalaryMonth] = useState(CURRENT_MONTH);
    const [generating, setGenerating] = useState(false);
    const [status, setStatus] = useState('');
    const [isError, setIsError] = useState(false);

    // Generate Fee Modal State
    const [showFeeModal, setShowFeeModal] = useState(false);
    const [feeForm, setFeeForm] = useState({ month: CURRENT_MONTH, amount: '4500', feeType: 'Tuition', dueDate: '' });

    const fetchFees = useCallback(async () => {
        setLoadingFees(true);
        try {
            const res = await api.get('/api/admin/fees');
            setFeeRecords(res.data);
        } catch (e) { console.error(e); }
        finally { setLoadingFees(false); }
    }, []);

    const fetchSalary = useCallback(async () => {
        setLoadingSalary(true);
        try {
            const url = `/api/admin/salary${salaryMonth ? `?month=${encodeURIComponent(salaryMonth)}` : ''}`;
            const res = await api.get(url);
            setSalaryRecords(res.data);
        } catch (e) { console.error(e); }
        finally { setLoadingSalary(false); }
    }, [salaryMonth]);

    useEffect(() => { fetchFees(); }, [fetchFees]);
    useEffect(() => { fetchSalary(); }, [fetchSalary]);

    const handleGenerateFees = async (e) => {
        e.preventDefault();
        setGenerating(true); setStatus(''); setIsError(false);
        try {
            const res = await api.post('/api/admin/fees/generate', feeForm);
            setStatus(res.data.message);
            setShowFeeModal(false);
            fetchFees();
        } catch (err) {
            setIsError(true);
            setStatus(err.response?.data?.message || 'Failed to generate fee records');
        } finally { setGenerating(false); }
    };

    const handleGenerateSalary = async () => {
        setGenerating(true); setStatus(''); setIsError(false);
        try {
            const res = await api.post('/api/admin/salary/generate', { month: salaryMonth });
            setStatus(res.data.message);
            fetchSalary();
        } catch (err) {
            setIsError(true);
            setStatus(err.response?.data?.message || 'Failed to generate salary records');
        } finally { setGenerating(false); }
    };

    const handleMarkFeePaid = async (recordId) => {
        try {
            await api.post('/api/admin/fees/mark-paid', { recordId, paymentMethod: 'Cash' });
            fetchFees();
        } catch (e) { alert('Failed to update fee record.'); }
    };

    const handleMarkSalaryPaid = async (recordId) => {
        try {
            await api.post('/api/admin/salary/mark-paid', { recordId });
            fetchSalary();
        } catch (e) { alert('Failed to update salary record.'); }
    };

    // Computed stats
    const paidFees = feeRecords.filter(r => r.status === 'paid');
    const dueFees = feeRecords.filter(r => r.status !== 'paid');
    const totalCollected = paidFees.reduce((s, r) => s + r.amount, 0);
    const totalDue = dueFees.reduce((s, r) => s + r.amount, 0);
    const paidSalary = salaryRecords.filter(r => r.status === 'paid');
    const pendingSalary = salaryRecords.filter(r => r.status === 'pending');
    const totalSalaryPaid = paidSalary.reduce((s, r) => s + r.netSalary, 0);
    const totalSalaryPending = pendingSalary.reduce((s, r) => s + r.netSalary, 0);

    const displayedFees = feeRecords.filter(r => {
        const matchesFilter = feeFilter === 'all' || r.status === feeFilter;
        const matchesSearch = !feeSearch || r.studentName.toLowerCase().includes(feeSearch.toLowerCase()) || r.className.includes(feeSearch);
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-6">
            {/* Status Banner */}
            {status && (
                <div className={`p-4 rounded-xl text-sm font-medium border ${isError ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                    {status}
                </div>
            )}

            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs text-gray-500 font-semibold uppercase">Fees Collected</p>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">{fmt(totalCollected)}</p>
                    <p className="text-xs text-gray-400 mt-1">{paidFees.length} students paid</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs text-gray-500 font-semibold uppercase">Fees Due</p>
                        <AlertCircle className="w-5 h-5 text-red-500" />
                    </div>
                    <p className="text-2xl font-bold text-red-500">{fmt(totalDue)}</p>
                    <p className="text-xs text-gray-400 mt-1">{dueFees.length} students pending</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs text-gray-500 font-semibold uppercase">Salary Paid</p>
                        <Banknote className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{fmt(totalSalaryPaid)}</p>
                    <p className="text-xs text-gray-400 mt-1">{paidSalary.length} employees disbursed</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs text-gray-500 font-semibold uppercase">Salary Pending</p>
                        <Clock className="w-5 h-5 text-orange-500" />
                    </div>
                    <p className="text-2xl font-bold text-orange-500">{fmt(totalSalaryPending)}</p>
                    <p className="text-xs text-gray-400 mt-1">{pendingSalary.length} employees awaiting</p>
                </div>
            </div>

            {/* Main Tab Panel */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Tab Header */}
                <div className="flex border-b border-gray-100">
                    <button onClick={() => setActiveTab('fees')}
                        className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition ${activeTab === 'fees' ? 'bg-green-50 text-green-700 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                        <Users className="w-4 h-4" /> Student Fee Records
                    </button>
                    <button onClick={() => setActiveTab('salary')}
                        className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition ${activeTab === 'salary' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                        <Briefcase className="w-4 h-4" /> Employee Salary Structure
                    </button>
                </div>

                {/* ===== FEES TAB ===== */}
                {activeTab === 'fees' && (
                    <div>
                        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex gap-2 flex-wrap">
                                {['all', 'paid', 'due', 'overdue'].map(f => (
                                    <button key={f} onClick={() => setFeeFilter(f)}
                                        className={`text-xs font-bold px-3 py-1.5 rounded-full border transition capitalize ${feeFilter === f ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
                                        {f === 'all' ? `All (${feeRecords.length})` : f === 'paid' ? `Paid (${paidFees.length})` : f === 'due' ? `Due (${dueFees.length})` : 'Overdue'}
                                    </button>
                                ))}
                                <div className="relative">
                                    <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                                    <input type="text" placeholder="Search student..." value={feeSearch} onChange={e => setFeeSearch(e.target.value)}
                                        className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400 w-36" />
                                </div>
                            </div>
                            <button onClick={() => setShowFeeModal(true)}
                                className="bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 whitespace-nowrap">
                                <RefreshCw className="w-3.5 h-3.5" /> Generate Fee Records
                            </button>
                        </div>

                        {loadingFees ? (
                            <div className="p-12 text-center text-gray-400">Loading fee records...</div>
                        ) : displayedFees.length === 0 ? (
                            <div className="p-12 text-center text-gray-400 flex flex-col items-center">
                                <IndianRupee className="w-14 h-14 text-gray-200 mb-3" />
                                <p className="font-medium">No fee records found.</p>
                                <p className="text-sm mt-1">Click "Generate Fee Records" to create monthly records for all students.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-xs text-gray-600 uppercase border-b border-gray-100">
                                        <tr>
                                            <th className="px-5 py-3">Student</th>
                                            <th className="px-5 py-3">Class</th>
                                            <th className="px-5 py-3">Fee Type</th>
                                            <th className="px-5 py-3">Month</th>
                                            <th className="px-5 py-3">Amount</th>
                                            <th className="px-5 py-3">Due Date</th>
                                            <th className="px-5 py-3">Status</th>
                                            <th className="px-5 py-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {displayedFees.map(r => (
                                            <tr key={r._id} className="hover:bg-gray-50/60 transition">
                                                <td className="px-5 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                                                            {r.studentName.charAt(0).toUpperCase()}
                                                        </div>
                                                        <span className="font-medium text-gray-800">{r.studentName}</span>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-3 text-gray-600">{r.className ? `${r.className}${r.section ? `-${r.section}` : ''}` : '—'}</td>
                                                <td className="px-5 py-3">
                                                    <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">{r.feeType}</span>
                                                </td>
                                                <td className="px-5 py-3 text-gray-600 text-xs">{r.month}</td>
                                                <td className="px-5 py-3 font-bold text-gray-800">{fmt(r.amount)}</td>
                                                <td className="px-5 py-3 text-xs text-gray-500">{new Date(r.dueDate).toLocaleDateString('en-IN')}</td>
                                                <td className="px-5 py-3">
                                                    {r.status === 'paid' ? (
                                                        <span className="flex items-center gap-1 text-green-600 text-xs font-bold">
                                                            <CheckCircle className="w-3.5 h-3.5" /> Paid
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center gap-1 text-red-500 text-xs font-bold">
                                                            <AlertCircle className="w-3.5 h-3.5" /> Due
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-3">
                                                    {r.status !== 'paid' && (
                                                        <button onClick={() => handleMarkFeePaid(r._id)}
                                                            className="text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-lg font-bold hover:bg-green-100 transition">
                                                            Mark Paid
                                                        </button>
                                                    )}
                                                    {r.status === 'paid' && (
                                                        <span className="text-xs text-gray-400 italic">{r.paymentMethod}</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* ===== SALARY TAB ===== */}
                {activeTab === 'salary' && (
                    <div>
                        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <select value={salaryMonth} onChange={e => setSalaryMonth(e.target.value)}
                                    className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                                <button onClick={fetchSalary}
                                    className="text-xs text-blue-600 border border-blue-200 px-3 py-2 rounded-lg hover:bg-blue-50 transition flex items-center gap-1.5 font-bold">
                                    <RefreshCw className="w-3.5 h-3.5" /> Refresh
                                </button>
                            </div>
                            <button onClick={handleGenerateSalary} disabled={generating}
                                className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 disabled:opacity-50 whitespace-nowrap">
                                <TrendingUp className="w-3.5 h-3.5" /> {generating ? 'Processing...' : `Generate Salary for ${salaryMonth}`}
                            </button>
                        </div>

                        {loadingSalary ? (
                            <div className="p-12 text-center text-gray-400">Loading salary records...</div>
                        ) : salaryRecords.length === 0 ? (
                            <div className="p-12 text-center text-gray-400 flex flex-col items-center">
                                <Briefcase className="w-14 h-14 text-gray-200 mb-3" />
                                <p className="font-medium">No salary records for {salaryMonth}.</p>
                                <p className="text-sm mt-1">Click "Generate Salary" to auto-create payroll for all teachers.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-xs text-gray-600 uppercase border-b border-gray-100">
                                        <tr>
                                            <th className="px-4 py-3">Employee</th>
                                            <th className="px-4 py-3">Emp.ID</th>
                                            <th className="px-4 py-3 text-right">Basic</th>
                                            <th className="px-4 py-3 text-right">HRA</th>
                                            <th className="px-4 py-3 text-right">DA</th>
                                            <th className="px-4 py-3 text-right">TA</th>
                                            <th className="px-4 py-3 text-right">Gross</th>
                                            <th className="px-4 py-3 text-right">PF</th>
                                            <th className="px-4 py-3 text-right">TDS</th>
                                            <th className="px-4 py-3 text-right font-bold">Net Pay</th>
                                            <th className="px-4 py-3 text-center">Status</th>
                                            <th className="px-4 py-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {salaryRecords.map(r => (
                                            <tr key={r._id} className="hover:bg-blue-50/30 transition">
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm shrink-0">
                                                            {r.employeeName.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-800 text-xs">{r.employeeName}</p>
                                                            <p className="text-xs text-gray-400">{r.subjectSpecialization}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-xs font-mono text-gray-500">{r.employeeId || '—'}</td>
                                                <td className="px-4 py-3 text-right text-xs text-gray-700">{fmt(r.basicSalary)}</td>
                                                <td className="px-4 py-3 text-right text-xs text-gray-600">{fmt(r.hra)}</td>
                                                <td className="px-4 py-3 text-right text-xs text-gray-600">{fmt(r.da)}</td>
                                                <td className="px-4 py-3 text-right text-xs text-gray-600">{fmt(r.ta)}</td>
                                                <td className="px-4 py-3 text-right text-xs font-semibold text-gray-800">{fmt(r.grossSalary)}</td>
                                                <td className="px-4 py-3 text-right text-xs text-red-500">-{fmt(r.pf)}</td>
                                                <td className="px-4 py-3 text-right text-xs text-red-400">-{fmt(r.tds)}</td>
                                                <td className="px-4 py-3 text-right font-bold text-blue-700">{fmt(r.netSalary)}</td>
                                                <td className="px-4 py-3 text-center">
                                                    {r.status === 'paid' ? (
                                                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Paid</span>
                                                    ) : (
                                                        <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded-full">Pending</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {r.status === 'pending' && (
                                                        <button onClick={() => handleMarkSalaryPaid(r._id)}
                                                            className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-lg font-bold hover:bg-blue-100 transition whitespace-nowrap">
                                                            Disburse
                                                        </button>
                                                    )}
                                                    {r.status === 'paid' && (
                                                        <span className="text-xs text-gray-400 italic">{new Date(r.paidDate).toLocaleDateString('en-IN')}</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    {/* Summary Footer */}
                                    <tfoot className="bg-gray-50 border-t-2 border-gray-200">
                                        <tr>
                                            <td colSpan={9} className="px-4 py-3 text-right text-sm font-bold text-gray-700">Total Net Payroll:</td>
                                            <td className="px-4 py-3 text-right font-bold text-blue-700 text-sm">{fmt(salaryRecords.reduce((s, r) => s + r.netSalary, 0))}</td>
                                            <td colSpan={2}></td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Generate Fee Modal */}
            {showFeeModal && (
                <div className="fixed inset-0 bg-gray-900/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                            <IndianRupee className="w-5 h-5 text-green-500" /> Generate Monthly Fee Records
                        </h3>
                        <form onSubmit={handleGenerateFees} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                                <select value={feeForm.month} onChange={e => setFeeForm({ ...feeForm, month: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none bg-white">
                                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Fee Type</label>
                                <select value={feeForm.feeType} onChange={e => setFeeForm({ ...feeForm, feeType: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none bg-white">
                                    {['Tuition', 'Transport', 'Exam', 'Library', 'Sports', 'Miscellaneous'].map(t => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
                                <input required type="number" value={feeForm.amount} onChange={e => setFeeForm({ ...feeForm, amount: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="4500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                                <input required type="date" value={feeForm.dueDate} onChange={e => setFeeForm({ ...feeForm, dueDate: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" />
                            </div>
                            <div className="flex gap-3 justify-end pt-2">
                                <button type="button" onClick={() => setShowFeeModal(false)}
                                    className="px-4 py-2 text-sm font-bold text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">Cancel</button>
                                <button type="submit" disabled={generating}
                                    className="px-5 py-2 text-sm font-bold bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">
                                    {generating ? 'Generating...' : 'Generate for All Students'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
