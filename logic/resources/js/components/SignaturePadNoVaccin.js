import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import SignatureCanvas from "react-signature-canvas";
import { Space, Button, Image, Modal , notification } from "antd";
import ReactDOM from "react-dom";
import { CheckCircleFill, XCircle } from "react-bootstrap-icons"; 
import Common from "./includes/Common";

const {confirm} = Modal;

const SignaturePadNoVaccin = ({candidat, handler, form_type, s_im}) => {
    const [signatureImage, setSignatureImage] = useState(candidat.medecine_questions!=null ? candidat.medecine_questions.signaturenv : null);
    const [isDataLoading, setIsDataLoading] = useState(false); 
    const signatureCanvasRef = useRef(null);


    const clearSignature = () => { 
        signatureCanvasRef.current.clear(); 
        setSignatureImage("");
    };
    const saveSignature = () => { 
        setSignatureImage(signatureCanvasRef.current.getTrimmedCanvas().toDataURL('image/png'));
    };
    const sendSignature = () => {
        if(signatureImage=="" || signatureImage ==null) {
            notification.error({message: "Erreur", description: "Singature introuvable"});
            return ;
        }  
        setIsDataLoading(true);
        confirm({
            title: "Confirmez-vous ?",
            content: "L'enregistrement de la signature pour le condidat " + candidat.name, 
            onOk() {  
                let fd = new FormData();
                fd.append("user_id", Common.currentUser.id);
                fd.append("customer_id", candidat.id.toString()); 
                fd.append("signature", signatureImage);
                fd.append("form_type", form_type);
                axios.post(Common.baseApiUrl+"setchecksignaturenv", fd)
                    .then(response => { 
                        if(response.data.status == 200){
                            handler();
                            s_im(signatureImage);
                        }else{
                            notification.error({message: "Erreur!", description: response.data.message});
                        }
                    }).catch(error => {
                        notification.error({message: "Ok!", description: "Une erreur est survenue "+error.toString()});
                    }).finally(() => {
                        setIsDataLoading(false);
                    })
            },
            onCancel(){
                setIsDataLoading(false);
            }
        })
    }
    return (
        <>
            <Container> 
                <Row> 
                    <Col lg={8} md={8} style={{background: "#E7E1D0", padding: "10px", borderRadius: "5px"}}>
                        <SignatureCanvas
                            penColor="#585650"    
                            ref={signatureCanvasRef}
                            canvasProps={{ 
                                width: 500,
                                height: 300, 
                                className: "sigCanvas",
                            }}
                        />
                        <div style={{ textAlign: "center" }}>
                            <Space direction="horizontal">
                                <Button
                                    type="primary"
                                    icon={<CheckCircleFill />}
                                    onClick={saveSignature}
                                >
                                    <b>ENREGISTRER</b>
                                </Button>
                                <Button
                                    type="default"
                                    icon={<XCircle />}
                                    onClick={clearSignature}>
                                    <b>REPRENDRE</b>
                                </Button> 
                            </Space> 
                        </div>
                    </Col>
                    <Col lg={4} md={4}> 
                            <div style={{boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px", padding: "8px"}}>
                                <Space direction="vertical">
                                    <Image src={signatureImage} width="150px"/> 
                                    <br/>
                                    <Button loading={isDataLoading} type="primary" icon={<CheckCircleFill/>} onClick={sendSignature}><b>CONFIRMER</b></Button>
                                </Space>
                            </div>
                                
                    </Col>
                </Row>
            </Container>
        </>
    );
};
export default SignaturePadNoVaccin;
