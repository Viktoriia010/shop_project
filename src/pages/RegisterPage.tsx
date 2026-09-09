import { useNavigate } from 'react-router-dom';
import { customFetch } from '../api/customFetch';
import {type SubmitHandler, useForm} from "react-hook-form";

type LoginPageProps = {
    onRegister: () => void;
};

type RegisterFormData = {
    email: string;
    password: string;
    confirmPassword: string;
};


export const RegisterPage = ({ onRegister }: LoginPageProps) => {
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    // const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();

    const{register, handleSubmit,watch, formState: { errors }, } = useForm<RegisterFormData>();


    const onSubmit: SubmitHandler<RegisterFormData> = async (data) =>{
        // e.preventDefault();
        //
        // if (password !== confirmPassword) {
        //     alert('Паролі не співпадають');
        //     return;
        // }

        try {
            const response = await customFetch('Auth/register', {
                method: 'POST',
                body: JSON.stringify({
                    email: data.email,
                    password: data.password,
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
        <div className="w-full">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="
                   w-full p-8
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
                        {...register('email', {
                            required: 'Email є обовʼязковим',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Введіть коректний email',
                            },
                        })}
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
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.email.message}
                        </p>
                    )}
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
                        {...register('password', {
                            required: 'Пароль є обовʼязковим',
                            minLength: {
                                value: 6,
                                message: 'Пароль повинен містити мінімум 6 символів',
                            },
                        })}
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
                    {errors.password && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.password.message}
                        </p>
                    )}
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
                        {...register('confirmPassword', {
                            required: 'Пароль є обовʼязковим',
                            validate: (value) =>
                                value === watch('password') || 'Паролі не співпадають',
                        })}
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
                    {errors.confirmPassword && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.confirmPassword.message}
                        </p>
                    )}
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
                        onClick={onRegister}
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
// import { useForm, type SubmitHandler } from "react-hook-form";
//
// type RegisterFormData = {
//     email: string;
//     password: string;
//     confirmPassword: string;
// };
// export default function Register() {
//     const {
//         register,
//         handleSubmit,
//         watch,
//         formState: { errors },
//     } = useForm<RegisterFormData>({
//         defaultValues: {
//             email: "test@gmail.com",
//             password: "",
//             confirmPassword: "",
//         },
//     });
//
//     const onSubmit: SubmitHandler<RegisterFormData> = (data) => {
//         console.log(data);
//     };
//
//     const validateEmail = (value: string) => {
//         return value.length === 12 || "Email must be at least 12 characters long";
//     };
//     return (
//         <>
//             <form onSubmit={handleSubmit(onSubmit)}>
//                 <label htmlFor="email">Email:</label>
//
//                 <input
//                     type="email"
//                     {...register("email", {
//                         required: "Email is required",
//                         validate: validateEmail,
//                     })}
//                 />
//                 {errors.email && (
//                     <span style={{ color: "red" }}>{errors.email.message}</span>
//                 )}
//                 <br />
//                 <label htmlFor="password">Password:</label>
//
//                 <input
//                     type="password"
//                     {...register("password", {
//                         required: "Password is required",
//                         minLength: {
//                             value: 6,
//                             message: "Password must be at least 6 characters long",
//                         },
//                     })}
//                 />
//                 {errors.password && (
//                     <span style={{ color: "red" }}>{errors.password.message}</span>
//                 )}
//                 <br />
//                 <label htmlFor="confirmPassword">Confirm Password:</label>
//                 <input
//                     type="password"
//                     {...register("confirmPassword", {
//                         required: "Confirm Password is required",
//                     })}
//                 />
//                 {errors.confirmPassword && (
//                     <span style={{ color: "red" }}>{errors.confirmPassword.message}</span>
//                 )}
//                 <br />
//                 <button type="submit">Register</button>
//             </form>
//             {/* {errors && console.log(errors)} */}
//             Data: {watch("email")}
//         </>
//     );
// }