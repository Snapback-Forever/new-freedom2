import React, { useState } from 'react'
import DOMPurify from 'dompurify';

const InpatientLandingHeader = ({ newGif, newGif2, darkMode, setDarkMode, landingContent }) => {

    const baseUrl = 'http://localhost:8080';
    const imgSrc = (landingContent?.impatientImgFileId && landingContent?.impatientImgBucketName)
      ? `${baseUrl}/upload/image/${landingContent.impatientImgFileId}?bucketName=${landingContent.impatientImgBucketName}` : landingContent?.inpatientMainImg


    return (

        <div style={{ display: 'flex' }} className='responsiveBorder'>

            {!darkMode ? <img src={imgSrc || newGif} style={{  width: "30vw", maxHeight: "50vh" }} className='responsiveImage' /> :
                <img src={imgSrc || newGif2} style={{ width: "30vw", maxHeight: "50vh" }} className='responsiveImage' />}

            <div style={{ height: "50vh", width: "70vw", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }} className='responsiveMessage'>

                <div style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>
                <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(landingContent?.InpatientSub) }} />
                </div>
                <br />
                <div style={{ width: "80%", color: !darkMode ? "white" : "black" }}>

                </div>

            </div>
        </div>

    )
}

export default InpatientLandingHeader
