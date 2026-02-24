import { t } from "i18next";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Aman Amanow",
    text: "Harytlar gaty hilli geldi, hyzmatdaşlygyňyz üçin sag boluň!",
    rating: 5
  },
  {
    id: 2,
    name: "Ogulşat Berdiýewa",
    text: "Eltip berme hyzmaty gaty çalt işleýär. Maslahat berýärin.",
    rating: 4
  }
];

function StoreReviews() {
  return (
    <div className="w-80 mt-6 bg-white shadow-lg overflow-hidden" style={{ 
        border: "1px solid #333", 
        borderRadius: "8px" 
      }}>
      
      {/* Başlyk */}
      <div className="p-3 text-white font-bold flex items-center gap-2" style={{ backgroundColor: "#000" }}>
        <FaQuoteLeft size={14} />
        {t("customer_reviews")}
      </div>

      <div className="p-4 flex flex-col gap-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="border-b border-gray-100 pb-3 last:border-0">
            <div className="flex text-yellow-500 mb-1">
              {[...Array(rev.rating)].map((_, i) => (
                <FaStar key={i} size={12} />
              ))}
            </div>
            <p className="text-gray-700 italic text-sm mb-2">"{rev.text}"</p>
            <span className="text-xs font-bold text-[#be2617]">- {rev.name}</span>
          </div>
        ))}
      </div>

      {/* Teswir ýaz düwmesi */}
      <button className="w-full py-2 text-xs font-bold border-t border-gray-200 hover:bg-gray-50 transition-colors">
        {t("write_a_review")} +
      </button>
    </div>
  );
}

export default StoreReviews;