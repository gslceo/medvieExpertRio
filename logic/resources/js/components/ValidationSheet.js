import React, {forwardRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Divider, Descriptions, Row as ARow, Col as ACol} from 'antd';
import {EyeFill, EarFill} from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import moment from 'moment';
 
const ValidationSheet = forwardRef(({customer}, ref) => {
    return(   
        <>
            <Container>
            <div ref={ref} id='printable'> 
                <ARow>
                    <ACol span={6}>  
                        <img src='drawables/mvc.jpeg' style={{width: '90%'}}/>  
                    </ACol> 
                    <ACol span={8} offset={10}>
                        <br/> 
                        <h5>FICHE DE VALIDATION</h5>    
                    </ACol>
                </ARow>
            <br/>
                <ARow gutter={8}> 
                    <ACol span={12}>  
                        <div className="pad cool-radius" style={{background: '#EEE', padding: '10px'}}> 
                                <Descriptions column={2} title="Informations personnelles">  
                                    <Descriptions.Item span={2} label="RNC">{customer.rnc}</Descriptions.Item>
                                    <Descriptions.Item label="Prénom">{customer.firstname}</Descriptions.Item>  
                                    <Descriptions.Item label="Nom">{customer.lastname}</Descriptions.Item>    
                                    <Descriptions.Item span={2} label="Téléphone">{customer.mobile}</Descriptions.Item>    
                                    <Descriptions.Item label="Date de naissance">{customer.medecine_questions==null? '--' : moment(customer.medecine_questions.bday).format('DD/MM/YYYY')}</Descriptions.Item>
                                </Descriptions>     
                        </div>    
                    </ACol>
                    <ACol span={12}>      
                            <div className="pad cool-radius" style={{background: '#EEE', padding: '10px'}}>    
                                <ARow>     
                                    <ACol span={18}>     
                                        <Descriptions labelStyle={{fontWeight: 'bold', fontSize: '18px'}} contentStyle={{fontWeight: 'bold', fontSize: '16px'}} title='Données groupage'>
                                            <Descriptions.Item label='Groupe'>{customer.laboresult.group}</Descriptions.Item>  
                                            <Descriptions.Item label='Rhesus'>{customer.laboresult.rhesus}</Descriptions.Item>  
                                        </Descriptions>         
                                    </ACol>      
                                    <ACol span={4}>        
                                        <h1 style={{fontSize: '58px'}}>{customer.laboresult=!null ? customer.laboresult.group+ ''+customer.laboresult.rhesus : '--'}</h1>  
                                    </ACol> 
                                </ARow> 
                            </div>  
                        <div className="pad cool-radius" style={{background: '#EEE', padding: '10px'}}>
                            <Descriptions labelStyle={{fontWeight: 'bold', fontSize: '16px'}} contentStyle={{fontWeight: 'bold', fontSize: '14px'}} title='Paramètres vitaux'>  
                                <Descriptions.Item label='Pouls'>{(customer.medecine_questions==null) ? '--' : customer.medecine_questions.pulse}</Descriptions.Item>
                                <Descriptions.Item label='TA'>{(customer.medecine_questions==null) ? '--' : customer.medecine_questions.systole+'/'+customer.medecine_questions.diastole+' mmHg'}</Descriptions.Item>
                                <Descriptions.Item label='Poids'>{(customer.medecine_questions==null) ? '--' : customer.medecine_questions.poids+' Kg'}</Descriptions.Item> 
                            </Descriptions>              
                        </div>
                    </ACol>
                </ARow>   
                <Divider/>  
                <Row>
                    <Col> 
                        <h5><EarFill size={24}/> AUDIO-TEST</h5>     
                        <Descriptions title='Capacités auditives'>   
                            <Descriptions.Item label='CA Droite'>{(customer.audioresult==null ? '--' : customer.audioresult.hcright)}</Descriptions.Item> 
                            <Descriptions.Item label='CA Gauche'>{(customer.audioresult==null ? '--' : customer.audioresult.hcleft)}</Descriptions.Item> 
                        </Descriptions> 
                    </Col>
                </Row>
                <Divider/>    
                <Row> 
                    <Col> 
                        <h5><EyeFill size={24}/> VISIO-TEST</h5>      
                        <Descriptions title='Accuité visuelle de loin'> 
                            <Descriptions.Item label='Binoculaire'>{(customer.optaresult==null ? '--' : customer.optaresult.binocular + '/10')}</Descriptions.Item> 
                            <Descriptions.Item label='Oeil droit'>{(customer.optaresult==null ? '--' : customer.optaresult.rightsight + '/10')}</Descriptions.Item> 
                            <Descriptions.Item label='Oeil gauche'>{(customer.optaresult==null ? '--' : customer.optaresult.leftsight + '/10')}</Descriptions.Item> 
                            <Descriptions.Item span={3} label='Conclusion'> 
                                {customer.optaresult==null && '--'} 
                                {(customer.optaresult!=null && customer.optaresult.conclusion==0) && 'INAPTE'}
                                {(customer.optaresult!=null && customer.optaresult.conclusion==1) && 'APTE SANS CORRECTION'}  
                                {(customer.optaresult!=null && customer.optaresult.conclusion==2) && 'APTE AVEC CORRECTION'} 
                            </Descriptions.Item>    
                        </Descriptions> 
                    </Col>
                </Row>
                <br/><br/>
                <br/><br/>
                <Row>
                    <Col style={{float: 'left', width: '46%'}} lg={6} md={6} sm={6}> 
                        <div style={{textAlign: 'center'}}>
                            <h5>Le Medecin validant</h5>
                        </div>
                    </Col>
                    <Col style={{float: 'left', width: '46%'}} className="g-col-6" lg={6} md={6} sm={6}>    
                        <div style={{textAlign: 'center'}}>   
                            <h5>Le Candidat</h5>  
                        </div>  
                    </Col>  
                </Row>
                <br/><br/><br/><br/><br/>  
                </div>  
            </Container>
            <br/><br/>
        </>
    )
})

export default ValidationSheet;