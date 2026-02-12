import { useState, useEffect } from 'react';
import api from '../api/axios';

interface Application {
    _id: string;
    pet: {
        name: string;
    };
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

const Dashboard = () => {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    // const { user } = useAuth(); // Removed unused user

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const { data } = await api.get('/applications');
                setApplications(data.data);
            } catch (error) {
                console.error(error);
            }
            setLoading(false);
        };
        fetchApplications();
    }, []);

    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">My Dashboard</h1>
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4 border-b pb-2">My Adoption Applications</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : applications.length === 0 ? (
                    <p className="text-gray-500">You haven't submitted any applications yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full leading-normal">
                            <thead>
                                <tr>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Pet Name
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Date Applied
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app._id}>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">{app.pet.name}</p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">
                                                {new Date(app.createdAt).toLocaleDateString()}
                                            </p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <span
                                                className={`relative inline-block px-3 py-1 font-semibold leading-tight text-white rounded-full ${app.status === 'approved'
                                                    ? 'bg-green-500'
                                                    : app.status === 'rejected'
                                                        ? 'bg-red-500'
                                                        : 'bg-yellow-500'
                                                    }`}
                                            >
                                                <span className="relative">
                                                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                </span>
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
