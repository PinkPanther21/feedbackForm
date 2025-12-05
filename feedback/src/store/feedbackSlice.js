import { initialSuggestions, initialComments } from "../data/initialData"
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    suggestions: initialSuggestions,
    comments: initialComments
}

const feedbackSlice = createSlice({
    name: "feedback",
    initialState,
    reducers: {
        addSuggestion: (state, action) => {
            const payload = action.payload
            const newSuggestion = {
                id: Date.now(),
                title: payload.title,
                description: payload.description,
                category: payload.category || "Feature",
                status: payload.status || "Planned",
                upvotes: 0,
                comments: 0,
                upvoted: false
            }
            state.suggestions.push(newSuggestion)
        },

        updateSuggestion: (state, action) => {
            const update = action.payload
            const idx = state.suggestions.findIndex(s => s.id === update.id)

            if (idx !== -1) {
                state.suggestions[idx] = {
                    ...state.suggestions[idx],
                    ...update
                }
            }
        },

        deleteSuggestion: (state, action) => {
    const delId = action.payload; // payload is just the suggestion id

    // Remove the suggestion
    state.suggestions = state.suggestions.filter(s => s.id !== delId);

    // Delete comments belonging to the suggestion
    if (state.comments[delId]) {
        delete state.comments[delId];
    }
},

        toggleUpvotes: (state, action)=>{
            const id = action.payload
            const item = state.suggestions.find((s)=> s.id === id)

            if(item){
                item.upvoted = !item.upvoted
                item.upvotes = item.upvoted ? item.upvotes + 1 : Math.max(0, item.upvotes - 1)
            }
        },

        addComments: (state, action)=>{
            const {suggestionId, comment} = action.payload
            if(!state.comments[suggestionId]) state.comments[suggestionId] = []
            state.comments[suggestionId].push(comment)

            const item = state.suggestions.find((s)=>s.id === suggestionId)
            if(item) item.comments = (item.comments || 0) + 1
        },
        replaceAll: (state, action)=>{
            return action.payload
        }
    }
})

export const {addSuggestion, updateSuggestion, deleteSuggestion, toggleUpvotes, addComments, replaceAll} = feedbackSlice.actions
export default feedbackSlice.reducer
