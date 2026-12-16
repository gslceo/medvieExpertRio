import React, {useState, useEffect, forwardRef, useRef} from "react";
import {Tabs, Descriptions, Tag, Image, Divider, Card, Space} from "antd";
import LaboratorySheet from "./LaboratorySheet";
import QuestionSheet from "./QuestionSheet"; 
import {Container, Row, Col} from "react-bootstrap"; 
import DisplayFile from "./DisplayFile"; 
import Certificate from "./Certificate";
import DisplayMultiplePage from "./DisplayMultiplePage";
import MedicalReport from "./MedicalReport"; 
import Common from "./includes/Common";
import { Parser } from 'html-to-react'; 
import Moment from "react-moment"; 
import VaccinView from "./VaccinView";
import MedFormVa from "./forms/MedFormVa";
import MedFormPe from "./forms/MedFormPe";
import MedFormJour from "./forms/MedFormJour";
import MedFormFhVa from "./forms/MedFormFhVa";
import MedFormFhPe from "./forms/MedFormFhPe";
import MedFormVaEn from "./forms/MedFormVaEn";
import MedFormPeEn from "./forms/MedFormPeEn";
import SignConsent from "./SignConsent";
import MedForm from "./forms/MedForm"; 
import MedFormEn from "./forms/MedFormEn";
import RefDocument from "./RefDocument";
 
