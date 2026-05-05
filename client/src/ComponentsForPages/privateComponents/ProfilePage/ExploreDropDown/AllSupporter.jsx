import React from 'react'
import SupportersCard from './SupportersCard';

const AllSupporter = ({ darkMode, setDarkMode, trigger, setTrigger, allSupporters }) => {


  return (
    <div>
      
      { allSupporters.length === 0 ? <h2 style={{ textAlign: "center" }}> Currently No Supporters</h2> : <>
      <h2 style={{ textAlign: "center", color: darkMode ? "white" : "black" }}>All Supporters</h2>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
      { allSupporters?.filter(sup => sup).map(sup => {
        return(
            <SupportersCard setTrigger={setTrigger} sup={sup} key={sup?._id} />
        )
      })}
      </div>

      </>}


    </div>
  )
}

export default AllSupporter
