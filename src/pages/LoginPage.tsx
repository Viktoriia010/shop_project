import { useNavigate } from 'react-router-dom';
import { customFetch } from '../api/customFetch';
import {useAuth} from "@/hooks/useAuth.ts";
import {type SubmitHandler, useForm} from "react-hook-form";

type LoginPageProps = {
    onRegister: () => void;
};

type LogInFormData = {
    email: string;
    password: string;
};


export const LoginPage = ({ onRegister }: LoginPageProps) => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const {register, handleSubmit, formState: {errors}} = useForm<LogInFormData>();

    const onSubmit: SubmitHandler<LogInFormData> = async (data) => {
        try {
            const response = await customFetch('Auth/authentication', {
                method: 'POST',
                body: JSON.stringify(data),
            });
            console.log("STATUS:", response.status);
            // console.log("RESPONSE:", await response.text());
            if (!response.ok) throw new Error('Login failed');
            const responseData  = await response.json();
            login(responseData .accessToken);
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
                        onSubmit={handleSubmit(onSubmit)}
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
                                {...register('email', {
                                    required: 'Email є обовʼязковим',
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Введіть коректний email',
                                    },
                                })}
                                placeholder="your@email.com"

                                className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-neutral-700 outline-none transition focus:border-neutral-600 focus:ring-2 focus:ring-neutral-200"
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.email.message}
                                </p>
                            )}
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
                                placeholder="Введіть пароль"
                                {...register('password', {
                                    required: 'Пароль є обовʼязковим',
                                    minLength: {
                                        value: 6,
                                        message: 'Пароль повинен містити мінімум 6 символів',
                                    },
                                })}
                                className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-neutral-700 outline-none transition focus:border-neutral-600 focus:ring-2 focus:ring-neutral-200"
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.password.message}
                                </p>
                            )}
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