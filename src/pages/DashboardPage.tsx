import { useNavigate } from "react-router-dom";

import { useEffect, useState } from 'react';
import { customFetch } from '../api/customFetch';
import {useAuth} from "@/hooks/useAuth.ts";
import {useProducts} from "@/hooks/useProducts.ts";
import {mapProductToCard} from "@/components/product/mapProductToCard.ts";
import type {AddressType} from "@/types/AddressType.ts";
import AddressCard from "@/components/address/AddressCard.tsx";
import AddressForm from "@/components/address/AddressForm.tsx";
import Modal from "@/components/another/Modal.tsx";

type UserProfile = {
    id: string;
    email: string;
    role: number;
};

export const DashboardPage = () => {
    const {products} = useProducts();
    const [data, setData] = useState<UserProfile | null>(null);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [addresses, setAddresses] = useState<AddressType[]>([]);
    const navigate = useNavigate();
    const {logout}= useAuth();

    useEffect(() => {
        customFetch('auth/profile')
            .then((res) => res.json())
            .then((data) => setData(data))
            .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
        customFetch("address")
            .then((res) => res.json())
            .then((data) => setAddresses(data))
            .catch((err) => console.error(err));
    }, []);

    const selected = JSON.parse(
        localStorage.getItem("selected") || "[]"
    );

    const likedProducts = products
        .filter((product) => selected.includes(product.id))
        .map(mapProductToCard);

    return (
        <>
        <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Account
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage your profile, orders, favorites and addresses
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[240px_1fr]">

                    <aside className="h-fit rounded-2xl bg-white p-4 shadow-sm">
                        <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-5">
                            <img src="/profile-circle.png" alt="Logo" className="h-12 w-12 invert items-center justify-center"/>


                            <div className="min-w-0">
                                <p className="font-semibold text-gray-900">
                                    My Account
                                </p>

                                <p className="truncate text-sm text-gray-500">
                                    {data?.email}
                                </p>
                            </div>
                        </div>

                        <nav className="space-y-1">
                            <button className="flex w-full items-center gap-3 rounded-xl bg-black px-2 py-2 text-left text-sm font-medium text-white">
                                <img src="/profile-circle.png" alt="Logo" className="w-7 h-7"/>
                                My Profile
                            </button>

                            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-gray-600 transition hover:bg-gray-100">
                                <span>📦</span>
                                My Orders
                            </button>

                            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-gray-600 transition hover:bg-gray-100">
                                <span>❤️</span>
                                Favorites
                            </button>

                            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-gray-600 transition hover:bg-gray-100">
                                <span>📍</span>
                                Addresses
                            </button>

                            <button onClick={() => {
                                logout();
                                navigate("/");
                            }} className="cursor-pointer mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-red-500 transition hover:bg-red-50">
                                <span>↪</span>
                                Logout
                            </button>
                        </nav>
                    </aside>

                    <main className="space-y-6">

                        <section className="rounded-2xl bg-white p-6 shadow-sm">
                            <div className="mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">
                                    My Profile
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Your personal information
                                </p>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <p className="mb-2 text-sm text-gray-500">
                                        Email
                                    </p>

                                    <div className="rounded-xl bg-gray-50 px-4 py-3 text-gray-900">
                                        {data?.email ?? 'Loading...'}
                                    </div>
                                </div>

                                <div>
                                    <p className="mb-2 text-sm text-gray-500">
                                        Account ID
                                    </p>

                                    <div className="truncate rounded-xl bg-gray-50 px-4 py-3 text-gray-900">
                                        {data?.id ?? 'Loading...'}
                                    </div>
                                </div>
                            </div>

                            <button className="mt-6 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-gray-800">
                                Edit profile
                            </button>
                        </section>

                        <section className="rounded-2xl bg-white p-6 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">
                                        My Orders
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Your recent orders
                                    </p>
                                </div>

                                <button className="text-sm font-medium text-gray-700 hover:underline">
                                    View all
                                </button>
                            </div>

                            <div className="rounded-xl border border-gray-100 p-4">
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            Order #1024
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            24 September 2026
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="font-semibold text-gray-900">
                                            $240
                                        </span>

                                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                                            Delivered
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="rounded-2xl bg-white p-6 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">
                                        ❤️ Favorites
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Products you liked
                                    </p>
                                </div>

                                <button className="text-sm font-medium text-gray-700 hover:underline">
                                    View all
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">

                                {likedProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="group cursor-pointer overflow-hidden rounded-xl border border-gray-100"
                                    >
                                        <div className="flex h-32 items-center justify-center bg-gray-100 transition group-hover:scale-[1.02]">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="h-full w-full object-contain"
                                            />
                                        </div>

                                        <div className="p-3">
                                            <p className="truncate text-sm font-medium text-gray-900">
                                                {product.title}
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {product.price} ₴
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-2xl bg-white p-6 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">
                                        📍 My Addresses
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Your saved delivery addresses
                                    </p>
                                </div>

                                <button onClick={() => setShowAddressForm(true)} className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800">
                                    + Add
                                </button>
                            </div>

                            {addresses.length === 0 ? (
                                <p className="py-6 text-center text-sm text-gray-500">
                                    You don't have any saved addresses yet. </p>
                            ) : (
                                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                    {addresses.map((address) => (
                                        <AddressCard key={address.id} address={address} />
                                    ))}
                                </div>
                            )}

                        </section>

                    </main>
                </div>
            </div>
        </div>
            <Modal
                open={showAddressForm}
                closeModal={() => setShowAddressForm(false)}
            >
                <div className="p-6">
                    <h2 className="mb-6 text-xl font-semibold text-gray-900">
                        Add new address
                    </h2>

                    <AddressForm
                        onAddressCreated={(newAddress) => {
                        setAddresses(prev => [...prev, newAddress]);
                        setShowAddressForm(false);
                    }}
                    />
                </div>
            </Modal>

        </>
    );
};
