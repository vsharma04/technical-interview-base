import RegisterForm from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-border bg-background p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-semibold text-center mb-6">Register</h1>
        <RegisterForm />
      </div>
    </div>
  );
}
