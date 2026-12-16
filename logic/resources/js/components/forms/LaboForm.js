import React, {useState, useEffect} from "react";
import { Form, Input, Button, Alert, Spin, Select, Divider, Space} from "antd";
import {Eyedropper} from 'react-bootstrap-icons';
import Common from "../includes/Common";

const {Option} = Select;

const LaboForm = ({handler, customer}) => {
    const [isFormProcessing, setIsFormProcessing] = useState(false); 
    const [successMessage, setSuccessMessage] = useState(''); 
    const [errorMessage, setErrorMessage] = useState('');

    const [form] = Form.useForm();

    const onFinish = (values) => { 
        setIsFormProcessing(true);
        setSuccessMessage('');
        setErrorMessage('');
        axios.post(Common.baseApiUrl+'setlaboresult', {group: values.group, rhesus: values.rhesus, user_id: Common.currentUser.id, customer_id: customer.id.toString() })
            .then(response => {
                setIsFormProcessing(false);
                if(response.data.status==200){
                    setSuccessMessage(response.data.message);
                    handler(); 
                }else{
                    setErrorMessage(response.data.message); 
                }
            }).catch(error => {
                setIsFormProcessing(false);
                setErrorMessage('Une erreur est survenue');
            });
    }
    useEffect(()=> {   
        form.setFieldsValue({ 
            group: 'A',  
            rhesus: '+',
        }) 
    },[])
    return(
        <>
            <div className="cool-radius">
                <br/>
                <h5><Eyedropper size={30}/>LABORATOIRE</h5>
                {successMessage.length>0 && <Alert type='success' message={successMessage}/>}
                {errorMessage.length>0 && <Alert type='error' message={errorMessage}/>} 
                <Divider/>  
                <Form form={form} onFinish={onFinish} layout='horizontal'>
                    <Form.Item name='group' label='Groupe Sanguin' rules={[{required: true, message: ' Veuillez remplir le groupe sanguin'}]}>
                        <Select>
                            <Option value='A'>A</Option>  
                            <Option value='B'>B</Option> 
                            <Option value='AB'>AB</Option>  
                            <Option value='O'>O</Option> 
                        </Select>
                    </Form.Item>
                    <Form.Item name='rhesus' label='Facteur rhésus' rules={[{required: true, message: ' Veuillez remplir le facteur rhesus'}]}>
                        <Select>  
                            <Option value='+'>Positif</Option>   
                            <Option value='-'>Négatif</Option> 
                        </Select>     
                    </Form.Item>
                    <Space direction='horizontal'>
                        <Form.Item>
                            <Button type='primary' htmlType='submit'>Envoyer</Button>     
                        </Form.Item> 
                        {isFormProcessing && <Spin/>}
                    </Space> 
                </Form>
            </div>
        </>
    );
}
export default LaboForm;