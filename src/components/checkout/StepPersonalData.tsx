import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const FacebookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.491 0-1.956.925-1.956 1.875V12h3.328l-.532 3.47h-2.796v8.384C19.612 22.954 24 17.99 24 12z" fill="#1877F2"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M18.71 14.042c-.418.962-.618 1.392-1.155 2.238-.75 1.18-1.81 2.65-3.122 2.663-1.165.012-1.465-.76-3.046-.75-1.58.01-1.91.765-3.076.753-1.312-.013-2.317-1.34-3.068-2.52C3.49 13.487 3.347 10.19 4.62 8.44c.906-1.245 2.338-1.972 3.683-1.972 1.37 0 2.232.764 3.365.764 1.1 0 1.77-.766 3.355-.766 1.196 0 2.472.65 3.376 1.773-2.966 1.628-2.484 5.87.31 7.003zM14.21 4.89c.584-.75 1.028-1.81.867-2.89-.954.064-2.07.672-2.722 1.46-.59.716-1.08 1.787-.89 2.822 1.04.032 2.117-.588 2.745-1.392z" fill="#000"/>
  </svg>
);

const GoogleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

interface CustomerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cpf: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
}

interface FieldErrors {
  firstName?: boolean;
  email?: boolean;
  phone?: boolean;
  cpf?: boolean;
}

interface StepPersonalDataProps {
  customerData: CustomerData;
  onInputChange: (field: keyof CustomerData, value: string) => void;
  fieldErrors?: FieldErrors;
  onFormVisibilityChange?: (visible: boolean) => void;
}

