import React, {forwardRef, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Divider, Descriptions, Row as ARow, Col as ACol, QRCode, Tag, Radio, Alert, Table, Form, Image} from 'antd';
import {EyeFill, EarFill} from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import moment from 'moment';
import Moment from 'react-moment';
import Common from "./includes/Common";
 
const RefDocument = forwardRef(({candidat}, ref) => {   
    const [form] = Form.useForm();
    useEffect(() => { 
    })
    return(        
        <>
        <Container>
            <div ref={ref} id='printable' style={{padding: "15px"}}>   
            <ARow>  
                <ACol span={5}>
                    <Image src="/drawables/mvl.png" width="190px" preview={false}/>
                </ACol>
                <ACol span={16} offset={3}> 
                    <div style={{padding: "8px", borderRadius: "7px", color: "#EEE", background: "#A9675C", clear: "both"}}>
                        <h2><b>FICHE DE REFERENCES</b></h2>  
                        <span>Nº {candidat.candidate_code}</span>  
                    </div>      
                </ACol>
            </ARow>
            <br/>  
            {/*
                <ARow>  
                    <ACol span={6}>       
                        <img src='drawables/mvc.jpeg' style={{width: '90%'}}/>  
                        <br/>
                        <b><Moment date={candidat.conclusion.created_at} format="DD/MM/YYYY H:M"/></b>
                    </ACol>   
                    <ACol span={11} offset={7}>
                        <br/>  
                        <h3><b>CERTIFICAT D'APTITUDE MEDICAL</b></h3>   
                    </ACol>
                </ARow>
            */}
                <ARow gutter={8}>     
                    <ACol span={24}>  
                        <div className="pad cool-radius"> 
                            <p style={{fontSize: "16px"}}>    
                                Je soussigné, <b>Dr Moussa KEITA</b>, Certifie avoir examiné <b>{candidat.name}</b> 
                                <br/><br/>   
                                <Descriptions contentStyle={{background: "#FFF"}} labelStyle={{background: "#EEE"}} bordered column={1} size="small"> 
                                    <Descriptions.Item contentStyle={{fontSize: "26px", fontWeight: "bold", color: "#DC7C47"}} label={<b>CATEGORIE</b>}>{(candidat.category!=0 && candidat.category != "0") && candidat.category}</Descriptions.Item>
                                    <Descriptions.Item label={<b>D. NAISSANCE</b>}><Moment date={candidat.birthdate} format="DD/MM/YYYY"/> {/*(moment(candidat.birthdate).diff(moment(), 'years'))*(-1)*/}</Descriptions.Item> 
                                    <Descriptions.Item label={<b>POSTE DE TRAVAIL</b>}>{candidat.job}</Descriptions.Item>
                                    <Descriptions.Item label={<b>NUMERO</b>}>{candidat.mobile_first}</Descriptions.Item>
                                    <Descriptions.Item label={<b>MATRICULE</b>}>{candidat.matricule}</Descriptions.Item>
                                    <Descriptions.Item label={<b>LIEU DE RESIDENCE</b>}>{candidat.address}</Descriptions.Item>
                                    <Descriptions.Item label={<b>MOTIF</b>}>{candidat.reason==0 && <span>VISITE ANNUELLE</span>} {candidat.reason==1 && <span>PRE-EMBAUCHE</span>} {candidat.reason==2 && <span>PERMIS DE TRAVAIL</span>} {candidat.reason==3 && <span>TRAVAILLEURS JOURNALIERS</span>}</Descriptions.Item>  
                                    <Descriptions.Item label={<b>ENTREPRISE</b>}>{candidat.company.label}</Descriptions.Item>   
                                </Descriptions>
                                <br/> 
                            </p>           
                            <br/><br/>
                            <>  
                                <h4 style={{textAlign: "center"}}><b>Observation:</b></h4>
                                <p>
                                    <b style={{color: "#9D614B"}}>
                                        Merci de contacter le service médical de Medvie pour un avis spécialisé.
                                    </b>
                                </p> 
                            </>
                        
                            <br/>
                                {candidat.conclusion.prevention_tips != null && <Tag type="info" banner message={candidat.conclusion.prevention_tips}/>}
                            <h6 style={{textAlign: "center"}}><b>Conakry, le </b>{candidat.company_id != 31 ? <Moment format="DD/MM/YYYY"/> : <Moment date={candidat.created_at} format="DD/MM/YYYY"/>}</h6> 
                            <br/> 
                        </div>       
                    </ACol>
                </ARow>      
                <ARow>
                    <ACol span={8}>
                        <div style={{textAlign: 'center'}}>
                            <h5><b>Le Médecin du travail</b></h5> 
                            {(candidat.status == 2 || candidat.conclusion.conclusion == 4 || candidat.conclusion == 12) &&
                                <Image src="/drawables/_mtns.png" preview={false} width="320px"/>
                            }
                        </div>
                    </ACol>  
                    <ACol span={8}>
                        <div style={{textAlign: "center", paddingLeft: "85px"}}>
                            <QRCode 
                                errorLevel="H"
                                size={150}
                                value={"https://rio.medvieexpert.com/#/check/"+candidat.id}  
                            />   
                        </div>
                    </ACol>  
                </ARow>
                <Row>
                    <Col style={{float: 'left', width: '46%'}} lg={6} md={6} sm={6}> 
                        
                    </Col>
                    <Col style={{float: 'left', width: '46%'}} className="g-col-6" lg={6} md={6} sm={6}>     
                          
                    </Col>  
                </Row>                   
                <br/><br/><br/><br/><br/>        
                <Alert     
                    type="info"   
                    size="large"  
                    message={<b>N.B.</b>}
                    description={<div>Les candidats reférés sont placés en inaptitude provisoir dans l'attente de resultats supplémentaires<br/><br/><b>Adresse: Prima Center, Commune de Ratoma, Conakry, Rép. de Guinée<br/><b>Tel: +224 621 72 49 21 - E-mail: info@medviegn.com</b></b></div>}/>
                </div>    
            </Container>    
            <br/><br/>  
        </>
    )
})

export default RefDocument;