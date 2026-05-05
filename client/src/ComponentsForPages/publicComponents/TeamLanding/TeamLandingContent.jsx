import Carousel from 'react-bootstrap/Carousel';

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllUsers } from '../../../redux/reducers/authReducer'
import { Link } from 'react-router-dom'
import DOMPurify from 'dompurify';
import noImage from "../../../images/noImageNF.png"
import ImageCard from './ImageCard';

const TeamLandingContent = ({ darkMode, setDarkMode, data, setData, allSupporters }) => {

  const dispatch = useDispatch()

  const allUsers = useSelector(state => state.auth.allUsers)


  useEffect(() => {

    dispatch(getAllUsers())

  }, [])

  const baseUrl = "http://localhost:8080";

  const tierOrder = { platinum: 1, gold: 2, silver: 3, bronze: 4 };

  const visibleSupporters = [...allSupporters].sort(
    (a, b) => (tierOrder[a.tier] || 999) - (tierOrder[b.tier] || 999)
  );

  const supporters = visibleSupporters.filter((sup) => sup.tier !== "supporter");
  const chunkSize = 4;
  const slides = supporters.reduce((acc, _, i) => (i % chunkSize === 0 ? [...acc, supporters.slice(i, i + chunkSize)] : acc), []);


  return (
    <div style={{ height: "84.1vh", overflow: "scroll", display: "flex", flexDirection: "column", alignItems: "center" }} className={darkMode ? "scrollBar QADark" : "scrollBar QAWhite"} >
      <div style={{ background: "white", width: "100%", display: "flex", justifyContent: "space-evenly", padding: "1vh 0" }} >

        <div style={{ background: "white", width: "100%", display: "flex", justifyContent: "space-evenly", padding: "1vh 0" }} >
          {data === "" || data === "admin" ?
            <button className='rounded' style={{ background: "lightGrey", border: "solid goldenrod", padding: "0 1vw", margin: "0 1vw", width: "25%" }}>Admin</button>
            :
            <button className='rounded' style={{ background: "goldenRod", padding: "0 1vw", margin: "0 1vw", width: "25%" }} onClick={() => setData("admin")}> Admin</button>
          }

          {data === "staff" ?
            <button className='rounded' style={{ background: "lightGrey", border: "solid goldenrod", padding: "0 1vw", margin: "0 1vw", width: "25%" }}>Staff</button>
            :
            <button className='rounded' style={{ background: "goldenRod", padding: "0 1vw", margin: "0 1vw", width: "25%" }} onClick={() => setData("staff")}>Staff</button>
          }

          {data === "mentors" ?
            <button className='rounded' style={{ background: "lightGrey", border: "solid goldenrod", padding: "0 1vw", margin: "0 1vw", width: "25%" }}>Mentors</button>
            :
            <button className='rounded' style={{ background: "goldenRod", padding: "0 1vw", margin: "0 1vw", width: "25%" }} onClick={() => setData("mentors")}>Mentors</button>
          }

          {data === "teachers" ?
            <button className='rounded' style={{ background: "lightGrey", border: "solid goldenrod", padding: "0 1vw", margin: "0 1vw", width: "25%" }}>Teachers</button>
            :
            <button className='rounded' style={{ background: "goldenRod", padding: "0 1vw", margin: "0 1vw", width: "25%" }} onClick={() => setData("teachers")}>Teachers</button>
          }

        </div>
      </div>

      <div style={{ width: "100%", minHeight: "90%" }}>

        {data === "" || data === "admin" ?
          <>
            {allUsers.filter(user => user && !user.accountDisabled).length === 0 ? (
              <h1
                style={{
                  width: "100%",
                  textAlign: "center",
                  color: darkMode ? "white" : "black",
                }}
              >
                Currently No Admin Available
              </h1>
            ) : (
              <>
                <h1
                  style={{
                    width: "100%",
                    textAlign: "center",
                    color: darkMode ? "white" : "black",
                  }}
                >
                  New Freedom Administration
                </h1>
                <div style={{ display: "flex" }} className='responsiveNFStaffCardsContainer'>
                  {allUsers.filter(user => user?.NFadmin).map(user => {

                    return (
                      <div
                        style={{
                          width: "40vw",
                          background: "rgba(250, 235, 215, 0.960)",
                          margin: "1vh 1vw",
                          display: "flex",
                          flexDirection: 'column',
                          border: "solid antiqueWhite",
                        }}
                        className='responsiveNFStaffCards'
                        key={crypto?.randomUUID()}
                      >
                        <ImageCard user={user} />
                        <div
                          style={{ display: "flex", flexDirection: "column", width: "100%" }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              height: "80%",
                            }}
                          >
                            <h1 style={{ width: "100%", textAlign: "center" }}>
                              {user?.firstName} {user?.lastName}
                            </h1>
                            <h4 style={{ width: "100%", textAlign: "center" }}>
                              {user?.staffPosition}
                            </h4>
                          </div>

                          <Link to={`/directMsg/${user?._id}`} style={{ width: "100%", color: "black", height: "5vh" }} >
                            <button style={{ background: "goldenRod", height: "5vh", width: "100%" }}> Msg Me Directly </button>
                          </Link>

                        </div>
                      </div>
                    );
                  })}</div>
              </>
            )}
          </>

          : ""}

        {data === "staff" ?
          <>
            {allUsers.filter(user => !user?.NFadmin && !user?.mentor && !user?.teacher && !user.accountDisabled).length === 0 ?
              <h1 style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>Currently No Additional Staff To View</h1> :
              <>
                <h1 style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>Additional Staff</h1>
                <div style={{ display: "flex" }} className='responsiveNFStaffCardsContainer'>
                  {allUsers.filter(user => !user?.NFadmin && !user?.mentor && !user?.teacher && !user.accountDisabled).map(user => {

                    return (
                      <div
                        style={{
                          width: "40vw",
                          background: "rgba(250, 235, 215, 0.960)",
                          margin: "1vh 1vw",
                          display: "flex",
                          flexDirection: 'column',
                          border: "solid antiqueWhite",
                        }}
                        className='responsiveNFStaffCards'
                        key={crypto?.randomUUID()}
                      >

                        <ImageCard user={user} />

                        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                          <div style={{ display: "flex", flexDirection: "column", height: "80%" }}>

                            <h1 style={{ width: "100%", textAlign: "center" }}>{user?.firstName} {user?.lastName}</h1>
                            <h4 style={{ width: "100%", textAlign: "center" }}>{user?.staffPosition}</h4>

                          </div>
                          <Link to={`/directMsg/${user?._id}`} style={{ width: "100%", color: "black", height: "5vh" }} >
                            <button style={{ background: "goldenRod", height: "5vh", width: "100%" }}>Msg Me Directly</button>
                          </Link>
                        </div>
                      </div>
                    )
                  })}</div>
              </>}
          </>

          : ""}

        {data === "mentors" ?
          <>
            {allUsers.filter(user => user && !user.accountDisabled).length === 0 ?
              <h1 style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>Currently No Mentors To VIew</h1> :
              <>
                <h1 style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>New Freedom Mentors</h1>
                <div style={{ display: "flex" }} className='responsiveNFStaffCardsContainer'>
                  {allUsers.filter(user => user?.mentor && !user.accountDisabled).map(user => {

                    return (
                      <div
                        style={{
                          width: "40vw",
                          background: "rgba(250, 235, 215, 0.960)",
                          margin: "1vh 1vw",
                          display: "flex",
                          flexDirection: 'column',
                          border: "solid antiqueWhite",
                        }}
                        className='responsiveNFStaffCards'
                        key={crypto?.randomUUID()}
                      >

                        <ImageCard user={user} />

                        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                          <div style={{ display: "flex", flexDirection: "column", height: "80%" }}>

                            <h1 style={{ width: "100%", textAlign: "center" }}>{user?.firstName} {user?.lastName}</h1>
                            <h4 style={{ width: "100%", textAlign: "center" }}>{user?.staffPosition}</h4>
                            <h6 style={{ width: "100%", textAlign: "center" }}>Mentoring: ({user?.currentMentee.filter(mentee => mentee).length})</h6>

                          </div>
                          <Link to={`/directMsg/${user?._id}`} style={{ width: "100%", color: "black", height: "5vh" }} >
                            <button style={{ background: "goldenRod", height: "5vh", width: "100%" }}>Msg Me Directly</button>
                          </Link>
                        </div>
                      </div>
                    )
                  })}</div>
              </>}
          </>

          : ""}

        {data === "teachers" ?
          <>
            {allUsers.filter(user => user && !user.accountDisabled).length === 0 ?
              <h1 style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>Currently No Teachers To View</h1> :
              <>
                <h1 style={{ width: "100%", textAlign: "center", color: darkMode ? "white" : "black" }}>New Freedom Teachers</h1>
                <div style={{ display: "flex" }} className='responsiveNFStaffCardsContainer'>
                  {allUsers.filter(user => user?.teacher && !user.accountDisabled).map(user => {

                    return (
                      <div
                        style={{
                          width: "40vw",
                          background: "rgba(250, 235, 215, 0.960)",
                          margin: "1vh 1vw",
                          display: "flex",
                          flexDirection: 'column',
                          border: "solid antiqueWhite",
                        }}
                        className='responsiveNFStaffCards'
                        key={crypto?.randomUUID()}
                      >

                        <ImageCard user={user} />

                        <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                          <div style={{ display: "flex", flexDirection: "column", height: "80%" }}>

                            <h1 style={{ width: "100%", textAlign: "center" }}>{user?.firstName} {user?.lastName}</h1>
                            <h4 style={{ width: "100%", textAlign: "center" }}>{user?.staffPosition}</h4>
                            <h6 style={{ width: "100%", textAlign: "center" }}>
                              {user?.programsTeaching.filter(pro => pro).length > 1 ? "Program's" : "Program"} Teaching: {user?.programsTeaching.filter(pro => pro).map(pro => {

                                return (
                                  <div key={crypto.randomUUID()}>
                                    <Link to={`/visitProgram/${pro?._id}`}>
                                      <h5 style={{ width: "100%", textAlign: "center" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(pro?.programName) }} />
                                    </Link>
                                  </div>
                                )
                              })}
                            </h6>
                          </div>
                          <Link to={`/directMsg/${user?._id}`} style={{ width: "100%", color: "black", height: "5vh" }} >
                            <button style={{ background: "goldenRod", height: "5vh", width: "100%" }}>Msg Me Directly</button>
                          </Link>
                        </div>
                      </div>
                    )
                  })}</div>
              </>}
          </>

          : ""}

      </div>

      <>
        <h3 style={{ textAlign: "center", margin: "0.5rem 0", background: "lightGrey", color: "black" }}>Supporters Of Our Mission</h3>
        {supporters.length > 6 ? (
          <Carousel>
            {slides.map((group, idx) => (
              <Carousel.Item key={idx} interval={idx === 0 ? 5000 : idx === 1 ? 5000 : undefined}>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "stretch", gap: "0.5rem", width: "100%", boxSizing: "border-box", padding: "0.5rem" }}>
                  {group.map((sup) => {
                    const imgSrc = sup?.logoFileId && sup?.logoBucketName ? `${baseUrl}/upload/image/${sup?.logoFileId}?bucketName=${sup?.logoBucketName}` : sup?.logoUrl;
                    return (
                      <div key={sup?._id} title={sup?.name} style={{ flex: "0 0 22%", minWidth: "22%", maxWidth: "22%", minHeight: "20vh", background: "white" }}>
                        <a href={sup?.websiteLink} target="_blank" style={{ display: "block", width: "100%", height: "100%" }}>
                          <img src={imgSrc} alt={sup?.name || "Supporter logo"} style={{ width: "100%", height: "20vh", objectFit: "contain", display: "block" }} />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        ) : (
          <div style={{ width: "100%", display: "flex", justifyContent: "center", gap: "0.5rem", boxSizing: "border-box", margin: "0.5rem 0", flexWrap: "wrap" }}>
            {supporters.map((sup) => { const imgSrc = sup?.logoFileId && sup?.logoBucketName ? `${baseUrl}/upload/image/${sup?.logoFileId}?bucketName=${sup?.logoBucketName}` : sup?.logoUrl; return (<div key={sup?._id} title={sup?.name} style={{ minWidth: "10vw", maxWidth: "10vw", minHeight: "20vh", maxHeight: "20vh", margin: "1vh 0.5vw", background: "white" }}><a href={sup?.websiteLink} target="_blank"><img src={imgSrc} alt={sup?.name || "Supporter logo"} style={{ width: "100%", height: "20vh", objectFit: "contain", display: "block" }} /></a></div>); })}
          </div>
        )}
      </>



    </div>

  )
}

export default TeamLandingContent
