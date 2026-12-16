import React, {useState, useEffect, useRef} from "react"; 
import {Tabs, Descriptions, Tag, Button, Image} from "antd";
import LaboratorySheet from "./LaboratorySheet";
import QuestionSheet from "./QuestionSheet";
import {Container, Row, Col} from "react-bootstrap"; 
import DisplayFile from "./DisplayFile";
import OneFileRecord from "./OneFileRecord";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import DisplayMultiplePage from "./DisplayMultiplePage";
import { Parser } from 'html-to-react';  
import Common from "./includes/Common";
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

const CompleteRecord = ({candidat}) => {
    const ref = useRef(); 
    const tabItems = [ 
        {   
            key: 1, 
            label: <b>LABORATOIRE</b>,
            children:
                <>  
                     {candidat && <LaboratorySheet candidat={candidat}/>}
                </>
        },  
        {
            key: 2,
            label: <b>CONSULTATION</b>, 
            children:   
                <>
                    {(candidat.medecine_questions && candidat.medecine_questions.form_type == 0) && <DisplayMultiplePage pageCount={12} file_url={candidat.medecine_questions.file}/>} 
                    {(candidat.nationality.toLowerCase().indexOf("guin") > -1 && candidat.nationality.split(" ").length == 1) ?
                            <MedForm readOnly={1} formType={candidat.category} candidat={candidat} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                        :
                            <MedFormEn readOnly={1} formType={candidat.category} candidat={candidat} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                    }
                </> 
        },
        {
            key: 3,
            label: <b>IMAGERIE</b>,
            children:
                <>
                    <div>
                        <Container>
                            <Row>
                                <Col lg={6} md={6}>
                                    <div className="infoBox" style={{minHeight: "190px", background: "#E6CFC0"}}>
                                        <h5><b>RESULTAT</b></h5> 
                                        <div style={{padding: "8px"}}> 
                                            {(candidat.im_result && candidat.im_result.result != null && candidat.im_result.result!="" && candidat.im_result.result != "undefined") ? Parser().parse(candidat.im_result.result) : "NA"}
                                        </div>
                                    </div> 
                                </Col>  
                                <Col lg={6} md={6}> 
                                    <div className="infoBox" style={{minHeight: "190px", background: "#CDDFE6"}}>
                                        <h5><b>CONCLUSION</b></h5> 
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
                        </Container>
                    </div> 
                </> 
        },
        { 
            key: 4,
            label: <b>VISION TEST</b>,
            children: 
                <>
                        <Row> 
                            <Col lg={5} md={5}>  
                                <Descriptions column={2} title={<b>INFORMATIONS</b>}
                                    items={[
                                        {
                                            key: 1 ,
                                            label: <b>Binoculaire</b>,
                                            children:  
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.binocular}</span>}
                                                </>
                                        },
                                        {
                                            key: 2 ,
                                            label: <b>Oeil Gauche</b>,   
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.leftsight}</span>}  
                                                </>
                                        },
                                        {
                                            key: 3 ,
                                            label: <b>Oeil droit</b>,
                                            children: 
                                                <>
                                                    {candidat.visio_test && <span>{candidat.visio_test.rightsight}</span>}
                                                </>
                                        },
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
                            </Col>
                            <Col lg={7} md={7}> 
                               {candidat.visio_test && <DisplayFile file_url={candidat.visio_test.attached_file}/>}
                            </Col>
                        </Row>
                </>  
        }, 
        {
            key: 5,
            label: <b>AUDIO TEST</b>,
            children:
                <>  
                        <Row>
                            <Col lg={5} md={5}>
                            {/*<Descriptions column={2} title={<b>INFORMATIONS</b>}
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
                                    ]}/>*/}
                            </Col>  
                            <Col lg={7} md={7}>
                                {candidat.audio_test &&<DisplayFile file_url={candidat.audio_test.attached_file}/>} 
                            </Col>
                        </Row>  
                </>
        }, 
        {
            key: 6,
            label: <b>SPIROMETRIE</b>, 
            children:
                <>
                    {candidat.spirometrie!=null &&
                        <Row>
                            <Col lg={5} md={5}>
                                {candidat.spirometrie && (candidat.spirometrie.status == 0 ? <Tag color="#f50">NON VALIDE</Tag> : <Tag color="#699C4E">VALIDE</Tag>)}
                                <br/><br/>    
                                <h6><b>COMMENTAIRE</b></h6>
                                {(candidat.spirometrie.comment  != null && candidat.spirometrie.comment.length >0) &&
                                    <p>{candidat.spirometrie.comment}</p>  
                                } 
                                {(candidat.spirometrie.comment!=null && (candidat.spirometrie.comment == null || candidat.spirometrie.comment.length >0 || candidat.spirometrie.comment == 'undefined')) &&
                                    <p>Aucun commentaire</p>
                                }
                            </Col>      
                            <Col lg={7} md={7}> 
                                {candidat.spirometrie && <DisplayFile file_url={candidat.spirometrie.file}/>} 
                            </Col>  
                        </Row>   
                    }
                </>  
        },
        {
            key: 7, 
            label: <b>DOSSIER</b>, 
            children:
                <>
                    <ReactToPrint content={() => ref.current}>   
                    <br/>
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button type="primary" onClick={handlePrint}><b>IMPRIMER</b></Button>  
                            )}
                        </PrintContextConsumer> 
                    </ReactToPrint>
                   <OneFileRecord ref={ref} candidat={candidat}/> 
                </> 
        }
    ];
    return(
        <>
            <Tabs items={tabItems} animated/>  
        </>
    );
}
export default CompleteRecord;