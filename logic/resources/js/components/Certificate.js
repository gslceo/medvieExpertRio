import React, {forwardRef, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Divider, Descriptions, Row as ARow, Col as ACol, QRCode, Tag, Radio, Alert, Table, Form, Image} from 'antd';
import {EyeFill, EarFill} from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import moment from 'moment';
import Moment from 'react-moment';
import Common from "./includes/Common";
 
const Certificate = forwardRef(({candidat}, ref) => {     
    const [form] = Form.useForm();
    useEffect(() => { 
        if(candidat.conclusion)
            form.setFieldsValue({ 
                conclusion: parseInt(candidat.conclusion.conclusion),
            })  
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
                    <div style={{padding: "8px", borderRadius: "7px", color: "#EEE", background: "#168794", clear: "both"}}>
                        <h2><b>CERTIFICAT MEDICAL D'APTITUDE</b></h2>  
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
                                    <Descriptions.Item label={<b>MOTIF</b>}>{candidat.reason==0 && <span>VISITE ANNUELLE</span>} {candidat.reason==1 && <span>PRE-EMBAUCHE</span>} {candidat.reason==4 && <span>VISITE SEMESTRIELLE</span>} {candidat.reason==2 && <span>PERMIS DE TRAVAIL</span>} {candidat.reason==3 && <span>TRAVAILLEURS JOURNALIERS</span>}</Descriptions.Item>  
                                    <Descriptions.Item label={<b>DATE DE VISITE</b>}><Moment date={candidat.created_at} format="DD/MM/YYYY"/></Descriptions.Item>
                                    <Descriptions.Item label={<b>ENTREPRISE</b>}>{candidat.company.label}</Descriptions.Item>   
                                </Descriptions>
                                <br/> 
                            </p>           
                            <b>Et le déclare :</b>  
                            <br/><br/> 
                        <div style={{width: "530px"}}>  
                        <Form form={form}>
                            <Form.Item name="conclusion">
                                {(candidat.reason == 1 || candidat.reason == 3) && 
                                    <Radio.Group defaultValue={parseInt(candidat.conclusion.conclusion)} size="large">  
                                        {candidat.conclusion.conclusion==8 && <Radio disabled={candidat.conclusion.conclusion!=8} checked={candidat.conclusion.conclusion == 8} value={8}><b>Apte au poste de travail sollicité</b></Radio>}
                                        {candidat.conclusion.conclusion==10 && <Radio disabled={candidat.conclusion.conclusion!=10} checked={candidat.conclusion.conclusion == 10} value={10}><b>Apte au poste de travail sollicité avec restriction</b></Radio>}
                                        {candidat.conclusion.conclusion==11 && <Radio disabled={candidat.conclusion.conclusion!=11} checked={candidat.conclusion.conclusion == 11} value={11}><b>Apte au poste sollicité sous reserve d'une consultation</b></Radio>}
                                        {candidat.conclusion.conclusion==12 && <Radio disabled={candidat.conclusion.conclusion!=12} checked={candidat.conclusion.conclusion == 12} value={12}><b>Inapte temporaire au poste de travail sollicité</b></Radio>}
                                        {candidat.conclusion.conclusion==13 && <Radio disabled={candidat.conclusion.conclusion!=13} checked={candidat.conclusion.conclusion == 13} value={13}><b>Inapte définitif au poste de travail sollicité avec reclassement</b></Radio>}
                                        {candidat.conclusion.conclusion==14 && <Radio disabled={candidat.conclusion.conclusion!=14} checked={candidat.conclusion.conclusion == 14} value={14}><b>Inapte définitif</b></Radio>}   
                                    </Radio.Group>  
                                } 
                                {(candidat.reason == 0 || candidat.reason == 2) &&     
                                    <Radio.Group defaultValue={parseInt(candidat.conclusion.conclusion)} size="large">    
                                        {candidat.conclusion.conclusion==1 && <Radio disabled={candidat.conclusion.conclusion!=1} checked={candidat.conclusion.conclusion == 1} value={1}><b>Apte au poste de travail occupé</b></Radio>}
                                        {candidat.conclusion.conclusion==3 && <Radio disabled={candidat.conclusion.conclusion!=3} checked={candidat.conclusion.conclusion == 3} value={3}><b>Apte au poste de travail occupé avec restriction</b></Radio>}
                                        {candidat.conclusion.conclusion==7 && <Radio disabled={candidat.conclusion.conclusion!=7} checked={candidat.conclusion.conclusion == 7} value={7}><b>Apte au poste occupé sous reserve d'une consultation</b></Radio>}
                                        {candidat.conclusion.conclusion==4 && <Radio disabled={candidat.conclusion.conclusion!=4} checked={true}     value={4}><b>Inapte temporaire au poste de travail occupé</b></Radio>}
                                        {candidat.conclusion.conclusion==5 && <Radio disabled={candidat.conclusion.conclusion!=5} checked={candidat.conclusion.conclusion == 5} value={5}><b>Inapte définitif au poste de travail occupé avec reclassement</b></Radio>}
                                        {candidat.conclusion.conclusion==6 && <Radio disabled={candidat.conclusion.conclusion!=6} checked={candidat.conclusion.conclusion == 6} value={6}><b>Inapte définitif</b></Radio>}  
                                    </Radio.Group>     
                                }          
                            </Form.Item>       
                        </Form>      
                        </div> 
                            <br/>      
                            <>  
                                <h4 style={{textAlign: "center"}}><b>Observation:</b></h4>
                                <p>
                                {candidat.conclusion.comment}
                                </p> 
                            </>
                            <br/> 
                                {candidat.conclusion.prevention_tips != null && <Tag type="info" banner message={candidat.conclusion.prevention_tips}/>}
                                {(candidat.conclusion && candidat.conclusion.validated_at) &&
                                        <h6 style={{textAlign: "center"}}><b>Conakry, le </b>{candidat.company_id != 31 ? <Moment date={candidat.conclusion.validated_at} format="DD/MM/YYYY"/> : <Moment date={candidat.conclusion.validated_at} format="DD/MM/YYYY"/>}</h6> 
                                    }   
                            <br/>   
                        </div>        
                    </ACol>
                </ARow>      
                <ARow>
                    <ACol span={8}>
                        <div style={{textAlign: 'center'}}>
                            <h5><b>Le Médecin du travail</b></h5>
                            {candidat.status == 1 &&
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
                    <ACol span={8}>
                        <div style={{textAlign: 'center'}}>    
                            <h5><b>Le Directeur General</b></h5>
                            <h5><b>MEDVIE</b></h5>       
                            {candidat.status == 1 &&
                                <Image src="/drawables/dsign1.png" preview={false} width="290px"/>
                            }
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
                {candidat.reason == "" &&
                <Alert     
                    type="info"   
                    size="small"  
                    message={<b>Ce certificat est valide pour une année au maximum*, à partir de la date de délivrance</b>}
                    description={<div>Si des personnes ont cessés leurs activités et qu'elles sont (ou ne sont) atteintes ou sont porteuses d'une maladie pendant l'exercice de leur travail, elles ne peuvent reprendre leurs activités qu'après avoir obtenu un nouveau certificat<br/><br/><b>Adresse: Prima Center, Commune de Ratoma, Conakry, Rép. de Guinée<br/><b>Tel: +224 621 72 49 21 - E-mail: info@medviegn.com</b></b></div>}/>
                }
                {(candidat.reason != "3" || candidat.reason != 3) &&
                <Alert     
                    type="info"   
                    size="small"  
                    message={<b>Ce certificat est valide pour une année au maximum*, à partir de la date de délivrance</b>}
                    description={<div>Si des personnes ont cessés leurs activités et qu'elles sont (ou ne sont) atteintes ou sont porteuses d'une maladie pendant l'exercice de leur travail, elles ne peuvent reprendre leurs activités qu'après avoir obtenu un nouveau certificat<br/><br/><b>Adresse: Prima Center, Commune de Ratoma, Conakry, Rép. de Guinée<br/><b>Tel: +224 621 72 49 21 - E-mail: info@medviegn.com</b></b></div>}/>
                }
                {(candidat.reason == "3" || candidat.reason == 3)&&
                    <Alert      
                        type="info"     
                        size="small"   
                        message={<b>Ce certificat est valide pour une durée de quatorze jours au maximum*, à partir de la date de délivrance</b>} 
                        description={<div>Si des personnes ont cessés leurs activités et qu'elles sont (ou ne sont) atteintes ou sont porteuses d'une maladie pendant l'exercice de leur travail, elles ne peuvent reprendre leurs activités qu'après avoir obtenu un nouveau certificat<br/><br/><b>Adresse: Prima Center, Commune de Ratoma, Conakry, Rép. de Guinée<br/><b>Tel: +224 621 72 49 21 - E-mail: info@medviegn.com</b></b></div>}/>
                }
                </div>    
            </Container>    
            <br/><br/>  
        </>
    )
})

export default Certificate;