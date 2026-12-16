import React, {useState, useEffect}  from "react";
import {Row, Col, Descriptions, Divider} from 'antd'; 

const CrDisplay = ({check}) => { 
    return (
        <div style={{padding: '28px'}}>   
            <Row gutter={16}> 
                <Col span={18}>
                    <div className="cr-wrapper">      
                        <Row gutter={16}>
                            <Col className="gutter-row" span={4}> 
                                <img src="/drawables/cap.png"/>   
                            </Col> 
                            <Col className="gutter-row" span={10}>    
                                <h4 style={{textAlign: "center", marginTop: '40px'}}><b>COMPTE RENDU MEDICAL</b></h4>
                            </Col>    
                        </Row>  
                        <Row gutter={16}> 
                            <Col span={18}>
                                <div className="cool-radius" style={{background : '#FCD013'}}>  
                                    {check &&   
                                        <Descriptions column={2}> 
                                            <Descriptions.Item labelStyle={{fontWeight: 'Bold'}} span={2} contentStyle={{fontWeight: 'Bold'}} label="ID PATIENT">{check.customer.idnumber}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Prénom</b>}>{check.customer.firstname}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Nom</b>}>{check.customer.lastname}</Descriptions.Item> 
                                            <Descriptions.Item label={<b>Tel.</b>}>{check.customer.mobile.slice(3)}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Genre</b>}>{check.customer.gender == 'F' ? "Femme" : "Homme"}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Date de naissance</b>}>{check.customer.birthdate}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Profession</b>}>{check.customer.job}</Descriptions.Item>
                                        </Descriptions>      
                                    }
                                </div> 
                                <Divider/>
                                {check && 
                                        <Descriptions column={1} borderdred>
                                            <Descriptions.Item label={<b>Plaintes</b>}>{check.plaintes}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Observation</b>}>{check.resume}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Bilans</b>}></Descriptions.Item> 
                                            <Descriptions.Item label={<b>Traitement</b>}>{check.traitement}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Conclusion</b>}>{check.conclusion}</Descriptions.Item>
                                        </Descriptions>
                                    }
                            </Col>
                        </Row>
                    </div> 
                </Col>
            </Row> 
        </div>
    );
} 
export default CrDisplay;