import FeedbackItem from "./FeedbackItem";

export default function FeedbackList({
  suggestions,
  filterCategory,
  sortBy,
  onView,
  onUpvote,
}) {
  const filtered = suggestions.filter(
    (s) => filterCategory === "All" || s.category === filterCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Most Upvotes") return b.upvotes - a.upvotes;
    if (sortBy === "Least Upvotes") return a.upvotes - b.upvotes;

    if (sortBy === "Most Comments") return b.comments - a.comments;
    if (sortBy === "Least Comments") return a.comments - b.comments;

    return 0;
  });

  // proper empty check
  if (sorted.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center">
        <p className="text-gray-500 text-lg">No suggestions found. Add One!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sorted.map((s) => (
        <FeedbackItem
          key={s.id}
          suggestions={s}
          onUpvote={onUpvote}
          sortBy={sortBy}
          onView={onView}
        />
      ))}
    </div>
  );
}
