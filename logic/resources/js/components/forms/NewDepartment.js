import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Select, message} from "antd"; 
import Common from "../includes/Common";

const NewDepartment = ({handler}) => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState(''); 
    const [userOptions, setUserOptions ] = useState([]);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setIsFormLoading(true);
        setFormError('');
        setFormSuccess('');
        let formData = new FormData();
        formData.append('label', values.label);
        formData.append('user_id', values.user_id);
        axios.post(Common.baseApiUrl+'adddepartment', formData)
            .then(response => {  
                if(response.data.status == 200){ 
                    setFormSuccess('Opération réussie');
                    handler(); 
                }else {   
                    setFormError(response.data.message);
                } 
            }).catch(error => {
                setFormError('Une erreur est survenue');
            }).finally(() => {
                setIsFormLoading(false);
            });  
    }
    useEffect(() => {
        axios.get(Common.baseApiUrl+"getplatformusers/"+Common.currentUser.id) 
            .then(response => {
                 if(response.data.status == 200){ 
                    response.data.users.forEach( u => {
                        setUserOptions(prev => [...prev, {label: u.firstname+" "+u.lastname, value: u.id}]);
                        form.setFieldsValue({user_id: userOptions}); 
                    });
                 }
            }).catch(error => {
                message.error({ content: 'Une erreur est survenue', delay: 5});
            });
    }, []);
    return(
        <> 
            {formError.length>0 && <Alert type='error' message={formError} showIcon/>}
            {formSuccess.length>0 && <Alert type='success' message={formSuccess} showIcon/>}
            <Form form={form} layout='vertical' onFinish={onFinish}>
                <Form.Item name='label' label='Nom département' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input/> 
                </Form.Item> 
                <Form.Item name='user_id' label='Personne responsable'>
                    <Select options={userOptions} placeholder="Choisir un responsable"/>
                </Form.Item>        
                <Form.Item> 
                    <Button disabled={userOptions.length==0} loading={isFormLoading} htmlType="submit" type="primary">Créer</Button>
                </Form.Item> 
            </Form> 
        </>
    );
}
export default NewDepartment;