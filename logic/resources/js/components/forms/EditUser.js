import React, {useState, useEffect} from "react";
import {Form, Input, Alert, Spin, Button, Select, Space, Divider} from 'antd';
import { Container, Row, Col } from "react-bootstrap";
import Common from "../includes/Common";

const {Option} = Select;

const EditUser = ({user,handleUpdate}) => {
    const  [form] = Form.useForm();
    const [isFormPrecessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [companyList, setCompanyList] = useState([{value: 0, label: "Aucune"}]); 


    const onFinish = (values) => {  
        setIsFormProcessing(true);
        setErrorMessage('');
        setSuccessMessage('');
        let formData = new FormData();
        formData.append('firstname', values.firstname);
        formData.append('lastname', values.lastname);
        formData.append("company_id", values.company_id); 
        formData.append('role', values.role); 
        formData.append('password', values.password); 
        formData.append('id', user.id); 
        

        axios.post(Common.baseApiUrl+'edituser/'+Common.currentUser.id, formData)
            .then(response => {  
                setIsFormProcessing(false);
                if(response.data.status == 200) {
                    setSuccessMessage(response.data.message); 
                    handleUpdate();
                }else{
                    setErrorMessage(response.data.message);     
                }
            }).catch(error => {
                setIsFormProcessing(false);  
                setErrorMessage('Une erreur est survenue '+error.toString());
            });
    }
    useEffect(() => {
        form.setFieldsValue({
            role: 1,
            company_id: companyList[0].value
        });
    }, []);
    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status==200){
                    setCompanyList([]);
                    response.data.companyList.forEach(c => {
                        setCompanyList(prev => [...prev, {value: c.id, label: c.label}]);
                    });

                }else{ 
                    message.error({content: 'Une erreur est survenue', delay: 4});
                } 
            }).catch(error => {  
                message.error({content: 'Une erreur est survenue', delay: 4}); 
            }).finally(() => {    
                setIsDataLoading(false);
            });  
            form.setFieldsValue({
                role: user.role,
                company_id: user.company_id,
                firstname: user.firstname,
                lastname: user.lastname,
                mobile: user.mobile,
            });
    },[]);
    return(
        <>
            {errorMessage.length!=0 && <Alert type='error' message={errorMessage} showIcon/>}
            {successMessage.length !=0 && <Alert type='success' message={successMessage} showIcon/>}
            <Form form={form} layout='vertical' onFinish={onFinish}> 
                <Row>
                    <Col lg={4} md={6}>
                        <Form.Item name="role" label='Role'>
                            <Select defaultValue={1}>  
                                <Option value={1}>Accueil</Option>
                                <Option value={2}>Loboratoire (saisie)</Option>
                                <Option value={21}>Loboratoire (validation)</Option>  
                                <Option value={3}>Medecin</Option>      
                                <Option value={31}>Medecin (Validant)</Option>     
                                <Option value={4}>VISIO</Option>    
                                <Option value={5}>Audio</Option> 
                                <Option value={6}>Exploration</Option> 
                                <Option value={8}>Radiographie</Option>  
                                <Option value={7}>Partenaire</Option> 
                                <Option value={10}>Sécrétaire Médical</Option>
                                <Option value={102}>Comptabilite</Option>  
                                <Option value={101}>Administrateur</Option>  
                            </Select>
                        </Form.Item> 
                    </Col>
                    <Col lg={8} md={6}>
                        <Form.Item label="Société" name="company_id" rules={[{required: true, message: "Champ obligatoire"}]}>
                            <Select options={companyList}/> 
                        </Form.Item>  
                    </Col>
                </Row> 
                <Row>
                    <Col lg={6} md={6} sm={6}>
                        <Form.Item name='firstname' label='Prénom' rules={[{required: true, message: 'Ce champ est obligatoire'}]}>
                            <Input/>
                        </Form.Item> 
                    </Col> 
                    <Col lg={6} md={6} sm={6}>
                        <Form.Item name='lastname' label='Nom' rules={[{required: true, message: 'Ce champ est obligatoire'}]}>
                            <Input/>
                        </Form.Item> 
                    </Col>
                </Row>
                <Divider/>
                <Row>
                    <Col lg={6} md={6} sm={6}>
                        <Form.Item name='mobile' label='Téléphone (Login)' rules={[{required: true, message: 'Ce champ est obligatoire'}]}>
                            <Input disabled={true}/> 
                        </Form.Item>
                    </Col>  
                </Row> 
                <Space direction='horizontal'> 
                    <Form.Item>
                        <Button disabled={isDataLoading} loading={isFormPrecessing} htmlType='submit' type='primary'><b>SAUVEGARDER</b></Button>
                    </Form.Item>
                </Space>
            </Form> 
        </> 
    );
}
export default EditUser; 