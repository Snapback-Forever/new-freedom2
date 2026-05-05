import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment'
import DOMPurify from 'dompurify'
import { addOrUpdateAttendee, deleteEvent, removeEventFromLocation, updateEventStatus } from '../../../../redux/reducers/eventReducers';
import AttendeeEditor from './AttendeeEditor';
import AddLocModal from './AddLocModal';

const AllEventCard = ({ setTrigger, event, allLocations }) => {

    const dispatch = useDispatch()

    const admin = useSelector(state => state.auth.user)

    const [changeContent, setChangeContent] = useState("")

    const [showAddAttendee, setShowAddAttendee] = useState(false)
    const [selectedStatus, setSelectedStatus] = useState(event?.status || "");


    const [addLocation, setAddLocation] = useState(false)

    const [form, setForm] = useState({
        email: "",
        bringingAlongEmails: [""]
    })

    const handleSubmitAttendee = (e) => {
        e.preventDefault()
    
        if (!form.email) return
        dispatch(addOrUpdateAttendee({
            eventId: event._id,
            form
        }))
        setTrigger(true)
        setChangeContent("")
        setForm({
            email: "",
            bringingAlongEmails: [""]
        })
    }
    

    const labelStyle = {
        width: '100%',
        fontWeight: 'bold',
        gap: "0.5vw"
    };

    const inputStyle = {
        border: 'solid lightGrey',
        background: 'white',
        width: '80%',
    };

    const timeoutRef = useRef(null);
    const lastTapRef = useRef(0);

    const removeThisLocation = (locId) => {
        const now = Date.now();
        const delay = 400;
        if (now - lastTapRef.current < delay) {
            const form = {
                locationId: locId,
                eventId: event?._id
            }

            dispatch(removeEventFromLocation(form))
            setTrigger(true)
    
        }
        lastTapRef.current = now;
    }

    const changeStatus = (status) => {
        const payload = {
            eventId: event?._id,
            status: status
        }
        dispatch(updateEventStatus(payload));
        setTrigger(true);
    };

    const deleteThisEvent = (eventId) => {
        const now = Date.now();
        const delay = 400;
        if (now - lastTapRef.current < delay) {
            dispatch(deleteEvent(eventId))
            setTrigger(true)
        }
        lastTapRef.current = now;
    }

    // console.log(event);


    return (

        <div style={{ width: '95vw', height: "fit-content", display: 'flex', flexDirection: 'column', background: "rgba(250, 235, 215, 0.960)", overflowY: 'auto', padding: '1rem 1vw', margin: "1vh 1vw" }}>

            {changeContent === "addAttendee" ? <button onClick={() => setChangeContent("")} style={{ background: "red", margin: "1vh 0" }}>Hide Attendee To Event </button> : <button onClick={() => setChangeContent("addAttendee")} style={{ background: "goldenRod", margin: "1vh 0" }}>Add A Attendee To Event </button>}


            <div style={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "small" }}>{moment(event?.createdAt).format("hh:mm MMM Do YY")}</span>
            </div>

            <div style={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "small" }}><b>Start Date:</b> {moment(event?.startDate).format("hh:mm MMM Do YY")}</span>
                <span style={{ fontSize: "small" }}><b>End Date:</b> {moment(event?.endDate).format("hh:mm MMM Do YY")}</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
                <h3 style={{ textAlign: "center" }}>{event?.title}</h3>
                <h6 style={{ textAlign: "center" }}><b>Remaining Capacity:</b> {event?.capacityRemaining}</h6>
                <h6 style={{ textAlign: "center" }} onClick={() => setChangeContent("attendees")}><b>Current Attendees:</b> ({event?.attendees.length})</h6>

                <h6 style={{ textAlign: "center" }} onClick={() => setChangeContent("loc")}><b>Attached Locations:</b> ({event?.upcomingEvent.length})</h6>

                {changeContent === "status" ? <h6 style={{ textAlign: "center", cursor: "pointer", background: "red" }} onClick={() => setChangeContent("")}>Hide Event Status: {event?.status}</h6> : <>{admin?.creator || admin?.NFadmin ? <h6 style={{ textAlign: "center", cursor: "pointer" }} onClick={() => setChangeContent("status")}> <b>Event Status:</b> {event?.status === "published" ? "✅ Published" : event?.status === "draft" ? "Draft Of Event" : event?.status === "cancelled" ? "❌ CANCELED EVENT" : ""}
                </h6> : ""}</>}

                {changeContent === "status" && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ border: "solid black", margin: "1vh 0", width: "100%" }}></div>
                        <label style={labelStyle}>Select New Event Status:</label>
                        <select value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            style={{ ...inputStyle }} >

                            <option value="">Change Status</option>
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="cancelled">Cancelled</option>

                        </select>
                        <button style={{ marginTop: "1vh", padding: "0.5vh 2vw", background: "goldenrod" }} onClick={() => changeStatus(selectedStatus)}>Update Status</button>

                        <div style={{ border: "solid black", margin: "1vh 0", width: "100%" }}></div>
                    </div>
                )}
                <div style={{ width: "100%", textAlign: "center", padding: "2vw", wordBreak: "break-all" }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(event?.description) }} />
            </div>


            {changeContent === "attendees" ? (
                <>
                    {event?.attendees?.map((attendee) => (
                        <AttendeeEditor
                            key={attendee._id}
                            attendee={attendee}
                            eventId={event._id}
                            setTrigger={setTrigger}
                            event={event}
                        />
                    ))}
                </>
            ) : ""}


            {changeContent === "addAttendee" && (<div style={{ background: "white", padding: "1vh 1vw" }}>

                <div style={{ border: "solid black", margin: "1vh 0" }}></div>

                <form onSubmit={handleSubmitAttendee}>
                    <h3 style={{ textAlign: "center", margin: "1vh 0" }}>Add Attendee To Event</h3>
                    <label style={labelStyle}>Primary Guest:</label>
                    <input
                        type="email"
                        placeholder="Primary Attendee's Email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        style={inputStyle}
                    />

                    <div style={{ border: "double black", padding: "1vh 1vw", margin: '1vh 0' }}>
                        <label style={labelStyle}>Guests Coming With Attendee:</label>
                        {form.bringingAlongEmails.map((g, i) => (
                            <div key={i}>
                                <input
                                    type="email"
                                    placeholder="Guest Email"
                                    value={g}
                                    onChange={e => {
                                        const updated = [...form.bringingAlongEmails]
                                        updated[i] = e.target.value
                                        setForm({ ...form, bringingAlongEmails: updated })
                                    }}
                                    style={{ border: 'solid lightGrey', background: 'white', width: "60%" }}
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        const updated = form.bringingAlongEmails.filter((_, index) => index !== i)
                                        setForm({ ...form, bringingAlongEmails: updated })
                                    }} style={{ background: "red", margin: "1vh 1vw", padding: "0.3vh 2vw" }} > Remove Guest</button>
                            </div>
                        ))}

                    </div>
                    <button type="button" onClick={() => {
                        setForm({
                            ...form,
                            bringingAlongEmails: [...form.bringingAlongEmails, ""]
                        })
                    }} style={{ background: "goldenRod", margin: "1vh 1vw", padding: "0 2vw" }} > Add Guest </button>

                    <br /><br />

                    <button type="submit" style={{ background: "lime", margin: "1vh 1vw", width: "40%" }}> Submit </button>

                    <button type="button" onClick={() => setChangeContent("")} style={{ background: "red", width: "20%" }} >Cancel</button>

                </form>

                <div style={{ border: "solid black", margin: "1vh 0" }}></div>
            </div>
            )}



            {changeContent === "loc" ?
                <div style={{ background: "white", padding: "1vh 1vw", width: "100%" }}>
                    <div style={{ border: "solid black", margin: "1vh 0" }}></div>

                    <button style={{ background: "goldenRod", width: "100%", margin: "1vh 0" }} onClick={() => setAddLocation(true)}>Add A Location To Event</button>

                    {event?.upcomingEvent.length === 0 ? <h4>No Attached Locations</h4> : <>
                        <h4>Attached Locations</h4>

                        <div style={{ display: "flex", flexWrap: "column" }} >
                            {event?.upcomingEvent?.map(loc => {
                                const baseUrl = "http://localhost:8080";
                                const imgSrc = loc?.locImageFileId && loc?.locImageBucketName
                                    ? `${baseUrl}/upload/image/${loc?.locImageFileId}?bucketName=${loc?.locImageBucketName}`
                                    : loc?.locationImage;
                                return (
                                    <div style={{ minWidth: "30%", border: "solid black", padding: "1vh 1vw", margin: "0.5vh 0.5vw" }} key={loc?._id}>
                                        <div style={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ fontSize: "small" }}><b>Connected:</b> {moment(loc?.createdAt).format("hh:mm MMM Do YY")}</span>
                                        </div>
                                        <img src={imgSrc} style={{ minHeight: "20vh", maxHeight: "20vh", minWidth: "100%", maxWidth: "100%" }} />
                                        <h2 style={{ textAlign: "center" }}>{loc?.locationName}</h2>
                                        <h4>Phone Number: {loc?.locationPhoneNumber}</h4>

                                        <div style={{ border: "double black", display: "flex", flexDirection: "column", padding: "1vh 1vw" }}>
                                            <b>Location Address:</b>
                                            <h4>Street: {loc?.mailingAddress.street}</h4>
                                            <div style={{ display: "flex" }}>
                                                <h4>{loc?.mailingAddress.city}, </h4>
                                                <h4 style={{ marginLeft: "0.5vw" }}>{loc?.mailingAddress.state}</h4>
                                            </div>
                                            <h4>{loc?.mailingAddress.zipCode}</h4>
                                        </div>
                                        <h4>Gender: {loc?.facilitySex}</h4>
                                        <h4>Remaining Capacity: {loc?.currentCapacity}</h4>

                                        <div style={{ width: "100%", display: "flex", justifyContent: "end" }} >
                                            <button style={{ background: "red", padding: "0 2vw" }} onClick={() => removeThisLocation(loc?._id)} >Remove Location</button>
                                        </div>

                                    </div>
                                )
                            })}
                        </div>
                    </>}
                    <div style={{ border: "solid black", margin: "1vh 0" }}></div>

                </div>
                : ""}

            <dialog open={addLocation}>
                <AddLocModal setAddLocation={setAddLocation} event={event} allLocations={allLocations} setTrigger={setTrigger} />
            </dialog>

            <div style={{ display: 'flex', justifyContent: "end" }}>
                <button style={{ background: "red", padding: "0 2vw" }} onClick={() => deleteThisEvent(event?._id)}>Delete This Event</button>
            </div>


        </div>

    )
}

export default AllEventCard
