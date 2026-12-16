import React, {forwardRef, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Divider, Descriptions, Row as ARow, Col as ACol, Tag, Radio, Alert, Table, Form} from 'antd';
import {EyeFill, EarFill} from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import moment from 'moment';
import Moment from 'react-moment';
import Common from "./includes/Common";
 
const MedicalReport = forwardRef(({candidat}, ref) => {   
    //console.log(JSON.stringify(customer));     
    const [form] = Form.useForm();
    useEffect(() => { 
        form.setFieldsValue({
            conclusion: candidat.conclusion.conclusion,
        })
    })
    return(   
        <>
        <Container>
            <div ref={ref} id='printable'> 
            <ARow>
                <ACol span={4}>       
                        <img src='drawables/mvc.jpeg' style={{width: '90%'}}/>  
                    </ACol> 
                <ACol span={16} offset={4}> 
                    <div style={{padding: "8px", color: "#EEE", background: "#168794", clear: "both"}}>
                        <h2><b>SYNTHESE MEDICALE DE LA VISITE</b></h2>  
                        <span>Nº RP{candidat.candidate_code}</span> 
                    </div>    
                </ACol>    
            </ARow>
                <ARow gutter={8}>     
                    <ACol span={24}>  
                        <div className="pad cool-radius"> 
                            <p style={{fontSize: "16px"}}>   
                                <br/><br/>  
                                <Descriptions title={<b>INFOS PATIENT</b>} bordered column={1} size="small">
                                    <Descriptions.Item label={<b>NOM COMPLET</b>}>{candidat.name}</Descriptions.Item>
                                    <Descriptions.Item label={<b>ÂGE</b>}>{(moment(candidat.birthdate).diff(moment(), 'years'))*(-1)} ans. </Descriptions.Item> 
                                    <Descriptions.Item label={<b>POSTE DE TRAVAIL</b>}>{candidat.job}</Descriptions.Item>
                                    <Descriptions.Item label={<b>MATRICULE</b>}>{candidat.matricule}</Descriptions.Item>
                                    <Descriptions.Item label={<b>LIEU DE RESIDENCE</b>}>{candidat.address}</Descriptions.Item>
                                    <Descriptions.Item label={<b>ENTREPRISE</b>}>{candidat.company.label}</Descriptions.Item>  
                                </Descriptions> 
                                <br/>
                            </p>
                            <p>
                                <h6><b style={{fontWeight: "bolder"}}>ETAT GENERAL</b></h6>  
                                {candidat.conclusion.mr_general_state}  
                            </p>
                            <Divider/>  
                            {candidat.medecine_questions!=null &&
                                <Descriptions title={<b>CONSTANTES</b>} bordered column={2} size="small">
                                    <Descriptions.Item label={<b>Poids</b>}>{candidat.medecine_questions.weight} Kg</Descriptions.Item> 
                                    <Descriptions.Item label={<b>Tension</b>}>{candidat.medecine_questions.arterial_pressure} mmHg</Descriptions.Item>
                                    <Descriptions.Item label={<b>TAILLE</b>}>{candidat.medecine_questions.height} cm</Descriptions.Item>
                                    <Descriptions.Item label={<b>FREQ. CARDIAQUE</b>}>{candidat.medecine_questions.cardiac_frequency} pouls/min</Descriptions.Item>
                                    <Descriptions.Item label={<b>FREQ. RESPIRATOIRE</b>}>{candidat.medecine_questions.breathe_frequency} Cycle/min</Descriptions.Item>  
                                    <Descriptions.Item label={<b>TEMPERATURE</b>}>{candidat.medecine_questions.temperature} °C</Descriptions.Item>  
                                </Descriptions>   
                            }
                            <br/> 
                            {candidat.visio_test!=null &&
                                <Descriptions title={<b>VISIO TEST</b>} bordered column={2} size="small">  
                                        <Descriptions.Item label={<b>BINOCULAIRE (VISION DE PRES)</b>}>{candidat.visio_test.f_binocular} </Descriptions.Item> 
                                        <Descriptions.Item label={<b>BINOCULAIRE (VISION DE LOIN)</b>}>{candidat.visio_test.binocular} </Descriptions.Item> 
                                        <Descriptions.Item label={<b>DROIT (VISION DE PRES)</b>}>{candidat.visio_test.f_rightsight}</Descriptions.Item>
                                        <Descriptions.Item label={<b>DROIT (VISION DE LOIN)</b>}>{candidat.visio_test.rightsight}</Descriptions.Item>
                                        <Descriptions.Item label={<b>GAUCHE (VISION DE PRES)</b>}>{candidat.visio_test.f_leftsight}</Descriptions.Item>
                                        <Descriptions.Item label={<b>GAUCHE (VISION DE LOIN)</b>}>{candidat.visio_test.leftsight}</Descriptions.Item> 
                                </Descriptions>   
                            } 
                            <br/>  
                            {candidat.audio_test !=null && 
                                <Descriptions title={<b>AUDIO TESTE</b>} bordered column={2} size="small">   
                                    <Descriptions.Item label={<b>CA GAUCHE</b>}>{candidat.audio_test.hcleft} </Descriptions.Item> 
                                    <Descriptions.Item label={<b>CA DROIT</b>}>{candidat.audio_test.hcright}</Descriptions.Item>
                                </Descriptions>     
                            }     
                            <br/>
                            {candidat.spirometrie !=null && 
                                <Descriptions title={<b>SPIROMETRIE</b>} bordered column={2} size="small">  
                                    <Descriptions.Item label={<b>ETAT</b>}>{candidat.spirometrie.status == 0 ? "ANORMAL" : "NORMAL" } </Descriptions.Item> 
                                </Descriptions>       
                            }   
                            <br/>     
                            <>
                                <p>  
                                    {candidat.conclusion.mr_conclusion != null && <Alert type="info" banner message={<b>CONCLUSION</b>} showIcon={false} description={candidat.conclusion.mr_conclusion}/>}  
                                </p> 
                            </>
                        
                            <br/>
                                <Alert type="info" banner message={<b>RECOMMANDATION</b>} showIcon={false} description={(candidat.conclusion.mr_recommandation != null && candidat.conclusion.mr_recommandation!="undefined" && candidat.conclusion.mr_recommandation!="null") && <b>{candidat.conclusion.mr_recommandation}</b>}/>
                            <br/> 
                            <h6 style={{textAlign: "center"}}><b>Conakry, le </b><Moment date={candidat.conclusion.created_at} format="DD/MM/YYYY"/></h6>        
                            <br/>
                        </div>       
                    </ACol>
                </ARow>      
                <ARow> 
                    <ACol span={8}> 
                        <div style={{textAlign: 'center'}}>
                            <h5><b>Le Médecin</b></h5> 
                        </div>
                    </ACol> 
                    <ACol span={8}>
                        
                    </ACol> 
                    <ACol span={8}>
                        
                    </ACol>
                </ARow>
                <Row>
                    <Col style={{float: 'left', width: '46%'}} lg={6} md={6} sm={6}> 
                        
                    </Col>
                    <Col style={{float: 'left', width: '46%'}} className="g-col-6" lg={6} md={6} sm={6}>     
                          
                    </Col>  
                </Row>  
                <br/><br/><br/> 
                <Alert   
                    type="info"  
                    message={<b></b>}
                    description={<div><br/><b>Adresse: Prima Center, Commune de Ratoma, Conakry, Rép. de Guinée<br/><b>Tel: +224 621 72 49 21 - E-mail: info@medviegn.com</b></b></div>}/>
                </div>     
            </Container> 
            <br/><br/>
        </> 
    )
})

export default MedicalReport;