import { useState } from 'react';
import { Star, ThumbsUp, Check } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  helpful: number;
  verified: boolean;
  productName?: string;
  image?: string;
}

const mockReviews: Review[] = [
  { id: '1', author: 'ANA PAULA M.', rating: 5, date: '10 de Março de 2026', content: 'Sandália incrível! Super confortável e linda. Usei numa festa e recebi muitos elogios. Chegou super rápido!', helpful: 14, verified: true, productName: 'Sandália Feminina Dafiti Rasteira' },
  { id: '2', author: 'FERNANDA L.', rating: 5, date: '07 de Março de 2026', content: 'Já comprei o segundo par na Dafiti. Qualidade impecável, solado anatômico que faz toda a diferença nos pés!', helpful: 11, verified: true, productName: 'Tênis Feminino Dafiti Chunky' },
  { id: '3', author: 'JULIANA B.', rating: 5, date: '03 de Março de 2026', content: 'Muito confortável, usei numa viagem e fiquei o dia todo caminhando sem sentir dor nos pés. Recomendo demais!', helpful: 9, verified: true, productName: 'Tênis Feminino Dafiti Casual' },
  { id: '4', author: 'MARIANA R.', rating: 5, date: '27 de Fevereiro de 2026', content: 'Material de ótima qualidade, macio e resistente. Já estou usando há meses e está como novo!', helpful: 7, verified: true, productName: 'Sandália Feminina Dafiti Salto Bloco' },
  { id: '5', author: 'CAROLINA O.', rating: 5, date: '23 de Fevereiro de 2026', content: 'Chegou antes do prazo e bem embalado. A sandália é linda e elegante, combina com tudo!', helpful: 8, verified: true, productName: 'Sandália Feminina Dafiti Plataforma' },
  { id: '6', author: 'BRUNA F.', rating: 5, date: '19 de Fevereiro de 2026', content: 'Já era cliente da Dafiti e sempre fico satisfeita. O acabamento dos calçados é incomparável no mercado.', helpful: 6, verified: true, productName: 'Tênis Feminino Dafiti Slip On' },
  { id: '7', author: 'CAMILA A.', rating: 4, date: '15 de Fevereiro de 2026', content: 'Muito boa qualidade. Ficou um pouco apertado no início mas depois de usar dois dias modelou perfeitamente no pé.', helpful: 5, verified: true, productName: 'Sandália Feminina Dafiti Tiras' },
  { id: '8', author: 'RENATA V.', rating: 5, date: '11 de Fevereiro de 2026', content: 'Sandália super elegante e confortável. O acabamento é impecável. Vale cada centavo!', helpful: 10, verified: true, productName: 'Sandália Feminina Dafiti Mule' },
  { id: '9', author: 'PATRICIA A.', rating: 5, date: '07 de Fevereiro de 2026', content: 'Excelente! Já é minha terceira compra na Dafiti. Nunca me decepcionou com qualidade e conforto.', helpful: 4, verified: true, productName: 'Tênis Feminino Dafiti Running' },
  { id: '10', author: 'AMANDA C.', rating: 5, date: '03 de Fevereiro de 2026', content: 'Meu tênis favorito! O solado antiderrapante é ótimo para o dia a dia e a palmilha absorve muito o impacto.', helpful: 7, verified: true, productName: 'Tênis Feminino Dafiti Chunky' },
  { id: '11', author: 'LARISSA P.', rating: 5, date: '29 de Janeiro de 2026', content: 'Produto de altíssima qualidade. Amei o design moderno e o acabamento impecável que a Dafiti sempre entrega.', helpful: 3, verified: true, productName: 'Sandália Feminina Dafiti Rasteira' },
  { id: '12', author: 'ISABELA N.', rating: 5, date: '25 de Janeiro de 2026', content: 'Confortabilidade incrível! Uso para trabalhar em pé o dia todo e meu pé não cansa. Top demais!', helpful: 9, verified: true, productName: 'Tênis Feminino Dafiti Casual' },
  { id: '13', author: 'BEATRIZ T.', rating: 5, date: '21 de Janeiro de 2026', content: 'Muito satisfeita! A sandália é exatamente como nas fotos. Chegou super bem embalada e com cheirinho de novo.', helpful: 5, verified: true, productName: 'Sandália Feminina Dafiti Salto Bloco' },
  { id: '14', author: 'GABRIELA S.', rating: 5, date: '17 de Janeiro de 2026', content: 'Calçado de qualidade premium. Parece de loja de grife, mas com preço justo. Dafiti é top!', helpful: 8, verified: true, productName: 'Sandália Feminina Dafiti Plataforma' },
  { id: '15', author: 'THAIS M.', rating: 5, date: '13 de Janeiro de 2026', content: 'Ótimo custo-benefício. Sandália resistente, muito estilosa e o material não descola com o uso.', helpful: 2, verified: true, productName: 'Sandália Feminina Dafiti Mule' },
  { id: '16', author: 'KELLY R.', rating: 5, date: '09 de Janeiro de 2026', content: 'Amei! Já indiquei para várias amigas. A entrega foi rápida e o produto veio em perfeito estado.', helpful: 6, verified: true, productName: 'Tênis Feminino Dafiti Running' },
  { id: '17', author: 'SANDRA G.', rating: 5, date: '05 de Janeiro de 2026', content: 'Tênis muito confortável e elegante. Uso tanto no trabalho quanto em passeios e recebo elogios sempre.', helpful: 4, verified: true, productName: 'Tênis Feminino Dafiti Slip On' },
  { id: '18', author: 'SIMONE A.', rating: 5, date: '01 de Janeiro de 2026', content: 'Perfeito para o dia a dia! Leve, confortável e super bonito. Adorei a qualidade do material.', helpful: 11, verified: true, productName: 'Tênis Feminino Dafiti Chunky' },
  { id: '19', author: 'TATIANE F.', rating: 5, date: '27 de Dezembro de 2025', content: 'Ótima sandália, confortável e durável. O melhor presente que me dei nesse fim de ano! Dafiti é confiável.', helpful: 3, verified: true, productName: 'Sandália Feminina Dafiti Rasteira' },
  { id: '20', author: 'VANESSA D.', rating: 5, date: '23 de Dezembro de 2025', content: 'Produto chegou super rápido. A sandália é linda e o material é macio, não machuca em nenhum ponto do pé.', helpful: 7, verified: true, productName: 'Sandália Feminina Dafiti Tiras' },
  { id: '21', author: 'ELAINE C.', rating: 5, date: '19 de Dezembro de 2025', content: 'Maravilhoso! Comprei no número certo e ficou perfeito. Material excelente como sempre na Dafiti.', helpful: 5, verified: true, productName: 'Tênis Feminino Dafiti Casual' },
  { id: '22', author: 'ROSANA B.', rating: 5, date: '15 de Dezembro de 2025', content: 'Sandália de qualidade premium. Amei o acabamento e o design moderno. Super recomendo a Dafiti!', helpful: 9, verified: true, productName: 'Sandália Feminina Dafiti Salto Bloco' },
  { id: '23', author: 'ALINE P.', rating: 5, date: '11 de Dezembro de 2025', content: 'Conforto e estilo em um só tênis. Já é minha segunda compra desse modelo. Não troco por nada!', helpful: 4, verified: true, productName: 'Tênis Feminino Dafiti Running' },
  { id: '24', author: 'VIVIANE R.', rating: 4, date: '07 de Dezembro de 2025', content: 'Muito bom! A sandália é linda, apenas esperava o salto um pouquinho mais alto, mas no geral excelente.', helpful: 2, verified: true, productName: 'Sandália Feminina Dafiti Plataforma' },
  { id: '25', author: 'CINTIA L.', rating: 5, date: '03 de Dezembro de 2025', content: 'Que tênis lindo! O material é resistente e não deforma com o uso. Dafiti sempre me surpreende!', helpful: 6, verified: true, productName: 'Tênis Feminino Dafiti Chunky' },
  { id: '26', author: 'PRISCILA V.', rating: 5, date: '29 de Novembro de 2025', content: 'Sandália muito elegante e confortável. O preço é justo para a qualidade que a Dafiti entrega.', helpful: 8, verified: true, productName: 'Sandália Feminina Dafiti Mule' },
  { id: '27', author: 'TÂNIA S.', rating: 5, date: '25 de Novembro de 2025', content: 'Comprei para usar numa formatura e recebi vários elogios. A sandália Dafiti é impecável, perfeita!', helpful: 13, verified: true, productName: 'Sandália Feminina Dafiti Salto Bloco' },
  { id: '28', author: 'CLÁUDIA A.', rating: 5, date: '21 de Novembro de 2025', content: 'Tênis superleve e confortável. Ideal para quem fica muito tempo em pé. Palmilha anatômica excelente.', helpful: 5, verified: true, productName: 'Tênis Feminino Dafiti Slip On' },
  { id: '29', author: 'CRISTINA F.', rating: 5, date: '17 de Novembro de 2025', content: 'Produto de altíssima qualidade. A sandália não arranha o calcanhar e é super macia por dentro. Perfeita!', helpful: 3, verified: true, productName: 'Sandália Feminina Dafiti Rasteira' },
  { id: '30', author: 'LETICIA M.', rating: 5, date: '13 de Novembro de 2025', content: 'Excelente! Chegou dentro do prazo, bem embalado. Sandália linda e com qualidade que a Dafiti é famosa.', helpful: 7, verified: true, productName: 'Sandália Feminina Dafiti Tiras' },
  { id: '31', author: 'FLÁVIA R.', rating: 5, date: '09 de Novembro de 2025', content: 'Comprei para o trabalho e o tênis aguentou o dia todo perfeitamente. Leveza e conforto que só a Dafiti tem!', helpful: 4, verified: true, productName: 'Tênis Feminino Dafiti Casual' },
  { id: '32', author: 'JOANA N.', rating: 5, date: '05 de Novembro de 2025', content: 'Amo a Dafiti! Sempre recebo produtos de qualidade. Essa sandália é a melhor que já comprei na vida.', helpful: 6, verified: true, productName: 'Sandália Feminina Dafiti Plataforma' },
  { id: '33', author: 'MARIA B.', rating: 5, date: '01 de Novembro de 2025', content: 'Material muito resistente e macio. A sandália não machuca em nenhum ponto do pé, mesmo sem meias.', helpful: 2, verified: true, productName: 'Sandália Feminina Dafiti Mule' },
  { id: '34', author: 'VERA L.', rating: 5, date: '28 de Outubro de 2025', content: 'Tênis lindo, elegante e muito confortável. Compra certeira como sempre na Dafiti!', helpful: 9, verified: true, productName: 'Tênis Feminino Dafiti Running' },
  { id: '35', author: 'ALICE C.', rating: 5, date: '24 de Outubro de 2025', content: 'Amei a sandália! O design é moderno e a qualidade do material é excelente. Vale muito o preço.', helpful: 5, verified: true, productName: 'Sandália Feminina Dafiti Rasteira' },
  { id: '36', author: 'SUELI P.', rating: 5, date: '20 de Outubro de 2025', content: 'Muito satisfeita! Já é minha quarta compra na Dafiti e sempre recebo produtos incríveis. Fidelizada!', helpful: 10, verified: true, productName: 'Tênis Feminino Dafiti Chunky' },
];
const ratingDistribution = [
  { stars: 5, count: 41 },
  { stars: 4, count: 1 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

const REVIEWS_PER_PAGE = 6;

export function ProductReviews() {
  const [helpfulClicked, setHelpfulClicked] = useState<Set<string>>(new Set());
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_PAGE);

  const visibleReviews = mockReviews.slice(0, visibleCount);
  const hasMoreReviews = visibleCount < mockReviews.length;

  const totalReviews = ratingDistribution.reduce((sum, r) => sum + r.count, 0);
  const averageRating = (ratingDistribution.reduce((sum, r) => sum + r.stars * r.count, 0) / totalReviews).toFixed(1);

  const handleHelpful = (reviewId: string) => {
    setHelpfulClicked(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const renderStars = (rating: number, size: 'sm' | 'md' = 'sm') => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
    };
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= rating ? 'fill-yellow-300 text-yellow-300' : 'fill-gray-200 text-gray-200'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="flex flex-col gap-6 mb-20">

      {/* Main Reviews Header */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xl leading-normal text-gray-900 font-medium">Avaliações</h2>
        
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Average Rating */}
          <div className="flex flex-row items-center gap-3">
            <div className="text-5xl font-bold text-gray-900">{averageRating}</div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                {renderStars(Math.round(parseFloat(averageRating)), 'md')}
              </div>
              <p className="text-gray-500 text-sm mt-0.5">({averageRating}) {totalReviews} avaliações</p>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="flex-1 max-w-sm">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-2 mb-1.5">
                <span className="text-sm text-gray-700 w-4 font-medium">{item.stars}</span>
                <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                <div className="flex-1 h-1 bg-gray-200 rounded">
                  <div 
                    className="h-full bg-yellow-300 rounded transition-all"
                    style={{ width: `${(item.count / totalReviews) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-gray-500 w-24">
                  {item.count} <span className="hidden md:inline">{item.count === 1 ? 'avaliação' : 'avaliações'}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="mt-6">
        {visibleReviews.map((review, index) => (
          <div key={review.id}>
            <div className="flex flex-col md:flex-row gap-2 md:gap-3">
              {/* Left column - Author info */}
              <div className="flex flex-col gap-2 w-full md:max-w-72">
                <div className="flex flex-row gap-1">
                  {renderStars(review.rating, 'sm')}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold leading-normal text-base">{review.author}</p>
                  <p className="text-gray-500 leading-5 font-normal text-sm">{review.date}</p>
                </div>
                {review.verified && (
                  <p className="text-gray-900 leading-normal font-normal text-sm flex flex-row items-center gap-1">
                    <Check className="w-4 h-4 text-green-500" />
                    Compra verificada
                  </p>
                )}
                {review.productName && (
                  <p className="text-sm font-medium leading-5 text-gray-900">
                    Produtos comprados: <br />
                    <span className="text-gray-500 font-normal">{review.productName}</span>
                  </p>
                )}
              </div>

              {/* Right column - Content */}
              <div className="flex flex-col gap-4 md:max-w-4xl">
                {review.content && (
                  <p className="text-base text-gray-500 leading-6 font-normal">{review.content}</p>
                )}
                
                {/* Review images inline */}
                {review.image && (
                  <div className="flex flex-row gap-2">
                    <img 
                      src={review.image} 
                      alt={`Foto de ${review.author}`}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                  </div>
                )}

                {/* Helpful Section */}
                <div className="flex flex-row gap-4">
                  <p className="text-gray-500 font-medium text-sm leading-5">Isso foi útil para você?</p>
                  <button
                    onClick={() => handleHelpful(review.id)}
                    className={`flex flex-row gap-2 transition-colors ${
                      helpfulClicked.has(review.id) ? 'text-green-600' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-gray-900 text-xs font-medium leading-5">
                      {review.helpful + (helpfulClicked.has(review.id) ? 1 : 0)}
                    </span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Divider */}
            {index !== visibleReviews.length - 1 && (
              <hr className="border-gray-300 my-6" />
            )}
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {hasMoreReviews && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setVisibleCount(prev => prev + REVIEWS_PER_PAGE)}
            className="px-8 py-3 border border-gray-300 rounded-lg text-gray-900 font-medium hover:bg-gray-50 transition-colors"
          >
            Ver mais avaliações
          </button>
        </div>
      )}

    </section>
  );
}
