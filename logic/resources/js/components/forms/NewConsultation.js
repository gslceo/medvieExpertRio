import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Descriptions, Select, message} from 'antd';
import {Spinner} from 'react-bootstrap'; 
import Common from "../includes/Common";
import {Container, Row, Col} from "react-bootstrap";

const {TextArea} = Input;
const NewConsultation = ({patient=null, queueId = null, queueData = null, handler}) => {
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
        formData.append('resume', values.resume);
        formData.append("conclusion", values.conclusion);  
        formData.append("traitement", values.traitement);  
        formData.append("queue_id", queueId); 
        formData.append("uid", Common.currentUser.id);   
        formData.append("customer_id", patient.id);
        formData.append("medical_item_id", medicalExamId);

        axios.post(Common.baseApiUrl+'setmedicalcheck', formData)
        .then(response => {
            setFormLoading(false);
            if(response.data.status == 200){  
                setSuccessMessage('La consultation à été créée');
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
        queueData.forEach(qd => {
            qd.queue_item_elements.forEach(item => {
                setMedicalExamId(item.id);  
            });
        }) 
        axios.get(Common.baseApiUrl+'getservicetree')
            .then(response => {
                if(response.data.status == 200){ 
                    response.data.services.forEach(d => {
                        d.services.forEach(s => {
                            let ar = s.medical_items.filter(e => e.label != 'CONSULTATIONS');
                            ar.forEach(m => {
                               setBilanOptions(prev => [...prev, {label: m.label, value: m.id }]); 
                            })
                            form.setFieldsValue({bilan: bilanOptions});
                        })        
                    });
                }
            }).catch(error => {
                message.error({content: 'Une erreur est survenue', delay: 4});
            }).finally(() => { 

            });
            form.setFieldsValue({
                plaintes: '',
                resume: '',
                conclusion: '',
                traitement: '',
            }) 
    },[]);
    return(
        <>
            {patient!=null ?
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
                                        <Button disabled={bilanOptions.length==0}  loading={formLoading} type='primary' htmlType='submit'>Sauvegarder</Button>
                                    </Form.Item> 
                                    {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
                                    {successMessage.length!=0 && <Alert message={successMessage} type='success' banner/>}
                                </Form> 
                            </Col>
                            <Col lg={5} md={5}> 
                                <Descriptions labelStyle={{background: '#FCD013'}} contentStyle={{background: '#FCD013'}} column={1} bordered> 
                                    <Descriptions.Item label="Nom">{patient.lastname}</Descriptions.Item>
                                    <Descriptions.Item label="Prénom">{patient.firstname}</Descriptions.Item>
                                    <Descriptions.Item label="Profession">{patient.job}</Descriptions.Item>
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
export default NewConsultation;