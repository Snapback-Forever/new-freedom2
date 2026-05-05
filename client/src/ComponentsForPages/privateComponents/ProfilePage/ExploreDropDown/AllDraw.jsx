import React from 'react'
import DrawingCard from './DrawingCard';

const AllDraw = ({ darkMode, setDarkMode, trigger, setTrigger, allDrawings }) => {


    return (
        <div>
            {allDrawings?.length === 0 ? <h2 style={{ textAlign: "center", color: darkMode ? "white" : "black" }}>Currently No Drawings</h2> : <>
                <h2 style={{ textAlign: "center", color: darkMode ? "white" : "black" }}>All Drawings</h2>
                <div style={{ display: "flex", flexWrap: "wrap" }}>
                {allDrawings?.filter(draw => draw).map(draw => {
                    return (
                        <DrawingCard draw={draw} setTrigger={setTrigger} key={crypto.randomUUID()} />
                    )
                })}
                </div>
                </>}
        </div>
    )
}

export default AllDraw
