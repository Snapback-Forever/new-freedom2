import React, { useState } from 'react'
import DOMPurify from 'dompurify';
 
const WhyLandingHeader = ({ darkMode, setDarkMode, landingContent, newGif, newGif2 }) => {

    const baseUrl = 'http://localhost:8080';
    const imgSrc = (landingContent?.whyImgFileId && landingContent?.whyImgBucketName)
      ? `${baseUrl}/upload/image/${landingContent.whyImgFileId}?bucketName=${landingContent.whyImgBucketName}` : landingContent?.whyMainImg

    return (

        <div style={{ display: 'flex', alignItems: "center", justifyContent: "center", backgroundImage: `url(${imgSrc})`, backgroundRepeat: "no-repeat", backgroundSize: "100vw", height: "40vh" }}>


        <div style={{ width: "40%", color: darkMode ? "white" : "black" }} className="responsiveMessage">
                    
                    <h6  style={{ background: "rgba(255, 255, 255, 0.566)", textAlign: "center", padding: "2vw" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(landingContent?.whySub) }} />

                </div>       

            </div>
    

    )
}

export default WhyLandingHeader
