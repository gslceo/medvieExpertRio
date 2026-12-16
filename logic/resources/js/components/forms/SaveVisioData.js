import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider,Radio, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons'; 
import {Container, Col, Row} from "react-bootstrap";

const SaveVisioData = ({candidat, handler}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null); 
    const [form] = Form.useForm(); 

    const props = {
        onRemove: file => {         
          setFile(null);  
        }, 
        beforeUpload: file => {  
          setFile(file);  
          return false; 
        },
        accept: ".pdf",
        maxCount : 1, 
      };

    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id);
        formData.append("customer_id", candidat.id);
        formData.append("comment", values.comment);
        formData.append("attached_file", file);
        formData.append("binocular", values.binocular);
        formData.append("leftsight", values.leftsight);
        formData.append("rightsight", values.rightsight);

        formData.append("f_binocular", values.f_binocular);
        formData.append("f_leftsight", values.f_leftsight);
        formData.append("f_rightsight", values.f_rightsight);  

        formData.append("colorseeing", values.colorseeing);
        formData.append("blowtest", values.blowtest);


        axios.post(Common.baseApiUrl+"setvisiodata", formData)    
            .then(response => { 
                if(response.data.status == 200) {     
                    handler();
                }else{
                    setErrorMessage(response.data.message);  
                }    
            }).catch(error => {  
                    setErrorMessage("Une erreur est survenue"); 
            }).finally(() => {  
                setIsFormProcessing(false);
            }); 
    }
    useEffect(() => {
            if(candidat && candidat.visio_test!=null) {
                form.setFieldsValue({comment: candidat.visio_test.comment, binocular: candidat.visio_test.binocular, leftsight: candidat.visio_test.leftsight, rightsight: candidat.visio_test.rightsight, colorseeing: candidat.visio_test.colorseeing, blowtest: candidat.visio_test.blowtest, peripheral: candidat.visio_test.peripheral }); 
            }else{
                form.setFieldsValue({comment: "", binocular: null, leftsight: null, rightsight: null, colorseeing: null, blowtest: null, peripheral: null }); 
            }
    },[])  
    return( 
        <>   
            <div style={{padding: "20px", background: "#B7693F", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                Sauvegarder les donnés du Visio teste pour le candidat <b>{candidat.name}</b>   
            </div>
            <br/>
              <Form form={form} layout='vertical' onFinish={onFinish}> 
                {errorMessage.length>0 &&
                    <Form.Item>
                        <Alert type="error" message={errorMessage} banner/>
                    </Form.Item>
                } 
                <h6>ACUITE VISUELLE DE PRES</h6>
                <Container>
                    <Row>
                        <Col lg={4} md={4}>   
                                <Form.Item name='f_binocular' label="binoculaire ?">
                                    <InputNumber addonAfter='/10'/>      
                                </Form.Item> 
                        </Col> 
                        <Col lg={4} md={4}> 
                                <Form.Item name='f_leftsight' label="Oeil Gauche ?">
                                    <InputNumber addonAfter='/10'/>  
                                </Form.Item>
                        </Col>
                        <Col lg={4} md={4}> 
                                <Form.Item name='f_rightsight' label="Oeil droit ?">
                                    <InputNumber addonAfter='/10'/>  
                                </Form.Item>  
                        </Col>
                    </Row>   
                </Container>
                <Divider/>
                <h6>ACUITE VISUELLE DE LOIN</h6>
                <Container>
                    <Row>
                        <Col lg={4} md={4}>   
                                <Form.Item name='binocular' label="binoculaire ?">
                                    <InputNumber addonAfter='/10'/>      
                                </Form.Item> 
                        </Col> 
                        <Col lg={4} md={4}> 
                                <Form.Item name='leftsight' label="Oeil Gauche ?">
                                    <InputNumber addonAfter='/10'/>  
                                </Form.Item>
                        </Col>
                        <Col lg={4} md={4}> 
                                <Form.Item name='rightsight' label="Oeil droit ?">
                                    <InputNumber addonAfter='/10'/>  
                                </Form.Item>  
                        </Col>
                    </Row>   
                </Container>
                <Divider/>
                
                <h6>VISION DES COULEURS</h6>
                <Form.Item name='colorseeing'>
                    <Radio.Group optionType="button" buttonStyle="solid" options={[{label: 'VALIDE', value: 1}, {label : 'NON VALIDE', value:0}]}/>
                </Form.Item>
                <Divider/>

                <h6>TESTE D'EBLOUISSEMENT</h6>
                <Form.Item name='blowtest'>
                    <Radio.Group optionType="button" buttonStyle="solid" options={[{label: 'VALIDE', value: 1}, {label : 'NON VALIDE', value:0}]}/>
                </Form.Item>
                <Divider/>

                <h6>CHAMPS PERIPHERIQUE</h6>
                <Form.Item name='peripheral'>
                    <Radio.Group optionType="button" buttonStyle="solid" options={[{label: 'VALIDE', value: 1}, {label : 'NON VALIDE', value:0}]}/>
                </Form.Item>  
                <Divider/>
                <Form.Item>
                        <Upload {...props}> 
                            <Button type="primary" icon={<UploadIcon size={20} />}><b>JOINDRE UN FICHIER</b></Button> 
                        </Upload> 
                </Form.Item>
                <Form.Item name="comment" label="Commentaire">
                    <Input.TextArea  autoSize={{minRows: 9, maxRows: 12}}/>
                </Form.Item>  
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SaveVisioData; 