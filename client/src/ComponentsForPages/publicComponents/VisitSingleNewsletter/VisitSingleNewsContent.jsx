import React, { useState } from 'react'
import DOMPurify from 'dompurify';
import moment from 'moment'
import { Link } from 'react-router-dom';
import ImgCard from './ImgCard';

const VisitSingleNewsContent = ({ darkMode, data, setData, singleNews }) => {



    return (

        <div style={{ height: "84.1vh", overflow: "scroll", display: "flex", flexDirection: "column", alignItems: "center" }} className={darkMode ? "scrollBar QADark" : "scrollBar QAWhite"} >

            <div style={{ background: "whiteSmoke", border: "solid black", margin: "1vh 0", width: "98%", display: "flex", flexDirection: "column", alignItems: "center", padding: "2vw" }} key={crypto.randomUUID()}>

                <div style={{ width: "100%" }} ><b>News Letter Date: </b>{moment(singleNews?.periodStart).format("MMM YYYY")}</div>

                <div style={{ width: "95%", textAlign: "center", margin: '2vh 0' }}>

                    <h2 dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(singleNews?.postTitle) }} />

                    <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(singleNews?.postBody) }} />

                </div>

                
                {singleNews?.additionalImages?.length === 0 ? <></> : <>
                <b>News Letter Images</b><div style={{ width: "100%", display: "flex", overflowX: "scroll", maxHeight: "28vh", minHeight: "27vh", background: "lightGrey" }}>
                {singleNews?.additionalImages?.filter(img => img).map((img, i) => {

                    const baseUrl = "http://localhost:8080";
                    const imgSrc =
                        img?.imageFileId && img?.imageBucketName
                            ? `${baseUrl}/upload/image/${img.imageFileId}?bucketName=${img.imageBucketName}`
                            : img?.link || null;
                    return (
                       <ImgCard imgSrc={imgSrc} key={i} />
                    )

                })}</div></>}

                <Link to={`/directMsg/${singleNews?.userId}`} style={{ width: "90%", color: "black", height: "5vh" }} >
                    <button style={{ background: "goldenRod", height: "5vh", width: "100%" }} className='rounded'>Msg Author Directly</button>
                </Link>
            </div>

        </div>

    )
}

export default VisitSingleNewsContent
