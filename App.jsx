import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import axios from 'axios';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from './components/Home';
import Saved from './components/Saved';



const App = () => {
  const [search, setsearch] = useState("nature");
  const [loader, setloader] = useState(true);
  const [savedImage, setsavedImage] = useState([]);

  const API_KEY = "fdUB4w3pXg1v1MqDeZzLsLnCAgMlGsFRaOUoxeSubC64oJ08nG3REr07";

  const [images, setimages] = useState([]);

  useEffect(() => {

    const fetchImage=async()=>{
      const res=await axios.get(
        `https://api.pexels.com/v1/search?query=${search}&per_page=80`,
      {
        headers:{
          Authorization:API_KEY,
        }

      }
      );

      setimages(res.data.photos);
      setloader(false);
      console.log(images);
      
    }

   
     const data = JSON.parse(localStorage.getItem("Images"));
     setsavedImage(data); 

    fetchImage();
   

    
  },[search]);


  useEffect(() => {
    if(savedImage.length > 0)
    {
      const json=JSON.stringify(savedImage);
      localStorage.setItem("Images",json);
    }
    
    
  }, [savedImage]);
  


   
  
   
  return (
    <div>
      <Router>
        <Navbar setsearch={setsearch} />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                images={images}
                loader={loader}
                savedImage={savedImage}
                setsavedImage={setsavedImage}
              />
            }
          />
          <Route path="/saved" element={<Saved savedImage={savedImage}/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App