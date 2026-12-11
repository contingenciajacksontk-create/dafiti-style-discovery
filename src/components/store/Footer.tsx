import { Link } from '@/lib/router';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useState } from 'react';
import crocaLogoWhite from '@/assets/croca-logo-white.png';

const helpLinks = [
  { label: 'Dúvidas frequentes', href: '/faq' },
  { label: 'Atendimento', href: '/faq' },
  { label: 'Trocas e devoluções', href: '/trocas' },
  { label: 'Mapa do site', href: '/' },
  { label: 'Glossário da moda', href: '/' },
  { label: 'Termos de uso', href: '/termos' },
];

const crocaLinks = [
  { label: 'Acessibilidade', href: '/' },
  { label: 'Sobre a loja', href: '/sobre' },
  { label: 'Institucional', href: '/sobre' },
  { label: 'Trabalhe conosco', href: '/sobre' },
  { label: 'Nossos fornecedores', href: '/sobre' },
  { label: 'Quero vender', href: '/sobre' },
];

const legalLinks = [
  { label: 'Sustentabilidade', href: '/' },
  { label: 'Programa de afiliados', href: '/' },
  { label: 'Política de privacidade', href: '/privacidade' },
  { label: 'Contrato de compra e venda', href: '/termos' },
  { label: 'É seguro comprar aqui', href: '/privacidade' },
  { label: 'Anuncie Conosco', href: '/sobre' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !accepted) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-black text-white">
      {/* Main footer columns */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

          {/* Ajuda */}
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Ajuda</p>
            <ul className="space-y-2.5">
              {helpLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-neutral-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Institucional</p>
            <ul className="space-y-2.5">
              {crocaLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-neutral-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <ul className="space-y-2.5 mt-8">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-neutral-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes Sociais + Newsletter */}
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-3">Social</p>
              <div className="flex gap-3">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                  className="p-2 border border-neutral-700 hover:border-white hover:bg-white hover:text-black transition-colors text-white">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                  className="p-2 border border-neutral-700 hover:border-white hover:bg-white hover:text-black transition-colors text-white">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  className="p-2 border border-neutral-700 hover:border-white hover:bg-white hover:text-black transition-colors text-white">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-3">Newsletter</p>
              {subscribed ? (
                <p className="text-sm text-emerald-400">Obrigado por se inscrever! ✓</p>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input
                    type="email"
                    placeholder="seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 text-sm text-white placeholder-neutral-500 px-3 py-2 focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="w-full bg-white text-black text-xs font-bold uppercase tracking-widest py-2.5 hover:bg-neutral-200 transition-colors"
                  >
                    Enviar
                  </button>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="mt-0.5 flex-shrink-0 accent-white"
                    />
                    <span className="text-[10px] text-neutral-500 leading-relaxed">
                      Li e aceito a Política de Privacidade e Proteção de Dados.
                    </span>
                  </label>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* SSL / Security bar */}
      <div className="border-t border-neutral-800 py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-neutral-500 text-center">
            🔒 Site seguro com criptografia (SSL) • Homologado pela USERTrust Network
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-2 text-xs text-neutral-500">
          <img src={crocaLogoWhite} alt="Crocá" className="h-7 w-auto self-start mb-1" />
          <p>© 2011 - 2026 Crocá. Todos os direitos reservados. | <Link to="/termos" className="hover:text-neutral-300 transition-colors">Contrato de compra e venda</Link> | *Frete Grátis: Confira as regras.</p>
          <p>CROCÁ COMÉRCIO DIGITAL LTDA. - CNPJ: 11.200.418/0006-73 - Estrada Municipal Luiz Lopes Neto, 617 - Bairro dos Tenentes, CEP: 37640-915, Extrema, MG, Brasil.</p>
        </div>
      </div>
    </footer>
  );
}
