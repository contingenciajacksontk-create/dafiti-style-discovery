import { useState, useEffect, useCallback, useRef } from 'react';
import { Copy, Check, ShieldCheck, Loader2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import pixLogo from '@/assets/pix-logo-official.png';
import pixQrPlaceholder from '@/assets/pix-qrcode-placeholder.png';
import { formatPrice } from '@/lib/shopify';
import { checkPaymentStatus as checkPaymentStatusApi } from '@/lib/payments';

interface PixResultScreenProps {
  qrCodeBase64: string;
  copyPasteCode: string;
  amount: number;
  saleId?: string;
  expiresInSeconds?: number;
  onPaymentDone?: () => void;
}

export function PixResultScreen({
  qrCodeBase64,
  copyPasteCode,
  amount,
  saleId,
  expiresInSeconds = 1800,
  onPaymentDone,
}: PixResultScreenProps) {
  const [copied, setCopied] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(expiresInSeconds);
  const [isVerifying, setIsVerifying] = useState(false);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Timer countdown
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const checkPaymentStatus = useCallback(async (): Promise<boolean> => {
    if (!saleId) return false;
    try {
      const { data, error } = await checkPaymentStatusApi(saleId);
      if (error) return false;
      const status = data?.data?.status || data?.status;
      return status === 'paid' || status === 'approved' || status === 'completed';
    } catch {
      return false;
    }
  }, [saleId]);

  // Auto-polling every 5 seconds
  useEffect(() => {
    if (!saleId || !onPaymentDone) return;
    pollingRef.current = setInterval(async () => {
      const isPaid = await checkPaymentStatus();
      if (isPaid) {
        if (pollingRef.current) clearInterval(pollingRef.current);
        toast.success('Pagamento confirmado!');
        onPaymentDone();
      }
    }, 5000);
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, [saleId, onPaymentDone, checkPaymentStatus]);

  const handleManualCheck = async () => {
    if (!saleId) { onPaymentDone?.(); return; }
    setIsVerifying(true);
    try {
      const isPaid = await checkPaymentStatus();
      if (isPaid) {
        toast.success('Pagamento confirmado!');
        onPaymentDone?.();
      } else {
        toast.error('Pagamento ainda não identificado. Aguarde alguns instantes e tente novamente.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const formatTime = useCallback((s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyPasteCode);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = copyPasteCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    toast.success('Código PIX copiado!');
    setTimeout(() => setCopied(false), 3000);
  };

  // Build QR src — handle base64, url, or data: uri
  const qrSrc = qrCodeBase64
    ? qrCodeBase64.startsWith('data:')
      ? qrCodeBase64
      : qrCodeBase64.startsWith('http')
        ? qrCodeBase64
        : `data:image/png;base64,${qrCodeBase64}`
    : '';

  const timerPct = Math.max(0, (secondsLeft / expiresInSeconds) * 100);
  const isExpired = secondsLeft <= 0;

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in py-6 px-2">

      {/* ── Header ── */}
      <div className="text-center mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 mb-1">
          <img src={pixLogo} alt="Pix" className="w-8 h-8 object-contain" />
          <h1 className="text-2xl font-bold text-foreground">Pague com Pix</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Escaneie o QR Code ou copie o código abaixo no app do seu banco
        </p>
      </div>

      {/* ── Main Card ── */}
      <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">

        {/* Timer strip */}
        <div className="px-6 pt-5 pb-3 border-b border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Expira em</span>
          </div>
          <span className={`font-mono font-bold text-lg ${isExpired ? 'text-destructive' : 'text-foreground'}`}>
            {isExpired ? 'Expirado' : formatTime(secondsLeft)}
          </span>
        </div>

        {/* Timer progress bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-foreground transition-all duration-1000 ease-linear"
            style={{ width: `${timerPct}%` }}
          />
        </div>

        <div className="p-6 space-y-6">

          {/* QR Code */}
          <div className="flex justify-center">
            <div className="bg-white border-2 border-border rounded-xl p-4 inline-block">
              <img
                src={qrSrc || pixQrPlaceholder}
                alt="QR Code PIX"
                className="w-52 h-52 object-contain"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallback) {
                    img.dataset.fallback = '1';
                    if (qrCodeBase64 && !qrCodeBase64.startsWith('data:') && !qrCodeBase64.startsWith('http')) {
                      img.src = `data:image/jpeg;base64,${qrCodeBase64}`;
                    } else {
                      img.src = pixQrPlaceholder;
                    }
                  } else if (img.dataset.fallback === '1') {
                    img.dataset.fallback = '2';
                    img.src = pixQrPlaceholder;
                  }
                }}
              />
            </div>
          </div>

          {/* Amount */}
          <div className="flex items-center justify-center gap-2 py-3 bg-muted/40 rounded-lg">
            <span className="text-sm text-muted-foreground">Valor:</span>
            <span className="text-lg font-bold text-foreground">{formatPrice(amount.toString())}</span>
          </div>

          {/* Divider with "ou" */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">ou copie o código</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Copy Paste Code */}
          <div className="bg-muted/40 border border-border rounded-lg p-3 flex items-center gap-3">
            <p className="flex-1 text-xs font-mono text-muted-foreground break-all line-clamp-2 select-all">
              {copyPasteCode || 'Aguardando código...'}
            </p>
            <button
              onClick={handleCopy}
              className="flex-shrink-0 p-2 rounded-md bg-foreground text-background hover:bg-foreground/90 transition-colors"
              aria-label="Copiar código PIX"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* CTA Button */}
          <Button
            onClick={handleCopy}
            className="w-full py-6 text-sm font-bold bg-black hover:bg-black/90 text-white rounded-full gap-2"
          >
            {copied ? (
              <><Check className="w-4 h-4" />Código copiado!</>
            ) : (
              <><Copy className="w-4 h-4" />Copiar código Pix</>
            )}
          </Button>

          {/* Recipient info */}
          <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 flex items-start gap-3">
            <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-800">Favorecido do Pix</p>
              <p className="text-sm font-bold text-blue-900 mt-0.5">CERTOSEGURO</p>
              <p className="text-[11px] text-blue-600 mt-0.5">Este é o nome que aparecerá no seu banco ao realizar o pagamento.</p>
            </div>
          </div>

          {/* Awaiting indicator */}
          <div className="flex items-center justify-center gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-4 py-2">
              <span>Aguardando pagamento</span>
              <svg viewBox="0 0 36 8" fill="currentColor" className="w-5 h-1.5">
                <circle cx="4" cy="4" r="3">
                  <animate attributeName="opacity" dur="1s" values="0;1;0" repeatCount="indefinite" begin=".1" />
                </circle>
                <circle cx="18" cy="4" r="3">
                  <animate attributeName="opacity" dur="1s" values="0;1;0" repeatCount="indefinite" begin=".3" />
                </circle>
                <circle cx="32" cy="4" r="3">
                  <animate attributeName="opacity" dur="1s" values="0;1;0" repeatCount="indefinite" begin=".5" />
                </circle>
              </svg>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 pb-5 space-y-3 border-t border-border pt-4">
          {/* Já paguei */}
          {onPaymentDone && (
            <div className="text-center">
              <button
                onClick={handleManualCheck}
                disabled={isVerifying}
                className="text-sm text-muted-foreground underline hover:text-foreground transition-colors disabled:opacity-50 inline-flex items-center gap-2"
              >
                {isVerifying ? (
                  <><Loader2 className="w-3 h-3 animate-spin" />Verificando pagamento...</>
                ) : (
                  'Já realizei o pagamento'
                )}
              </button>
            </div>
          )}

          {/* Security */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ambiente 100% seguro e criptografado</span>
          </div>
        </div>
      </div>

      {/* How-to guide (mobile) */}
      <img
        src="https://cdn.shopify.com/s/files/1/0642/4736/5860/files/COMO_PAGAR_SEU_PIX_1.svg?v=1692943736"
        alt="Como pagar seu PIX"
        className="w-full max-w-sm mx-auto mt-6 md:hidden opacity-90"
      />
    </div>
  );
}
