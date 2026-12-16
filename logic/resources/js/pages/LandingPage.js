import React, {useState} from "react";
import DefaultNav from "../components/navbars/DefaultNav";
import HomeContent from "../components/HomeContent";

const LandingPage = ()=>{
    const [displayDrawer, setDisplayDrawer] = useState(false);
    const showDrawer = () => {  
        setDisplayDrawer(true);
    }
    //const handleConnectButton = (e) => { showDrawer();};  
    const hideDrawer = () => {    
        setDisplayDrawer(false);
    }    
    return(  
        <>      
            <DefaultNav />
            <HomeContent showDrawer={showDrawer}/>    
        </>
    ); 
}
export default LandingPage ;