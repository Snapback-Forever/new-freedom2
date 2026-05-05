import React, { useEffect, useState } from 'react'
import moment from 'moment'

const SuccessLandingHeader = ({ darkMode, setDarkMode, singleStory, newGif, newGif2 }) => {


  const baseUrl = 'http://localhost:8080';

  const imgSrc = singleStory?.imageFileId && singleStory?.imageBucketName
                    ? `${baseUrl}/upload/image/${singleStory.imageFileId}?bucketName=${singleStory.imageBucketName}`
                    : singleStory?.imageUrl;

  return (

    <div style={{ display: 'flex' }} className='responsiveBorder'>


      {!darkMode ? <img src={imgSrc || newGif} style={{ width: "30vw", maxHeight: "50vh" }} className='responsiveImage' /> :
        <img src={imgSrc || newGif2} style={{ width: "30vw", maxHeight: "50vh" }} className='responsiveImage' />}

      <div style={{ height: "50vh", width: "70vw", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }} className='responsiveMessage'>

        <h1 style={{ color: darkMode ? "white" : "black", textAlign: "center" }}>{singleStory?.firstName} {singleStory?.lastName}</h1>

        <h5 style={{ color: darkMode ? "white" : "black", textAlign: "center" }}>Program Completed: {singleStory?.programName} {singleStory?.lastName}</h5>
        <h5 style={{ color: darkMode ? "white" : "black", textAlign: "center" }}>Graduation Date: {moment(singleStory?.graduationDate).format("MMM Do, YYYY")}</h5>
        <h1 style={{ color: darkMode ? "white" : "black", textAlign: "center" }}>{singleStory?.title}</h1>
      

      </div>
    </div>

  )
}

export default SuccessLandingHeader
