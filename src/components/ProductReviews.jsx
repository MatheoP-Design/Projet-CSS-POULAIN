export function ProductReviews({ review = {} }) {
  const { name = "Anonyme", avatar = "https://i.pravatar.cc/60?img=15", rating = 5, comment = "Trop bien le site" } = review;

  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < fullStars) return "★";
    if (i === fullStars && hasHalf) return "☆";
    return "☆";
  });

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="flex items-center mb-2">
        <img
          src={avatar}
          alt={name}
          className="w-10 h-10 rounded-full mr-3"
        />
        <div>
          <p className="font-semibold text-gray-800">{name}</p>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="text-yellow-500" aria-hidden="true">
              {stars.join(" ")}
            </span>
            <span className="font-medium">
              {Number.isInteger(rating) ? rating : rating.toFixed(1)}/5
            </span>
          </div>
        </div>
      </div>
      <p className="text-gray-600 text-sm">{comment}</p>
    </div>
  );
}
