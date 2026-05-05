import React, { useState } from 'react'
import DOMPurify from 'dompurify';

const ApproachLandingHeader = ({ newGif, newGif2, darkMode, setDarkMode, landingContent }) => {

    const baseUrl = 'http://localhost:8080';
    const imgSrc = (landingContent?.approachImgFileId && landingContent?.approachImgBucketName)
        ? `${baseUrl}/upload/image/${landingContent?.approachImgFileId}?bucketName=${landingContent?.approachImgBucketName}` : landingContent?.approachMainImg


    return (

        <div style={{ display: 'flex', alignItems: "center", justifyContent: "center", backgroundImage: `url(${imgSrc})`, backgroundRepeat: "no-repeat", backgroundSize: "100vw", height: "40vh" }}>


                <div style={{ width: "40%", color: darkMode ? "white" : "black" }} className="responsiveMessage">
                    <div style={{ background: "rgba(255, 255, 255, 0.566)", textAlign: "center", padding: "2vw" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(landingContent?.approachSub) }} />

                </div>

         
        </div>

    )
}

export default ApproachLandingHeader
