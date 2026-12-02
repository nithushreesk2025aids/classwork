import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dashboard() {
    const location = useLocation();
    const [userdata, setUserdata] = useState("");

    useEffect(()=>{
        if(location.state){
            setUserdata(location.state);
        }
    },[])

    const checkendpoint = async ()=>{
        try{
            const response = await API.get("/api/get")
            console.log(response.data)
        }catch(error){
            console.log(error)
        }
    }

    return (
        <>
            <div>{userdata.name}</div>
            <button onClick={checkendpoint}>click me</button>
        </>
    );
}

export default Dashboard;