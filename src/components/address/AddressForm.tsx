
import { useForm } from "react-hook-form";
import { customFetch } from "@/api/customFetch";
import type {AddressType} from "@/types/AddressType.ts";

type AddressFormData = {
    apartmentNumber: number;
    houseNumber: string;
    street: string;
    city: string;
    country: string;
    postalCode: string;
};

type AddressFormProps = {
    onAddressCreated: (address: AddressType) => void;
};


const AddressForm = ({ onAddressCreated }: AddressFormProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<AddressFormData>();

    const onSubmit = async (data: AddressFormData) => {
        try {
            const response = await customFetch("address", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to add address");
            }
            const newAddress = await response.json();

            onAddressCreated(newAddress);
            reset();

            alert("Address added successfully");
        } catch (error) {
            console.error(error);
            alert("Failed to add address");
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-2xl bg-white p-6 shadow-sm"
        >
            <div>
                <h2 className="text-xl font-semibold text-gray-900">
                    Add address
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Add your delivery address
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {/* Country */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Country
                    </label>

                    <input
                        {...register("country", {
                            required: "Country is required",
                        })}
                        type="text"
                        placeholder="Ukraine"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black"
                    />

                    {errors.country && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.country.message}
                        </p>
                    )}
                </div>

                {/* City */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        City
                    </label>

                    <input
                        {...register("city", {
                            required: "City is required",
                        })}
                        type="text"
                        placeholder="Uzhhorod"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black"
                    />

                    {errors.city && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.city.message}
                        </p>
                    )}
                </div>

                {/* Street */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Street
                    </label>

                    <input
                        {...register("street", {
                            required: "Street is required",
                        })}
                        type="text"
                        placeholder="Shevchenka"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black"
                    />

                    {errors.street && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.street.message}
                        </p>
                    )}
                </div>

                {/* House number */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        House number
                    </label>

                    <input
                        {...register("houseNumber", {
                            required: "House number is required",
                        })}
                        type="text"
                        placeholder="12A"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black"
                    />

                    {errors.houseNumber && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.houseNumber.message}
                        </p>
                    )}
                </div>

                {/* Apartment */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Apartment number
                    </label>

                    <input
                        {...register("apartmentNumber", {
                            required: "Apartment number is required",
                            valueAsNumber: true,
                            min: {
                                value: 1,
                                message: "Apartment number must be greater than 0",
                            },
                        })}
                        type="number"
                        placeholder="25"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black"
                    />

                    {errors.apartmentNumber && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.apartmentNumber.message}
                        </p>
                    )}
                </div>

                {/* Postal code */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Postal code
                    </label>

                    <input
                        {...register("postalCode", {
                            required: "Postal code is required",
                        })}
                        type="text"
                        placeholder="88000"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-black"
                    />

                    {errors.postalCode && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.postalCode.message}
                        </p>
                    )}
                </div>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isSubmitting ? "Saving..." : "Save address"}
            </button>
        </form>
    );
};

export default AddressForm;