const OneFileRecord = forwardRef(({candidat}, ref) => { 
 
    return(
        <div ref={ref} id='printable'>   
            {(candidat.link == null || candidat.link == "null" || candidat.link.length == 0) &&
                <>
                {(candidat.medecine_questions && (candidat.medecine_questions.file != null && candidat.medecine_questions.file != "null" && candidat.medecine_questions.file != "NULL" && candidat.medecine_questions.file != "Null")) &&  
                    <DisplayMultiplePage pageCount={12} file_url={candidat.medecine_questions.file}/> 
                }
                <section className="consultation-section">
                {candidat.company.protocole == "rio" ?
                    <div>
                            {candidat.category == 'B1' && 
                                <div className="consultation-header">
                                    <img src="/drawables/b1h.png" alt="Header" />
                                </div>
                            } 
                            {candidat.category == 'B2' && 
                                <div className="consultation-header">
                                    <img src="/drawables/b2h.png" alt="Header" />
                                </div>
                            }
                            {candidat.category == 'B3' && 
                                <div className="consultation-header">
                                    <img src="/drawables/b3h.png" alt="Header" />
                                </div>
                            }
                            {candidat.category == 'B4' && 
                                <div className="consultation-header">
                                    <img src="/drawables/b4h.png" alt="Header" />
                                </div>
                            }
                            {candidat.category == 'A1' &&  
                                <div className="consultation-header">
                                    <img src="/drawables/a1h.png" alt="Header" />
                                </div>
                            }
                            {candidat.category == 'A2' && 
                                <div className="consultation-header">
                                    <img src="/drawables/a2h.png" alt="Header" />
                                </div>
                            }
                            {candidat.category == 'B5' && 
                                <div className="consultation-header">
                                    <img src="/drawables/b5h.png" alt="Header" />
                                </div>
                            }
                        </div>
                        :
                        <Image preview={false} src="/drawables/mvl.png" width="220px"/>
                                }
                    {(candidat.medecine_questions != null &&  (candidat.medecine_questions.file == null)) && 
                    <>   
                        <SignConsent candidat={candidat} ro={true} set_sign={() => {}}/>    
                        <br/><br/>   
                        {(candidat.nationality.toLowerCase().indexOf("guin") > -1 && candidat.nationality.split(" ").length == 1) ?
                            <MedForm readOnly={1} formType={11} candidat={candidat} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                            : 
                            <MedFormEn readOnly={1} formType={41} candidat={candidat} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>  
                        }     
                    </>  
                }
                </section>       
                </>
                } 
            <br/> 
            {candidat.conclusion && <DisplayMultiplePage pageCount={1} file_url={candidat.conclusion.file}/>}     
            {(candidat.conclusion && candidat.status == 2 && candidat.nationality.toLowerCase().indexOf("guin") > -1 && candidat.nationality.split(" ").length == 1) && 
                <RefDocument ref={ref} candidat={candidat}/>  
            }     
            <br/>
            {candidat.id_file && <DisplayMultiplePage pageCount={1} file_url={candidat.id_file}/>}      
            <br/>
            {candidat && <LaboratorySheet candidat={candidat}/>} 
            <Container>
                <Row>
                    <Col>
                        <div style={{padding: "12px", background: "#E1E0DF", borderRadius: "3px"}}>
                            <h6 className="light"><b>RESULTATS DE VISIO TEST</b></h6> 
                            <Descriptions 
                                title={<b>ACUITE VISUELLE DE PRES</b>} column={2}
                                    items={[
                                        {
                                            key: 1 , 
                                            label: <b>Binoculaire</b>,
                                            children:  
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.f_binocular}</span>}
                                                </> 
                                        },
                                        { 
                                            key: 2 ,
                                            label: <b>Oeil Gauche</b>,   
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.f_leftsight}</span>}  
                                                </>
                                        },
                                        {
                                            key: 3 ,
                                            label: <b>Oeil droit</b>,
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.f_rightsight}</span>}
                                                </>
                                        }
                                    ]}
                                />
                            <Descriptions 
                                title={<b>ACUITE VISUELLE DE LOIN</b>} column={2}
                                    items={[
                                        {
                                            key: "l"+1 ,
                                            label: <b>Binoculaire</b>,
                                            children:  
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.binocular}</span>}
                                                </> 
                                        },
                                        {
                                            key: "l"+2 ,
                                            label: <b>Oeil Gauche</b>,   
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.leftsight}</span>}  
                                                </>
                                        },
                                        {
                                            key: "l"+3 ,
                                            label: <b>Oeil droit</b>,
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.rightsight}</span>}
                                                </>
                                        }
                                    ]}
                                />
                            <Descriptions 
                                    items={[
                                        {
                                            key: 4 ,
                                            label: <b>VISION DES COULEURS</b>,
                                            children: 
                                                <>
                                                    {candidat.visio_test && (candidat.visio_test.colorseeing == 0 ? <Tag color="#f50">NON VALIDE</Tag> : <Tag color="#699C4E">VALIDE</Tag>)}
                                                </>
                                        },
                                        { 
                                            key: 5 ,
                                            label: <b>TESTE D'EBLOUISSEMENT</b>, 
                                            children: 
                                                <>
                                                    {candidat.visio_test && (candidat.visio_test.blowtest == 0 ? <Tag color="#f50">NON VALIDE</Tag> : <Tag color="#699C4E">VALIDE</Tag>)}
                                                </>
                                        },
                                        {
                                            key: 6 ,
                                            label: <b>CHAMPS PERIPHERIQUES</b>,   
                                            children: 
                                                <>
                                                    {candidat.visio_test && (candidat.visio_test.peripheral == 0 ? <Tag color="#f50">NON VALIDE</Tag> : <Tag color="#699C4E">VALIDE</Tag>)}
                                                </>
                                        },
                                        {
                                            key: 7 ,
                                            label: <b>CONCLUSION</b>,
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.comment}</span>}
                                                </>
                                        },
                                ]}
                                />
                                <br/>
                                {candidat.visio_test && <DisplayMultiplePage pageCount={1} file_url={candidat.visio_test.attached_file}/>}
                        </div>
                    </Col>
                </Row>
            </Container>
            <br/><br/>
            <Container>
                <Row>
                    <Col>
                        <div style={{padding: "12px", background: "#DEE1DC", borderRadius: "3px"}}>
                        <h6 className="light"><b>RESULTATS AUDIO TEST</b></h6> 
                                {/*<Descriptions column={2}
                                    items={[
                                        {
                                            key: 1 ,
                                            label: <b>CA Droit</b>, 
                                            children:    
                                                <>
                                                    <span>{(candidat && candidat.audio_test) && <span>{candidat.audio_test.hcright}</span>}</span>   
                                                </>
                                        }, 
                                        {
                                            key: 2 , 
                                            label: <b>CA Gauche</b>,   
                                            children:  
                                                <>
                                                    <span>{(candidat && candidat.audio_test) && <span>{candidat.audio_test.hcleft}</span>}</span>
                                                </> 
                                        },
                                        {
                                            key: 3 ,
                                            label: <b>Commentaire</b>,
                                            children:  
                                                <> 
                                                    <span>{(candidat && candidat.audio_test) && <span>{candidat.audio_test.comment}</span>}</span>
                                                </>
                                        },
                                    ]}/>  */} 
                                    {candidat.audio_test &&<DisplayMultiplePage pageCount={1} file_url={candidat.audio_test.attached_file}/>} 
                        </div>
                    </Col>
                </Row>
            </Container>
            <br/>
            <Container>
                <Row>
                    <Col>
                        <div style={{padding: "12px", background: "#E1DCE1", borderRadius: "3px"}}>
                                    <h4 className="light"><b>RESULTATS DE SPIROMETRIE</b></h4>
                                    {candidat.spirometrie && (candidat.spirometrie.status == 0 ? <Tag color="#f50">NON VALIDE</Tag> : <Tag color="#699C4E">VALIDE</Tag>)}   
                                    <h6 className="light"><b>COMMENTAIRE</b></h6>
                                    {(candidat.spirometrie && candidat.spirometrie.comment  != null && candidat.spirometrie.comment.length >0) &&
                                        <p>{candidat.spirometrie.comment}</p>   
                                    } 
                                    {(candidat.spirometrie && candidat.spirometrie.comment!=null && (candidat.spirometrie.comment == null || candidat.spirometrie.comment.length  == 0 || candidat.spirometrie.comment == 'undefined')) &&
                                        <p>Aucun commentaire</p>
                                    }
                                    {candidat.spirometrie && <DisplayMultiplePage pageCount={2} file_url={candidat.spirometrie.file}/>} 
                            </div>
                        </Col>
                </Row>
                <br/>
                <Row>
                    <Col>
                        <div style={{padding: "12px", background: "#DCE1DE", borderRadius: "3px"}}>                                   
                                    <h4 className="light"><b>RESULTATS D'ELECTRO-CARDIOGRAMME</b></h4> 
                                    {candidat.ecg && <DisplayMultiplePage pageCount={2} file_url={candidat.ecg.file}/>}   
                                    <h6 className="light"><b>COMMENTAIRE</b></h6>
                                    {(candidat.ecg && candidat.ecg.comment  != null && candidat.ecg.comment.length >0) &&
                                        <p>{Parser().parse(candidat.ecg.comment)}</p>       
                                    } 
                                    {(candidat.ecg && candidat.ecg.comment!=null && (candidat.ecg.comment == null || candidat.ecg.comment.length == 0 || candidat.ecg.comment == 'undefined')) &&
                                        <p>Aucun commentaire</p>
                                    }    
                        </div>
                    </Col> 
                </Row>
                <br/>
                <h4 className="light"><b>RADIOGRAPHIE</b></h4>
                <Row>
                    <Col lg={6} md={6}>
                        <div className="infoBox" style={{minHeight: "190px", background: "#E6CFC0"}}>
                            <h5 className="light"><b>RESULTAT</b></h5> 
                            <div style={{padding: "8px"}}> 
                                {(candidat.im_result && candidat.im_result.result != null && candidat.im_result.result!="" && candidat.im_result.result != "undefined") ? Parser().parse(candidat.im_result.result) : "NA"}
                            </div>
                        </div> 
                    </Col>  
                    <Col lg={6} md={6}> 
                        <div className="infoBox" style={{minHeight: "190px", background: "#CDDFE6"}}>
                            <h5 className="light"><b>CONCLUSION</b></h5> 
                            <div style={{padding: "8px"}}>
                                {(candidat.im_result && candidat.im_result.conclusion != null && candidat.im_result.conclusion!="" && candidat.im_result.conclusion != "undefined") ? Parser().parse(candidat.im_result.conclusion) : "NA"}
                            </div>
                        </div>
                    </Col> 
                </Row>
                <br/><br/>
                <Row>
                    <Col>
                        {(candidat.im_result && candidat.im_result.image_file) && <Image className="framed" src={Common.baseUrl+candidat.im_result.image_file} preview={false} width="100%"/>} 
                        {(candidat.im_result && candidat.im_result.attached_file) && <DisplayMultiplePage pageCount={1} file_url={candidat.im_result.attached_file}/>} 
                    </Col> 
                </Row>                                    
                <Divider/>    
                <Row>
                    <Col>
                        <div>
                            
                        </div>
                    </Col>
                </Row>                    
                <Row>
                    <Col>
                        <h4 className="light"><b>VACCINATION</b></h4>        
                        {candidat.vaccin_process && candidat.vaccin_process.attached_file && <DisplayMultiplePage pageCount={2} file_url={candidat.vaccin_process.attached_file}/>}
                        <br/>
                            <div>
                                {candidat.vaccin_processes.length > 0 ? 
                                    <div>
                                        <Row>
                                            {candidat.vaccin_processes.map(v => 
                                                <Col key={"f"+v.id} lg={4} md={4} sm={6}>
                                                    <Card key={"v"+v.id} title={v.label} variant="borderless" style={{ width: 300 }}>
                                                        <Space>
                                                            {v.unit &&<div><b></b></div>}
                                                            {v.first_dose && <div><b>1ère dose: </b> <Moment date={v.first_dose} format="DD/MM/YYYY"/></div>}
                                                            {v.recall_first && <div><b>Rappel 1: </b><Moment date={v.recall_first} format="DD/MM/YYYY"/></div>}
                                                            {v.recall_second && <div><b>Rappel 2: </b><Moment date={v.recall_second} format="DD/MM/YYYY"/></div>}
                                                            {(v.comment && v.comment.length > 0) &&<div><b>Note: </b> {v.comment}</div>}
                                                        </Space>
                                                    </Card>
                                                </Col>
                                            )} 
                                        </Row>
                                    </div>
                                    :
                                    <div>
                                        <VaccinView vaccin_process={candidat.vaccin_process}/>
                                    </div>
                                }      
                            </div>   
                            <Divider/> 
                    </Col>
                </Row> 
                {candidat.conclusion && <MedicalReport ref={ref} candidat={candidat}/>}
            </Container> 
        </div>   
    ); 
}) 
export default OneFileRecord;