import React, { useState } from "react";
import AllProCard from "./AllProCard";
import { useSelector } from "react-redux";

const AllProgram = ({
  trigger,
  setTrigger,
  allPrograms,
  darkMode,
  setDarkMode,
  allLocations,
  allUsers,
  allMentee,
  setChangeContent
}) => {

  const admin = useSelector(state => state.auth.user);

  const [visibleCount, setVisibleCount] = useState(10);

  const validPrograms = (allPrograms || []).filter(Boolean);

  const visiblePrograms = validPrograms
    .slice()
    .reverse()
    .slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 10);
  };

  return (
    <div style={{ width: "100vw", minHeight: "84vh", display: "flex", flexWrap: "wrap", justifyContent: "center" }}>

      {(admin?.creator || admin?.NFadmin) && (
        <button
          onClick={() => setChangeContent("createPro")}
          style={{ width: "100%", background: "goldenRod", margin: "1vh 0" }}
        >
          Create A Program
        </button>
      )}

      {validPrograms.length === 0 ? (
        <h2 style={{ textAlign: "center", height: "5vh", color: darkMode ? "white" : "black" }}>
          Currently No Programs to View
        </h2>
      ) : (
        <div>

          <h2 style={{ textAlign: "center", height: "5vh", color: darkMode ? "white" : "black" }}>
            All Programs
          </h2>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {visiblePrograms.map(pro => (
              <div key={pro?._id} style={{ display: "flex", justifyContent: "center" }}>
                <AllProCard
                  pro={pro}
                  setTrigger={setTrigger}
                  allLocations={allLocations}
                  allUsers={allUsers}
                  allMentee={allMentee}
                />
              </div>
            ))}
          </div>

          {visibleCount < validPrograms.length && (
            <button
              onClick={handleShowMore}
              style={{ margin: "1vh 1vw", background: "goldenRod", height: "5vh", width: "100%" }}
            >
              Show More Programs
            </button>
          )}

        </div>
      )}
    </div>
  );
};

export default AllProgram;
