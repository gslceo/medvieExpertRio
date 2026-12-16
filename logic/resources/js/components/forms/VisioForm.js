import React, {useState, useEffect} from "react";
import {Form, Input, Radio, InputNumber, Alert, Button, Divider} from 'antd';
import {Container, Row, Col} from 'react-bootstrap';
import Common from "../includes/Common";

const VisioForm = ({candidat, handler}) => {  
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState(''); 

    const onFinish = (values) => {
        setIsFormProcessing(true);
        axios.post(Common.baseApiUrl+'processvisio', {binocular: values.binocular, leftsight: values.leftsight, rightsight : values.rightsight, colorseeing: values.colorseeing, blowtest: values.blowtest, conclusion: values.conclusion, aid: Common.currentUser.id, cid: candidat.id})
            .then(response => { 
                if(response.data.status == 200){   
                    handler();  
                }else{
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                    setErrorMessage('Une erreur est survenue')
            }).finally(() => { 
                setIsFormProcessing(false);
            });
    } 

    return(
        <>
            <div className="pad cool-radius" style={{background: '#E82E44', padding: '10px'}}>   
                                        <p>
                                            <b>RNC : </b>{candidat.rnc}<br/> 
                                            <b>Prénom: </b>{candidat.firstname}<br/>  
                                            <b>Nom: </b>{candidat.lastname}<br/>
                                            <b>Téléphone: </b>{candidat.mobile}<br/>
                                        </p>
                                    </div>
            <Form layout='vertical' onFinish={onFinish}>  
                <br/>   
                {errorMessage.length>0 && <Alert type='error' message={errorMessage} showIcon/>}
                <br/>
                <h6>ACUITE VISUELLE DE LOIN</h6>
                <Container>
                    <Row>
                        <Col lg={4} md={4}>  
                                <Form.Item name='binocular' label="binoculaire ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                    <InputNumber addonAfter='/10'/>      
                                </Form.Item> 
                        </Col> 
                        <Col lg={4} md={4}> 
                                <Form.Item name='leftsight' label="Oeil Gauche ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                    <InputNumber addonAfter='/10'/>
                                </Form.Item>
                        </Col>
                        <Col lg={4} md={4}> 
                                <Form.Item name='rightsight' label="Oeil droit ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                    <InputNumber addonAfter='/10'/>  
                                </Form.Item>  
                        </Col>
                    </Row>  
                </Container>
                <Divider/>
                
                <h6>VISION DES COULEURS</h6>
                <Form.Item name='colorseeing' rules={[{required: true, message: 'Champs obligatoire'}]}>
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

                <h6>CONCLUSION</h6>
                <Form.Item name='conclusion' rules={[{required: true, message: 'Champs obligatoire'}]}> 
                    <Radio.Group optionType="button" buttonStyle="solid" options={[{label: 'APTE SANS CORRECTION', value: 1}, {label : 'APTE AVEC CORRECTION', value:2}, {label: 'INAPTE', value: 0}]}/>
                </Form.Item>      
                <Form.Item>    
                    <Button loading={isFormProcessing} type='primary' htmlType='submit'>Sauvegarder</Button>  
                </Form.Item>   
                <Divider/>    
            </Form>    
        </>
    );
}
export default VisioForm;  