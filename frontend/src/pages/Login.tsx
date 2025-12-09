import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuthStore } from '@/stores/authStore';
import { LogIn } from 'lucide-react';
import toast from 'react-hot-toast';

const loginSchema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
    remember: z.boolean().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            remember: false
        }
    });

    // Register manual controlled inputs if needed, but simple inputs work with spread register
    // Checkbox strictly requires controlled component adapter in Shadcn usually, 
    // or use Controller. But standard register works on native inputs. 
    // Shadcn Checkbox is a DIV based component, so it needs Controller or careful handling.
    // I will use setValue for simplicity with the custom Checkbox.

    const onSubmit = async (data: LoginForm) => {
        setIsLoading(true);
        try {
            await login(data.email, data.password, data.remember);
            toast.success('Login realizado com sucesso!');
            navigate('/dashboard');
        } catch (error: any) {
            toast.error(error.message || 'Erro ao fazer login');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary-600">Casa Mar Imóveis</h1>
                    <p className="text-neutral-600 mt-2">Sistema de Automação</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="seu@email.com"
                            {...register('email')}
                            className={errors.email ? 'border-danger-500' : ''}
                            disabled={isLoading}
                        />
                        {errors.email && (
                            <p className="text-danger-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="password">Senha</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            {...register('password')}
                            className={errors.password ? 'border-danger-500' : ''}
                            disabled={isLoading}
                        />
                        {errors.password && (
                            <p className="text-danger-500 text-sm mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="remember"
                            checked={watch('remember')}
                            onCheckedChange={(checked) => setValue('remember', checked as boolean)}
                            disabled={isLoading}
                        />
                        <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                            Lembrar-me
                        </Label>
                    </div>

                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                                Entrando...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                <LogIn className="h-4 w-4" />
                                Entrar
                            </span>
                        )}
                    </Button>
                </form>

                <div className="mt-4 text-center">
                    <a href="#" className="text-sm text-primary-600 hover:underline">
                        Esqueceu a senha?
                    </a>
                </div>
            </div>
        </div>
    );
}
