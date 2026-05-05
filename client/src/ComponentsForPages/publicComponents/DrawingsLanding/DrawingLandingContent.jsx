import React, { useState } from 'react'

import noImage from "../../../images/noImageNF.png"
import DrawingCard from './DrawingCard'

const DrawingLandingContent = ({ darkMode, setDarkMode, allDrawing }) => {



  

  return (

    <div style={{ minHeight: "38%", display: "flex", flexWrap: "wrap", justifyContent: "center", margin: "1vh", gap: "1vw", color: !darkMode ? "black" : "white" }}  >

      {allDrawing?.filter(draw => draw).length === 0 ? <h1 style={{ width: "100%", textAlign: "center" }}>Currently No Drawings To Show</h1> :
        <>
          {allDrawing?.filter(draw => draw).map(draw => {
              const baseUrl = 'http://localhost:8080';
              const imgSrc = (draw?.imageFileId && draw?.imageBucketName)
                ? `${baseUrl}/upload/image/${draw.imageFileId}?bucketName=${draw?.imageBucketName}` : draw.imageLink
            return (
          <DrawingCard imgSrc={imgSrc} noImage={noImage} draw={draw} />
            )
          })}</>}

    </div>

  )
}

export default DrawingLandingContent
