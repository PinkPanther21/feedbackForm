import Homepage from './pages/Homepage'
import DetailPage from './pages/DetailPage'
import RoadmapPage from './pages/RoadmapPage'
import { Route, Routes } from 'react-router-dom'

function App() {
  
  return (
    <>
      <div className='min-h-screen bg-gray-50 md:p-8'>
        <main>
          <Routes>
            <Route path='/' element={<Homepage />}></Route>
            <Route path='/feedback/:id' element={<DetailPage />}></Route>
            <Route path='/feedback/:id/edit' element={<DetailPage />}></Route>
            <Route path='/roadmap' element={<RoadmapPage />}></Route>
            <Route path='/add' element={<Homepage />}></Route>
            <Route path='*' element={<Homepage />}></Route>
          </Routes>
            {/*  */}
            {/* <DetailPage /> */}
            
        </main>
      </div>
    </>
  )
}

export default App
