import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Select, message} from "antd"; 
import Common from "../includes/Common";

const NewService = ({handler}) => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState(''); 
    const [deptOptions, setDeptOptions ] = useState([]);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setIsFormLoading(true);
        setFormError('');
        setFormSuccess('');
        let formData = new FormData();
        formData.append('label', values.label);
        formData.append('department_id', values.department_id);
        axios.post(Common.baseApiUrl+'addservice', formData)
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
        axios.get(Common.baseApiUrl+'getdepartments')
            .then(response => {
                if(response.data.status == 200){
                    response.data.departments.forEach(d => {
                        setDeptOptions(prev => [...prev, {value: d.id, label: d.label}]);
                    });
                    form.setFieldsValue({department_id : deptOptions});
                }
            }).catch(error => {
                message.error({content: 'Une erreur est survenue', delay: 4});
            }).finally(() => { 

            });
    }, []);
    return( 
        <> 
            {formError.length>0 && <Alert type='error' message={formError} showIcon/>}
            {formSuccess.length>0 && <Alert type='success' message={formSuccess} showIcon/>}
            <Form form={form} layout='vertical' onFinish={onFinish}> 
                <Form.Item name='label' label='Nom du service' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name='department_id' label='Departement'>
                    <Select placeholder="Choisir le département" options={deptOptions} rules={[{required: true, message: 'Ce champs est obligatoire'}]}/> 
                </Form.Item> 
                <Form.Item>
                    <Button htmlType="submit" disabled={deptOptions.length==0} loading={isFormLoading} type="primary">Créer</Button>
                </Form.Item>
            </Form> 
        </>
    );
}
export default NewService;