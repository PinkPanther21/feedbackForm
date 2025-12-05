export const initialSuggestions = [
  {
    id: 1,
    title: "Add Dark Mode",
    description: "Allow users to switch between light and dark themes.",
    upvotes: 42,
    comments: 3,
    category: "UI",
    upvoted: false,
    status: "planned"
  },
  {
    id: 2,
    title: "Improve Mobile Responsiveness",
    description: "Optimize layout for smaller screens and tablets.",
    upvotes: 18,
    comments: 2,
    category: "UX",
    upvoted: true,
    status: "inProgress"
  },
  {
    id: 3,
    title: "Add Google Login",
    description: "Provide login/signup with Google OAuth.",
    upvotes: 65,
    comments: 1,
    category: "Feature",
    upvoted: false,
    status: "live"
  },
  {
    id: 4,
    title: "Performance Improvements",
    description: "Reduce bundle size and improve loading speed.",
    upvotes: 23,
    comments: 1,
    category: "Enhancement",
    upvoted: false,
    status: "planned"
  },
  {
    id: 5,
    title: "Add Multilingual Support",
    description: "Support multiple languages including Spanish and French.",
    upvotes: 31,
    comments: 0,
    category: "Feature",
    upvoted: true,
    status: "inProgress"
  }
];


export const initialComments = {
  1: [
    {
      id: 1,
      name: "Sarah Johnson",
      username: "sarahj",
      avatar: "https://plus.unsplash.com/premium_photo-1738550163737-ebf87ad50217?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "This feature would make the app much easier to use. Great idea!"
    },
    {
      id: 2,
      name: "Michael Chen",
      username: "mikec",
      avatar: "https://plus.unsplash.com/premium_photo-1738550163830-07bccfea3805?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "I agree with this suggestion. Mobile UX definitely needs improvement."
    },
    {
      id: 3,
      name: "Chen",
      username: "@chen",
      avatar: "https://plus.unsplash.com/premium_photo-1738550163830-07bccfea3805?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "I am looking forward to this improvement."
    }
  ],

  2: [
    {
      id: 4,
      name: "Ayesha Khan",
      username: "ayesha_k",
      avatar: "https://plus.unsplash.com/premium_photo-1738449258742-f98da1490e2d?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Dark mode is essential nowadays. Please add it soon!"
    },
    {
      id: 5,
      name: "Chen",
      username: "@chen",
      avatar: "https://plus.unsplash.com/premium_photo-1738550163830-07bccfea3805?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "I am looking forward to this improvement."
    }
  ],

  3: [
    {
      id: 6,
      name: "Rafael Gomez",
      username: "rafag",
      avatar: "https://plus.unsplash.com/premium_photo-1738449258749-b469ee3ee269?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Would be amazing to see multilingual support. My family would love it."
    }
  ],

  4: [
    {
      id: 7,
      name: "Emily Brown",
      username: "em_b",
      avatar: "https://plus.unsplash.com/premium_photo-1739786995552-0a2ccfa62ba5?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Performance improvements are needed, especially on slower devices."
    }
  ],

  5: [] // suggestion 5 has no comments
};


