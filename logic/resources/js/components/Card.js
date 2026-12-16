import React, {useEffect, useState, forwardRef} from "react"; 
import {Col, Row} from "react-bootstrap";
import {Divider, QRCode, Image, Space} from "antd";
import {ArrowBarUp} from "react-bootstrap-icons";

const Card = forwardRef(({candidat},ref) => { 
    return (
            <div ref={ref} id='printable' style={{width:"495px", height: "312px", clear: "both", borderRadius: "0px", padding: "25px", color: "#010101", background: "#FFFFFF",}}>
                    <div style={{float: "left", width: "40%" }}>   
                    <QRCode color="#010101" value={"https://patient.medvitale.app/#/scanpatientcode/"+encodeURIComponent(candidat.candidate_code)}/>
                            <div style={{textAlign: "center"}}>
                                <ArrowBarUp color="#010101" size={24}/>
                                <div style={{color: "#010101"}}>Scannez ici</div>    
                            </div>  
                        <br/>   
                    </div>  
                    <div style={{float: "right", width: "60%" }}>  
                        <Image src="drawables/4.png" width="220px" preview={false}/> 
                        <br/> 
                    </div>         
                    <div style={{clear: "both", color: "#010101", borderTop: "1px dashed #010101"}}> 
                        <b>{`${candidat.name}`}</b>
                    </div> 
                    <br/>       
            </div>   
    );
}); 
export default Card;