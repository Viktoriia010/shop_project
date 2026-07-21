const Contacts = () => {
    return (
        <div className="flex justify-center p-10 bg-gray-100 min-h-[80vh]">
            <div className="w-full max-w-2xl rounded-xl bg-white shadow-lg border border-gray-200 overflow-hidden">

                <div className="bg-[#3f3f3f] px-8 py-6">
                    <h1 className="text-3xl font-bold text-white">
                        Contacts
                    </h1>
                    <p className="mt-2 text-gray-300">
                        We'd love to hear from you.
                    </p>
                </div>

                <div className="space-y-6 p-8">

                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/50 text-2xl">
                            📍
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Address
                            </h2>
                            <p className="text-gray-500">
                                123 Main Street, Kyiv, Ukraine
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/50 text-2xl">
                            📞
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Phone
                            </h2>
                            <p className="text-gray-500">
                                +380 (67) 123-45-67
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/50 text-2xl">
                            📧
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Email
                            </h2>
                            <p className="text-gray-500">
                                info@example.com
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/50 text-2xl">
                            🕒
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Working Hours
                            </h2>
                            <p className="text-gray-500">
                                Mon – Fri: 09:00 – 18:00
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contacts;