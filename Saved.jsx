import React from 'react'

const Saved = ({savedImage}) => {
  console.log(savedImage);
  return (
    <>
      <div className="flex" id="top">
        {savedImage.map((image) => (
          <div
            key={image.id}
            className="items"
          >
            <img src={image.src.medium} alt={image.photographer}/>
          </div>
        ))}
      </div>
    </>
  );
}

export default Saved