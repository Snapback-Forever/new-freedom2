import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addLocationMentees, addStudentToProgram } from '../../../../redux/reducers/locationReducer';

const AllMenteeCard = ({ mentee, setTrigger, loc, setChangeContent }) => {

    const dispatch = useDispatch()

    const baseUrl = "http://localhost:8080";

    const admin = useSelector(state => state.auth.user)

    const imgSrc = mentee?.menteeImageFileId && mentee?.menteeImageBucketName
            ? `${baseUrl}/upload/image/${mentee.menteeImageFileId}?bucketName=${mentee?.menteeImageBucketName}`
            : mentee?.menteeImage;

    const addThisStudent = (menteeId) => {

        const payload = {
            locationId: loc?._id,
            mailIds: menteeId
        }

        dispatch(addLocationMentees(payload))
        setTrigger(true)
        setChangeContent("mentee")
    }

    const alreadyStudent = loc?.locationMentee?.some(m => m._id === mentee?._id);
    
    return (
        <div key={mentee._id} style={{ minWidth: "20vw", maxWidth: "20vw", minHeight: "30vh", maxHeight: "30vh", background: "rgba(250,235,215,0.96)", margin: "1vh 1vw", padding: "1vh 1vw" }}>

            <img src={imgSrc} alt="" style={{ width: "100%", minWidth: "100%", maxWidth: "100%", minHeight: "20vh", maxHeight: "20vh" }} />
            <h4>{mentee.firstName} {mentee.lastName}</h4>

            {alreadyStudent ?
                <button style={{ background: "red", width: "100%" }}>✅ Already Student</button>
                : ""
            }


            { !alreadyStudent ? <button style={{ background: "lightBlue", width: "100%" }} onClick={() => addThisStudent(mentee?._id)}>Add Student</button> : ""}

        </div>
    )
}

export default AllMenteeCard
