import Loader from './Loader';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Home = ({images,loader,savedImage,setsavedImage}) => {

  const saveImage=(img)=>{

    let flag=true;
    for(let i=0;i<savedImage.length;i++)
    {
      if(savedImage[i].id==img.id)
      {
        flag=false;
        toast.error("Image Already Saved ❌");
        break;
      }
      
    }
     if (flag) {
      setsavedImage([...savedImage, img]);

      toast.success("Image Saved Successfully", {
        position: "top-right",
        autoClose: 2000,
        transition: Bounce,
      });
    }
    }
   

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        transition={Bounce}
      />
      {loader && <Loader />}
      <div className="flex" id="top">
        {images.map((image) => (
          <div
            key={image.id}
            className="items"
            onClick={() => {saveImage(image)}}
          >
            <img src={image.src.medium} alt={image.photographer} />
          </div>
        ))}
      </div>

      {images.length && (
        <div
          className="btn bnt-warning my-5"
          style={{ backgroundColor: "yellow" }}
        >
          <a href="#top">Back To Top</a>
        </div>
      )}
    </>
  );
}

export default Home