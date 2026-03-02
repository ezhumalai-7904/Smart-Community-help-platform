import { useParams } from "react-router";
import { useEffect, useState } from "react";

export default function RequestDetails() {
    const { id } = useParams();
    const [request, setRequest] = useState<any>(null);

    useEffect(() => {
        fetch(`https://smart-community-backend-b5ez.onrender.com/api/requests/${id}`)
            .then(res => res.json())
            .then(data => setRequest(data));
    }, [id]);

    if (!request) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto mt-12">

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                {/* Image */}
                <img
                    src={`https://smart-community-backend-b5ez.onrender.com${request.imageUrl}`}
                    className="w-full h-72 object-cover"
                />

                <div className="p-4">

                    {/* Title */}
                    <h1 className="text-3xl font-bold mb-2">{request.title}</h1>

                    {/* Description */}
                    <p className="text-gray-500 mb-8">{request.description}</p>

                    {/* Info Boxes */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <p className="text-sm text-gray-500">Location</p>
                            <p className="font-semibold text-lg">{request.location}</p>
                        </div>

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <p className="text-sm text-gray-500">Priority</p>
                            <p className="font-semibold text-lg">{request.priority}</p>
                        </div>

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <p className="text-sm text-gray-500">Status</p>
                            <p className="font-semibold text-lg">{request.status}</p>
                        </div>

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <p className="text-sm text-gray-500">Type</p>
                            <p className="font-semibold text-lg">{request.type}</p>
                        </div>

                        <div className="bg-gray-100 p-4 rounded-xl">
                            <p className="text-sm text-gray-500">Created</p>
                            <p className="font-semibold text-lg">
                                {new Date(request.createdAt).toLocaleDateString()}
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}