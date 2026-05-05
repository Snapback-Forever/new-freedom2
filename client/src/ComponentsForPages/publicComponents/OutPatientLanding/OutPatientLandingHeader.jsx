import React, { useState } from 'react' 
import DOMPurify from 'dompurify';

const OutPatientLandingHeader = ({ darkMode, setDarkMode, landingContent, newGif, newGif2 }) => {

    const baseUrl = 'http://localhost:8080';
    const imgSrc = (landingContent?.outReachImgFileId && landingContent?.outReachImgBucketName)
      ? `${baseUrl}/upload/image/${landingContent.outReachImgFileId}?bucketName=${landingContent.outReachImgBucketName}` : landingContent?.whyMainImg

    return (

        <div style={{ display: 'flex', alignItems: "center", justifyContent: "center", backgroundImage: `url(${imgSrc})`, backgroundRepeat: "no-repeat", backgroundSize: "100vw", height: "40vh" }}>


        <div style={{ width: "40%", color: darkMode ? "white" : "black" }} className="responsiveMessage">
                    
                    <h6  style={{ background: "rgba(255, 255, 255, 0.566)", textAlign: "center", padding: "2vw" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(landingContent?.outReachSub) }} />

                </div>       

            </div>
    

    )
}

export default OutPatientLandingHeader
