import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import SignUp from './assets/signUp/Signup';
import Login from './assets/login/Login';
import Main from './assets/main/main';
import CreateStory from './assets/create_story/create_story';

function App() {
  

  return (
    
      <div>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/main" element={<Main />} />
            <Route path="/create-story" element={<CreateStory />} />
          </Routes>
        </BrowserRouter>
      </div>
  )
}

export default App
