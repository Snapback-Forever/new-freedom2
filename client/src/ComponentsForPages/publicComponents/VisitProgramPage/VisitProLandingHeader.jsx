import React, { useEffect, useState } from 'react'

import noImage from "../../../images/noImageNf.png"

const VisitProLandingHeader = ({ darkMode, setDarkMode, singleProgram }) => {

  const images = (singleProgram?.additionalImages ?? [])

  const [currentIndex, setCurrentIndex] = useState(0);
  const [ viewImg, setViewImg ] = useState(false) 

  useEffect(() => {
    if (images.length === 0) return;
    const intervalId = setInterval(() => {
      setCurrentIndex(prev =>
        (prev + 1) % images.length
      );
    }, 10000);
    return () => clearInterval(intervalId);
  }, [images.length]);

  if (!singleProgram || images.length === 0) {
    return null; // or <div>Loading...</div>
  }

  const current = images[currentIndex];

  const baseUrl = 'http://localhost:8080';
  const imgSrc = (current?.imageFileId && current?.imageBucketName)
    ? `${baseUrl}/upload/image/${current?.imageFileId}?bucketName=${current?.imageBucketName}` : current.link || noImage


  return (

    <div style={{ display: 'flex' }} className='responsiveBorder'>


      <img src={imgSrc} style={{ background: "white", width: "30vw", maxHeight: "50vh", border: "solid grey" }}  key={crypto.randomUUID()} className={viewImg ? "drawHover responsiveImage" : "responsiveImage"} onClick={()=> setViewImg(prev => !prev)}/>

      <div style={{ height: "50vh", width: "70vw", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }} className='responsiveMessage'>

        <h1 style={{ color: darkMode ? "white" : "black" }}>{singleProgram?.programName}</h1>
        
        <h5 style={{ color: darkMode ? "white" : "black" }}>{singleProgram?.lengthOfProgram} Day Program</h5>
        <h6 style={{ color: darkMode ? "white" : "black" }}>Max Capacity: {singleProgram?.maxCapacity}</h6>
        <h6 style={{ textAlign: "center" }}>{singleProgram?.programType === "reg-Program" ? <>Non Vocational</> : <>Vocational Training</>}</h6>

      </div>
    </div>

  )
}

export default VisitProLandingHeader