export function StepPersonalData({ customerData, onInputChange, fieldErrors = {}, onFormVisibilityChange }: StepPersonalDataProps) {
  const [showForm, setShowForm] = useState(false);

  const handleShowForm = () => {
    setShowForm(true);
    onFormVisibilityChange?.(true);
  };

  const generateEmailSuggestion = (name: string): string => {
    if (!name.trim()) return '';
    const parts = name.trim().toLowerCase().split(/\s+/);
    const clean = parts.map(p => p.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '')).filter(Boolean);
    if (clean.length === 0) return '';
    if (clean.length === 1) return `${clean[0]}@gmail.com`;
    return `${clean[0]}.${clean[clean.length - 1]}@gmail.com`;
  };

  const [emailSuggestion, setEmailSuggestion] = useState('');
  const [emailManuallyEdited, setEmailManuallyEdited] = useState(false);

  useEffect(() => {
    if (!emailManuallyEdited && customerData.firstName) {
      const suggestion = generateEmailSuggestion(customerData.firstName);
      setEmailSuggestion(suggestion);
    }
  }, [customerData.firstName, emailManuallyEdited]);

  if (!showForm) {
    return (
      <div className="animate-fade-in flex flex-col items-center py-4">
        {/* Criar conta - primary */}
        <button
          type="button"
          onClick={handleShowForm}
          className="w-full h-14 rounded-full bg-[#212121] text-white text-base font-medium hover:bg-[#333] transition-colors"
        >
          Criar conta
        </button>

        {/* Divider "ou" */}
        <div className="flex items-center gap-4 w-full my-6">
          <div className="flex-1 h-px bg-[#E0E0E0]" />
          <span className="text-sm text-[#9E9E9E]">ou</span>
          <div className="flex-1 h-px bg-[#E0E0E0]" />
        </div>

        {/* Entrar section */}
        <div className="bg-[#F5F5F5] rounded-2xl p-6 sm:p-8 w-full space-y-5">
          <Input
            placeholder="E-mail ou CPF"
            className="h-14 rounded-full border-[#E0E0E0] bg-white px-6 text-sm placeholder:text-[#9E9E9E] focus-visible:ring-1 focus-visible:ring-[#212121] focus-visible:border-[#212121]"
          />
          <Input
            type="password"
            placeholder="Senha"
            className="h-14 rounded-full border-[#E0E0E0] bg-white px-6 text-sm placeholder:text-[#9E9E9E] focus-visible:ring-1 focus-visible:ring-[#212121] focus-visible:border-[#212121]"
          />
          <div className="text-center">
            <button type="button" className="text-sm text-[#212121] underline underline-offset-4 hover:opacity-70">
              Esqueceu seus dados de acesso?
            </button>
          </div>
          <button
            type="button"
            onClick={handleShowForm}
            className="w-full h-14 rounded-full bg-[#D5D5D5] text-[#9E9E9E] text-base font-medium hover:bg-[#C0C0C0] transition-colors"
          >
            Entrar
          </button>
        </div>

        {/* Social login */}
        <div className="flex items-center justify-center gap-4 mt-6 mb-2">
          <button type="button" className="w-14 h-14 rounded-full border border-[#E0E0E0] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors">
            <FacebookIcon />
          </button>
          <button type="button" className="w-14 h-14 rounded-full border border-[#E0E0E0] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors">
            <AppleIcon />
          </button>
          <button type="button" className="w-14 h-14 rounded-full border border-[#E0E0E0] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors">
            <GoogleIcon />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Dafiti-style form */}
      <div className="bg-[#F5F5F5] rounded-2xl p-6 sm:p-8 space-y-5">
        {/* Nome completo */}
        <div>
          <Input
            id="firstName"
            value={customerData.firstName}
            onChange={(e) => onInputChange('firstName', e.target.value)}
            placeholder="Nome completo"
            className={cn(
              "h-14 rounded-full border-[#E0E0E0] bg-white px-6 text-sm placeholder:text-[#9E9E9E] focus-visible:ring-1 focus-visible:ring-[#212121] focus-visible:border-[#212121]",
              fieldErrors.firstName && 'border-destructive'
            )}
          />
          {fieldErrors.firstName && (
            <p className="text-xs text-destructive mt-1.5 pl-6">Informe seu nome completo</p>
          )}
        </div>

        {/* CPF */}
        <div>
          <Input
            id="cpf"
            value={customerData.cpf}
            onChange={(e) => onInputChange('cpf', e.target.value)}
            placeholder="CPF"
            maxLength={14}
            className={cn(
              "h-14 rounded-full border-[#E0E0E0] bg-white px-6 text-sm placeholder:text-[#9E9E9E] focus-visible:ring-1 focus-visible:ring-[#212121] focus-visible:border-[#212121]",
              fieldErrors.cpf && 'border-destructive'
            )}
          />
          {fieldErrors.cpf && (
            <p className="text-xs text-destructive mt-1.5 pl-6">Informe um CPF válido</p>
          )}
        </div>

        {/* E-mail */}
        <div>
          <div className="relative">
            <Input
              id="email"
              type="email"
              value={customerData.email}
              onChange={(e) => {
                setEmailManuallyEdited(true);
                onInputChange('email', e.target.value);
              }}
              placeholder="E-mail"
              className={cn(
                "h-14 rounded-full border-[#E0E0E0] bg-white px-6 text-sm placeholder:text-[#9E9E9E] focus-visible:ring-1 focus-visible:ring-[#212121] focus-visible:border-[#212121]",
                fieldErrors.email && 'border-destructive'
              )}
            />
          </div>
          {!emailManuallyEdited && emailSuggestion && !customerData.email && (
            <button
              type="button"
              onClick={() => onInputChange('email', emailSuggestion)}
              className="mt-1.5 ml-6 text-xs text-[#616161] hover:text-[#212121] transition-colors"
            >
              Usar <span className="font-medium text-[#212121]">{emailSuggestion}</span>?
            </button>
          )}
          {fieldErrors.email && (
            <p className="text-xs text-destructive mt-1.5 pl-6">Informe um email válido</p>
          )}
        </div>

        {/* Celular */}
        <div>
          <Input
            id="phone"
            value={customerData.phone}
            onChange={(e) => onInputChange('phone', e.target.value)}
            placeholder="Celular / WhatsApp"
        maxLength={15}
            className={cn(
              "h-14 rounded-full border-[#E0E0E0] bg-white px-6 text-sm placeholder:text-[#9E9E9E] focus-visible:ring-1 focus-visible:ring-[#212121] focus-visible:border-[#212121]",
              fieldErrors.phone && 'border-destructive'
            )}
          />
          {fieldErrors.phone && (
            <p className="text-xs text-destructive mt-1.5 pl-6">Informe um telefone válido</p>
          )}
        </div>
      </div>
    </div>
  );
}
