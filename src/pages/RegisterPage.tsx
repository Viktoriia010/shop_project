import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { customFetch } from '../api/customFetch';

export const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert('Паролі не співпадають');
            return;
        }

        try {
            const response = await customFetch('Auth/register', {
                method: 'POST',
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            if (!response.ok) {
                throw new Error('Registration failed');
            }

            alert('Реєстрація успішна! Тепер увійдіть у свій акаунт.');

            navigate('/login');
        } catch (err) {
            alert('Помилка реєстрації');
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-100 px-4">

            <form
                onSubmit={handleSubmit}
                className="
                    w-full
                    max-w-md
                    rounded-lg
                    border
                    border-gray-200
                    bg-white
                    p-6
                    shadow-md
                    transition-shadow
                    hover:shadow-xl
                "
            >

                {/* Заголовок */}
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Реєстрація
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Створіть новий акаунт
                    </p>
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        placeholder="example@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="
                            w-full
                            rounded-md
                            border
                            border-gray-300
                            bg-white
                            px-3
                            py-2.5
                            text-sm
                            text-gray-800
                            outline-none
                            transition
                            focus:border-gray-500
                            focus:ring-2
                            focus:ring-gray-200
                        "
                    />
                </div>

                {/* Пароль */}
                <div className="mb-4">
                    <label
                        htmlFor="password"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                        Пароль
                    </label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Введіть пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="
                            w-full
                            rounded-md
                            border
                            border-gray-300
                            bg-white
                            px-3
                            py-2.5
                            text-sm
                            text-gray-800
                            outline-none
                            transition
                            focus:border-gray-500
                            focus:ring-2
                            focus:ring-gray-200
                        "
                    />
                </div>

                {/* Підтвердження пароля */}
                <div className="mb-5">
                    <label
                        htmlFor="confirmPassword"
                        className="mb-1.5 block text-sm font-medium text-gray-700"
                    >
                        Повторіть пароль
                    </label>

                    <input
                        id="confirmPassword"
                        type="password"
                        placeholder="Повторіть пароль"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="
                            w-full
                            rounded-md
                            border
                            border-gray-300
                            bg-white
                            px-3
                            py-2.5
                            text-sm
                            text-gray-800
                            outline-none
                            transition
                            focus:border-gray-500
                            focus:ring-2
                            focus:ring-gray-200
                        "
                    />
                </div>

                {/* Кнопка */}
                <button
                    type="submit"
                    className="
                        w-full
                        rounded-md
                        bg-neutral-700
                        px-4
                        py-2.5
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-neutral-800
                        active:scale-[0.98]
                    "
                >
                    Зареєструватися
                </button>

                {/* Перехід на Login */}
                <div className="mt-5 text-center text-sm text-gray-500">
                    Вже маєте акаунт?{' '}

                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="
                            font-medium
                            text-gray-700
                            underline
                            underline-offset-2
                            transition
                            hover:text-gray-500
                        "
                    >
                        Увійти
                    </button>
                </div>

            </form>
        </div>
    );
};