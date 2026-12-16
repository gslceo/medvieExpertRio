import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Descriptions, Select, message} from 'antd';
import {Spinner} from 'react-bootstrap'; 
import Common from "../includes/Common";
import {Container, Row, Col} from "react-bootstrap";

const {TextArea} = Input;
const EditConsultation = ({check, handler}) => { 
    const [formLoading, setFormLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');  
    const [successMessage, setSuccessMessage] = useState('');
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [bilanOptions, setBilanOptions] = useState([]);
    const [serviceTree, setServiceTree] = useState([]);
    const [medicalExamId, setMedicalExamId] = useState(null);
 
    const [form] = Form.useForm();

    const onFinish = (values) => { 
        setErrorMessage(''); 
        setSuccessMessage('');
        setFormLoading(true);
        let formData = new FormData();
        formData.append('plaintes', values.plaintes);
        formData.append("id", check.id);
        formData.append('resume', values.resume);
        formData.append("conclusion", values.conclusion);  
        formData.append("traitement", values.traitement);    
        formData.append("customer_id", check.customer.id);

        axios.post(Common.baseApiUrl+'editmedicalcheck', formData) 
        .then(response => {
            setFormLoading(false);
            if(response.data.status == 200){  
                setSuccessMessage('La consultation à été modifiée');
                handler();  
            }else{ 
                setErrorMessage(response.data.message); 
            }
        }).catch(error => { 
            message.error({
                content: "Une erreur est survenue", 
                delay: 4,
            })
            setFormLoading(false);
        });
    }
    useEffect( () => {
        form.setFieldsValue({
            plaintes: check.plaintes,
            resume : check.resume,
            traitement: check.traitement,
            conclusion: check.conclusion,
        }) 
    },[]);
    return(
        <>
            {check!=null ?
                <>
                    <Container>
                        <Row> 
                            <Col lg={7} md={7}>
                                <Form form={form} layout='vertical' onFinish={onFinish}> 
                                    <Form.Item name='plaintes' rules={[{required: true, message: 'Ce champ est obligatoire'}]} label='Plainte'>
                                        <TextArea autoSize/> 
                                    </Form.Item> 
                                    <Form.Item name='resume' label="Resumé examen clinique / para clinique">
                                        <TextArea autoSize/> 
                                    </Form.Item> 
                                    <Form.Item name='traitement' label='Traitement en cours'>
                                        <TextArea autoSize/>
                                    </Form.Item> 
                                    <Form.Item name='conclusion' label="Conclusion">
                                        <TextArea autoSize/>    
                                    </Form.Item>   
                                    <Form.Item> 
                                        <Button  loading={formLoading} type='primary' htmlType='submit'>Sauvegarder</Button>
                                    </Form.Item> 
                                    {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
                                    {successMessage.length!=0 && <Alert message={successMessage} type='success' banner/>}
                                </Form> 
                            </Col>
                            <Col lg={5} md={5}> 
                                <Descriptions labelStyle={{background: '#FCD013'}} contentStyle={{background: '#FCD013'}} column={1} bordered> 
                                    <Descriptions.Item label="Nom">{check.customer.lastname}</Descriptions.Item>
                                    <Descriptions.Item label="Prénom">{check.customer.firstname}</Descriptions.Item>
                                    <Descriptions.Item label="Profession">{check.customer.job}</Descriptions.Item>
                                </Descriptions> 
                                <br/>
                            </Col>
                        </Row>
                    </Container>
                </> 
                :
                <p>Une erreur est survenue</p>
            }
        </>
    );
}
export default EditConsultation;