import React, {useState} from "react";
import {Container, Row, Col} from "react-bootstrap";   
import {Form, Input, Button, Space, Alert} from "antd";
import {LockFilled} from '@ant-design/icons'; 
import { Spinner } from "react-bootstrap";
import Common from "../../components/includes/Common";
import {useNavigate} from 'react-router-dom';

const AdminLogin = () => {
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [isFormError, setIsFormError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const onFinish = (values) => {
        setIsFormProcessing(true);
        setIsFormError(false); 
        setErrorMessage('');
        let formData = new FormData();
        formData.append('sulogin', values.sulogin);
        formData.append('supassword', values.supassword);
        axios.post(Common.baseApiUrl+'sulogin', formData)
        .then(response => {
            setIsFormProcessing(false); 
            if(response.data.status == 200){ 
                 localStorage.setItem('adminData', JSON.stringify(response.data.admin)) ;
                 navigate('/az/panel');
            }else{
                setIsFormError(true);
                setErrorMessage(response.data.message);
                console.log(response.data.status.toString());
            }
        }).catch(error => {
            setIsFormProcessing(false);
            setIsFormError('Une erreur est survenue')
        });
    }
    return (
        <>
                <Container fluid>
                    <Row>
                        <Col className='az-login-box' lg={4} md={4} sm={5} xs={8}>
                            <div style={{verticalAlign: 'center', padding: '200px 20px'}}> 
                            <h3 style={{textAlign: 'center'}}><LockFilled /></h3>
                            <Form layout="vertical" onFinish={onFinish}>
                                <Form.Item label='Login' name='sulogin' rules={[{ required : true, message: 'Le login est bligatoire'}]}>
                                    <Input />   
                                </Form.Item>
                                <Form.Item label='Mot de passe' name='supassword' rules={[{required: true, message: 'Veuillez entrer le mot de passe'}]}>
                                    <Input.Password />
                                </Form.Item>
                                <Space direction='horizontal'>
                                    <Form.Item name='subm'>
                                        <Button type='primary' htmlType='submit'>Entrer</Button>
                                    </Form.Item> 
                                    {(isFormProcessing) ? <Spinner animation="grow" variant="secondary"/> : <></>}
                                </Space> 
                                <br/> 
                                {(errorMessage.length) ? <Alert banner type='error' message={errorMessage}/> : <></>}
                            </Form>
                            </div> 
                        </Col>  
                        <Col lg={{span : 6, offset: 2}} md={8} sm={7} xs={4}>    
                            <div style={{textAlign: 'center', verticalAlign: 'center', padding: '200px 20px'}}>
                                <div style={{width: '150px'}}>  
                                    <img src='drawables/l14.png' style={{width: '100%'}}/>
                                </div>   
                            </div>
                        </Col>
                    </Row>
                </Container>
        </>
    );
}
export default AdminLogin;