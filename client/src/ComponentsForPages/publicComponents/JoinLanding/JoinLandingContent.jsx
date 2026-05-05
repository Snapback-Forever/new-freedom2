import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllJobListings, searchJobs } from "../../../redux/reducers/applicationReducers";
import VoulunteerCard from "./VoulunteerCard";
import PaidJobCard from "./PaidJobCard";

const JoinLandingContent = ({ darkMode, setDarkMode, data, setData }) => {

  const dispatch = useDispatch();

  const allJobs = useSelector(state => state.app.allJobs);
  const searchedJobs = useSelector(state => state?.app?.searchedJobs || []);
  const [searchInput, setSearchInput] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    dispatch(getAllJobListings());
  }, [dispatch]);

  const volunteerJobs = useMemo(() => {
    return (allJobs || []).filter(job => job?.isActive && job?.jobType === "volunteer");
  }, [allJobs]);

  const paidJobs = useMemo(() => {
    return (allJobs || []).filter(job => job?.isActive && job?.jobType !== "volunteer");
  }, [allJobs]);

  const searchedVolunteerJobs = useMemo(() => {
    return (searchedJobs || []).filter(job => job?.isActive && job?.jobType === "volunteer");
  }, [searchedJobs]);

  const searchedPaidJobs = useMemo(() => {
    return (searchedJobs || []).filter(job => job?.isActive && job?.jobType !== "volunteer");
  }, [searchedJobs]);

  const currentJobs = useMemo(() => {
    if (searchInput.trim() !== "" && hasSearched) {
      return data === "Volunteer" ? searchedVolunteerJobs : searchedPaidJobs;
    }
    return data === "Volunteer" ? volunteerJobs : paidJobs;
  }, [searchInput, hasSearched, data, volunteerJobs, paidJobs, searchedVolunteerJobs, searchedPaidJobs]);

  const handleSearch = () => {
    const value = searchInput.trim();
    setHasSearched(true);
    setVisibleCount(5);
    dispatch(searchJobs(value));
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    if (value.trim() === "") {
      setHasSearched(false);
      setVisibleCount(5);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 5);
  };

  const handleShowLess = () => {
    setVisibleCount(prev => Math.max(prev - 5, 5));
  };

  const noResults = searchInput.trim() !== "" && hasSearched && currentJobs.length === 0;

  const highlightText = (text) => {
    if (!searchInput.trim()) return text;
  
    const term = searchInput.trim();
    const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const parts = String(text || "").split(new RegExp(`(${safe})`, "gi"));
  
    return parts.map((part, index) =>
      part.toLowerCase() === term.toLowerCase() ? (
        <span key={index} style={{ background: "purple", fontWeight: "bold", color: "white" }}>{part}</span>
      ) : (
        part
      )
    );
  };
  

  return (
    <div style={{ height: "84.1vh", overflow: "scroll", display: "flex", flexDirection: "column", alignItems: "center" }} className={darkMode ? "scrollBar QADark" : "scrollBar QAWhite"}>
      {allJobs?.filter(job => job?.isActive && job?.jobType === "volunteer").length === 0 ? (
        <h1 style={{ width: "100%", textAlign: "center", color: !darkMode ? "black" : "white" }}>No Volunteer/Job Postings</h1>
      ) : (
        <>
          <div style={{ background: "white", width: "100%", display: "flex", justifyContent: "space-evenly", padding: "1vh 0" }}>
            {data === "Volunteer" ? (
              <button className='rounded' style={{ background: "lightGrey", border: "solid goldenrod", padding: "0 1vw", margin: "0 1vw", width: "25%" }}>Volunteer</button>
            ) : (
              <button className='rounded' style={{ background: "goldenRod", padding: "0 1vw", margin: "0 1vw", width: "25%" }} onClick={() => setData("Volunteer")}>Volunteer</button>
            )}

            {data === "paid" ? (
              <button className='rounded' style={{ background: "lightGrey", border: "solid goldenrod", padding: "0 1vw", margin: "0 1vw", width: "25%" }}>Jobs</button>
            ) : (
              <button className='rounded' style={{ background: "goldenRod", padding: "0 1vw", margin: "0 1vw", width: "25%" }} onClick={() => setData("paid")}>Jobs</button>
            )}
          </div>

          <div style={{ width: "100%", textAlign: "center", margin: "1vh 0", background: 'lightGrey', padding: "1vh 0" }}>
            <input
              type="text"
              value={searchInput}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Search Job Postings..."
              style={{ width: "60%", height: "4vh", border: "solid black", background: "white", margin: "1vh 0" }}
            />
            <button onClick={handleSearch} style={{ background: "goldenRod", height: "4vh", padding: "0 2vw", width: "60%" }}>🔍 Search</button>
          </div>

          {data === "Volunteer" || data === "" ? (
            <>
              <h1 style={{ width: "100%", textAlign: "center", color: !darkMode ? "black" : "white" }}>Volunteer Job Postings</h1>

              {noResults ? (
                <h2 style={{ width: "100%", textAlign: "center", background: "rgba(255, 255, 255, 0.845)" }}>No Volunteer Job Postings Found</h2>
              ) : (
                currentJobs.slice(0, visibleCount).map(job => {
                  return <VoulunteerCard key={job._id} job={job} highlightText={highlightText} />;
                })
              )}

              <div style={{ width: "100%", textAlign: "center", marginTop: "1vh" }}>
                {visibleCount < currentJobs.length && (
                  <button onClick={handleShowMore} style={{ width: "100%", margin: "1vh 0", backgroundColor: "goldenrod", color: "black" }}>
                    Show More Volunteer Job Postings
                  </button>
                )}

                {visibleCount > 5 && (
                  <button onClick={handleShowLess} style={{ width: "100%", margin: "1vh 0", backgroundColor: "maroon", color: "white" }}>
                    Show Fewer Volunteer Job Postings
                  </button>
                )}
              </div>
            </>
          ) : null}

          {data === "paid" ? (
            <>
              <h1 style={{ width: "100%", textAlign: "center", color: !darkMode ? "black" : "white" }}>Job Postings</h1>

              {noResults ? (
                <h2 style={{ width: "100%", textAlign: "center", background: "rgba(255, 255, 255, 0.845)" }}>No Job Postings Found</h2>
              ) : (
                currentJobs.slice(0, visibleCount).map(job => {
                  return <PaidJobCard key={job._id} job={job} highlightText={highlightText}/>;
                })
              )}

              <div style={{ width: "100%", textAlign: "center", marginTop: "1vh" }}>
                {visibleCount < currentJobs.length && (
                  <button onClick={handleShowMore} style={{ width: "100%", margin: "1vh 0", backgroundColor: "goldenrod", color: "black" }}>
                    Show (5) More Job Postings
                  </button>
                )}

                {visibleCount > 5 && (
                  <button onClick={handleShowLess} style={{ width: "100%", margin: "1vh 0", backgroundColor: "maroon", color: "white" }}>
                    Show (-5) Fewer Job Postings
                  </button>
                )}
              </div>
            </>
          ) : null}
        </>
      )}
    </div>
  );
};

export default JoinLandingContent;
