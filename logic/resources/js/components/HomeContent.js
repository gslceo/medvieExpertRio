import React, {useState} from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Button, Input, List, Avatar, Image} from "antd";
import UserLogin from "./forms/UserLogin";

import {PersonLinesFill, HouseFill, FilePostFill, Activity, Globe2, SaveFill} from 'react-bootstrap-icons'; 


const {Search} = Input;  
const HomeContent = ()=>{
    return( 
        <>
            <div className='login-page-container' style={{margin: "0px 0px"}}>   
                <Container>      
                    <Row>
                        <Col lg={{span: 5}} md={{span: 6}} sm={7}> 
                            <div>
                                <div className='home-right-box'> 
                                    <Image preview={false} src="drawables/mvl.png" width='110px'/> 
                                    <br/>
                                    <UserLogin/>
                                    <div className="hlogo"> 
                                    </div> 
                                </div>
                            </div>
                        </Col>
                        <Col lg={{span: 5, offset: 2}} md={{span: 4, offset: 2}} sm={5} style={{backgroundImage: 'url(drawables/bh.png)', backgroundSize: "100%"}}>  
                                <div>          
                                    
                                </div>         
                        </Col>  
                    </Row>   
                </Container> 
            </div>  
            <br/>
        </>
    );
}
export default HomeContent;