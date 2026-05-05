import React, { useState } from 'react'
import DOMPurify from 'dompurify';
import SingleStoryCard from './SingleStoryCard';

const SuccessLandingContent = ({ darkMode, singleStory, data, setData, }) => {

const base="http://localhost:8080"


  return (

    <div style={{ minHeight: "38%", display: "flex", flexDirection: "column", alignItems: "center" }}  >

      <>
        <div style={{ width: "100%", display: "flex", justifyContent: "center", margin: "2vh 0" }}>

          {singleStory?.storyVideo?.startsWith("http") ?
            <video controls style={{ width: "60%", height: "50vh" }} aria-label="Welcome To New Freedom Video" title='Welcome To New Freedom Video'>
              <source src={singleStory?.storyVideo} type="video/mp4" title={singleStory?.outcomeSummary} />
            </video> : ""}
        </div>

<div style={{ background: "white", width: "98vw", padding: "1vh 1vw", margin: "1vh 1vw" }}>
        <h2 style={{ color: darkMode ? "white" : "black", textAlign: "center" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(singleStory?.title) }} />
        <div style={{ color: darkMode ? "white" : "black" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(singleStory?.storyText) }} />
</div>

        {singleStory?.additionalImages?.length > 0 &&
          <div style={{ display: "flex", flexDirection: "column", background: "white", border: "10px double black", padding: "1vh 1vw", margin: "1vh 1vw" }}>
            <b>Addittional Images:</b>
            <div style={{ display: "flex", overflowX: "scroll", background: "white", width: "94vw" }}>
              {singleStory.additionalImages.map((img, i) => {
                const src = img?.imageFileId && img?.imageBucketName ? `${base}/upload/image/${img.imageFileId}?bucketName=${img.imageBucketName}` : img?.link
                return <SingleStoryCard key={i} imgSrc={src} img={img} suc={singleStory} />
              })}
            </div>
          </div>}

      </>
    </div>

  )
}

export default SuccessLandingContent
