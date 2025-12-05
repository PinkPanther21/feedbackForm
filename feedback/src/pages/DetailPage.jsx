import { useLocation, useNavigate, useParams } from "react-router-dom";
import DetailView from "../components/DetailView";
import { useMemo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addComments,
  deleteSuggestion,
  toggleUpvotes,
  updateSuggestion,
} from "../store/feedbackSlice";
import FeedbackModal from "../components/FeedbackModal";

export default function DetailPage() {
  const { id } = useParams();
  const suggestionId = Number(id);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const suggestions = useSelector((s) => s.feedback.suggestions);
  const comments = useSelector((s) => s.feedback.comments);

  const feedback = useMemo(() => {
    return suggestions.find((s) => s.id === suggestionId);
  }, [suggestions, suggestionId]);

  //  if(!feedback){
  //   navigate('/')
  //   return null
  //  }
  useEffect(() => {
  if (!feedback) {
    navigate("/");
  }
}, [feedback, navigate]);

if (!feedback) return null;

  const isEditRoute = location.pathname.endsWith("/edit");
  const closeModal = () => navigate(-1);

  const handleUpvote = () => dispatch(toggleUpvotes(feedback.id));

  const handleAddComments = (suggestionId, comment) => {
    dispatch(addComments({ suggestionId, comment }));
  };

  const handleUpdate = (payload) => {
    dispatch(updateSuggestion(payload));
    closeModal();
  };

  const handleDelete = (id) => {
    dispatch(deleteSuggestion(id));
    navigate("/");
  };

  return (
    <>
      <div className="max-w-3xl mx-auto space-y-6">
        <DetailView
          feedback={feedback}
          comments={comments[feedback.id] || []}
          onBack={() => navigate("/")}
          onUpvote={handleUpvote}
          onOpenEdit={() => navigate(`/feedback/${feedback.id}/edit`)}
          onAddComment={handleAddComments}
        />

        <FeedbackModal
          isOpen={isEditRoute}
          onClose={closeModal}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          editingFeedback={isEditRoute ? feedback : null}
        />
      </div>
    </>
  );
}
