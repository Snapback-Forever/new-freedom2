import React, { useState } from 'react'

const MentorLandingHeader = ({ newGif, newGif2, darkMode, setDarkMode }) => {

    const baseUrl = 'http://localhost:8080';
    const imgSrc = (landingContent?.mentorImgFileId && landingContent?.mentorImgBucketName)
      ? `${baseUrl}/upload/image/${landingContent?.mentorImgFileId}?bucketName=${landingContent?.mentorImgBucketName}` : landingContent?.mentorMainImg

    return ( 

        <div style={{ display: 'flex' }} className='responsiveBorder'>

            {!darkMode ? <img src={imgSrc || newGif} style={{ background: "white", width: "30vw", maxHeight: "50vh", border: "solid grey" }} className='responsiveImage' /> :
                <img src={imgSrc || newGif2} style={{ background: "grey", width: "30vw", maxHeight: "50vh", border: "solid white" }} className='responsiveImage' />}

            <div style={{  height: "50vh", width: "70vw", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }} className='responsiveMessage'>

                <div style={{ width: "80%", color: !darkMode ? "white" : "black" }}>
                    <h2>Mentor </h2>

                </div>
                <br />
                <div style={{ width: "80%", color: !darkMode ? "white" : "black" }}>

                </div>

            </div>
        </div>

    )
}

export default MentorLandingHeader
