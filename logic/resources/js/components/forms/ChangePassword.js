import React, {useState,useEffect} from "react";
import {Form, Input, Button, Alert} from 'antd';
import {Container, Col, Row} from 'react-bootstrap';
import Common from "../includes/Common";

const ChangePassword = ({user}) => {
    const [form] = Form.useForm();
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isFormProcessing, setIsFormProcessing] = useState(false); 

    const onFinish = (values) => {
        setIsFormProcessing(true);
        setErrorMessage('');
        setSuccessMessage('');
        axios.post(Common.baseApiUrl+'changeuserpassword', {oldpassword : values.oldpassword, newpassword: values.newpassword, newpassword_confirmation: values.newpassword_confirmation, aid: Common.currentUser.id})
            .then(response => {
                if(response.data.status == 200){
                    setSuccessMessage(response.data.message); 
                }else{
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                setErrorMessage('Une erreur est survenue');
            }).finally(() => {
                setIsFormProcessing(false);
            })
    }

    return(
        <>
            <p>
                 
            </p> 
            <Container> 
                <Row>
                    <Col>
                        {errorMessage.length>0 && <Alert type='error' message={errorMessage} showIcon/>}
                        {successMessage.length>0 && <Alert type='success' message={successMessage} showIcon/>}
                        <br/>
                        <Form form={form} onFinish={onFinish}>
                            <Form.Item name='oldpassword' label='Encien mot de passe' rules={[{required: true, message: 'Ce champ est obligatoire'}]}>
                                <Input.Password/> 
                            </Form.Item>
                            <Form.Item name='newpassword' label='Nouveau mot de passe' rules={[{required: true, message: 'Ce champ est obligatoire'}]}>
                                <Input.Password/> 
                            </Form.Item> 
                            <Form.Item name='newpassword_confirmation' label='Confirmer mot de passe' rules={[{required: true, message: 'Ce champ est obligatoire'}]}>
                                <Input.Password/>  
                            </Form.Item> 
                            <Form.Item>
                                <Button type='primary' loading={isFormProcessing} htmlType='submit'>Changer</Button>
                            </Form.Item>
                        </Form>
                    </Col>
                </Row>
            </Container>
        </>
    );
}
export default ChangePassword;