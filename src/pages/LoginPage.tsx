import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { customFetch } from '../api/customFetch';
import {useAuth} from "@/hooks/useAuth.ts";

type LoginPageProps = {
    onRegister: () => void;
};

export const LoginPage = ({ onRegister }: LoginPageProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await customFetch('Auth/authentication', {
                method: 'POST',
                body: JSON.stringify({email, password}),
            });
            if (!response.ok) throw new Error('Login failed');
            const data = await response.json();
            login(data.accessToken);
            navigate('/dashboard');
        }
        catch (err)
            {
                console.error('Помилка авторизації:', err);
                alert('Помилка авторизації');
            }
        };
    return (

        <div className="w-full">

                    <form
                        onSubmit={handleSubmit}
                        className="w-full p-8"
                    >
                        {/* Заголовок */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-neutral-700">
                                Вхід
                            </h1>

                            <p className="mt-2 text-sm text-neutral-500">
                                Увійдіть у свій акаунт
                            </p>
                        </div>

                        {/* Email */}
                        <div className="mb-5">
                            <label
                                htmlFor="email"
                                className="block mb-2 text-sm font-semibold text-neutral-700"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                required
                                className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-neutral-700 outline-none transition focus:border-neutral-600 focus:ring-2 focus:ring-neutral-200"
                            />
                        </div>
                        {/* Password */}
                        <div className="mb-6">
                            <label
                                htmlFor="password"
                                className="block mb-2 text-sm font-semibold text-neutral-700"
                            >
                                Пароль
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Введіть пароль"
                                required
                                className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-neutral-700 outline-none transition focus:border-neutral-600 focus:ring-2 focus:ring-neutral-200"
                            />
                        </div>

                        {/* Кнопка */}
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-neutral-700 px-4 py-3 font-semibold text-white transition hover:bg-neutral-800 active:scale-[0.98]"
                        >
                            Увійти
                        </button>

                        {/* Реєстрація */}
                        <div className="mt-6 text-center text-sm text-neutral-500">
                            Немає акаунта?{' '}

                            <button
                                type="button"
                                onClick={onRegister}
                                className="font-semibold text-neutral-700 underline underline-offset-2 transition hover:text-neutral-500"
                            >
                                Зареєструватися
                            </button>            </div>
                    </form>
                </div>


    );
};