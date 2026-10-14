import type { AddressType } from "@/types/AddressType.ts";

type Props = {
    address: AddressType;
};

const AddressCard = ({ address }: Props) => {
    return (
        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-5 w-5 text-gray-700"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 10.5 12 3l9 7.5M5.25 9.75v9A1.25 1.25 0 0 0 6.5 20h11a1.25 1.25 0 0 0 1.25-1.25v-9M9 20v-5.5h6V20"
                            />
                        </svg>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Home
                        </h3>

                        <p className="text-xs text-gray-400">
                            Delivery address
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                    ⋮
                </button>
            </div>

            <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="text-sm font-medium leading-6 text-gray-800">
                    {address.street} {address.houseNumber}
                    {address.apartmentNumber !== null &&
                        `, apartment ${address.apartmentNumber}`}
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                    {address.city}, {address.country}
                </p>

                <p className="text-sm text-gray-500">
                    {address.postalCode}
                </p>
            </div>

            <div className="mt-5 flex gap-2">
                <button
                    type="button"
                    className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    Edit
                </button>

                <button
                    type="button"
                    className="flex-1 rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default AddressCard;
