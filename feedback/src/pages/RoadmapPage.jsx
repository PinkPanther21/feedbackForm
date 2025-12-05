import { useDispatch, useSelector } from "react-redux"
import RoadmapView from "../components/RoadmapView"
import { useNavigate } from "react-router-dom"
import { toggleUpvotes } from "../store/feedbackSlice"

export default function RoadmapPage(){
  const suggestions = useSelector((s)=>s.feedback.suggestions)
  const dispatch = useDispatch()
  const navigate = useNavigate() 

  const handleUpvote = (id)=> dispatch(toggleUpvotes(id))
  const handleView = (item)=> navigate(`/feedback/${item.id}`)
  const openAdd = ()=> navigate('/add')

    return (
        <>
        <div className="max-w-6xl mx-auto my-5">
          <RoadmapView  suggestions={suggestions} onBack={()=> navigate('/')} onView={handleView} onAdd={openAdd} onUpvote={handleUpvote}/>
        </div>
        </>
    )
}