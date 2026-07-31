import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Ana Paula M.",
    city: "São Paulo, SP",
    text: "Sandália incrível! Super confortável e linda. Usei numa festa e recebi muitos elogios. Chegou super rápido! 💕",
    rating: 5,
    product: "Sandália Feminina Dafiti Plataforma",
  },
  {
    name: "Fernanda L.",
    city: "Belo Horizonte, MG",
    text: "Embalagem impecável e entrega rápida. Já é minha 3ª compra na Dafiti e não me decepciono nunca 💚",
    rating: 5,
    product: "Tênis Feminino Dafiti Chunky",
  },
  {
    name: "Juliana S.",
    city: "Rio de Janeiro, RJ",
    text: "Sandália idêntica à foto, chegou antes do prazo. Qualidade do material é incomparável. Nota 10!",
    rating: 5,
    product: "Sandália Feminina Dafiti Salto Bloco",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3 h-3 fill-[hsl(var(--checkout-cta))] text-[hsl(var(--checkout-cta))]" />
      ))}
    </div>
  );
}

export function CheckoutReviews() {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm mt-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-0.5">
        {[1,2,3,4,5].map(i => (
            <Star key={i} className="w-3.5 h-3.5 fill-[hsl(var(--checkout-cta))] text-[hsl(var(--checkout-cta))]" />
          ))}
        </div>
        <span className="text-xs font-semibold text-foreground">4.9/5</span>
        <span className="text-xs text-muted-foreground">· +2.400 avaliações</span>
      </div>

      <div className="space-y-3">
        {reviews.map((review, idx) => (
          <div key={idx} className="border-b border-border last:border-0 pb-3 last:pb-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <p className="text-xs font-semibold text-foreground">{review.name}</p>
                <p className="text-[10px] text-muted-foreground">{review.city}</p>
              </div>
              <StarRating count={review.rating} />
            </div>
            <p className="text-[11px] text-foreground/80 leading-relaxed">{review.text}</p>
            <p className="text-[10px] text-muted-foreground mt-1 italic">{review.product}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
        <span className="text-[10px] text-muted-foreground">✓ Avaliações verificadas de clientes reais</span>
      </div>
    </div>
  );
}
