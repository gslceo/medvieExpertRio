import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Select, message} from "antd"; 
import Common from "../includes/Common";

const EditEmployee = ({handler, employee}) => {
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
        formData.append('id', employee.id.toString());   
        formData.append('firstname', values.firstname);
        formData.append('lastname', values.lastname); 
        formData.append('mobile', values.mobile);
        formData.append('email', values.email);
        formData.append('department_id', values.department_id); 
        formData.append('user_id', Common.currentUser.id);

        axios.post(Common.baseApiUrl+'editemployee', formData)
            .then(response => { 
                if(response.data.status == 200){ 
                    setFormSuccess('Opération réussie'); 
                    handler();
                }else {  
                    setFormError(response.data.message);  
                }   
            }).catch(error => {
                setFormError('Une erreur est survenue '+error.toString());
            }).finally(() => {
                setIsFormLoading(false);  
            });
    }
    useEffect(() => {
        form.setFieldsValue({
            firstname: employee.firstname,
            lastname: employee.lastname,
            mobile: employee.mobile,
            email: employee.email,
            department_id: parseInt(employee.department_id),  
        });
        axios.get(Common.baseApiUrl+'getdepartments')
            .then(response => {
                if(response.data.status == 200){
                    setDeptOptions([]);
                    response.data.departments.forEach(d => {
                        setDeptOptions(prev => [...prev, {value: d.id, label: d.label}]);
                    });
                    if(employee!=null)
                        form.setFieldsValue({department_id: parseInt(employee.department_id)});
                }
            }).catch(error => {  
                message.error({content: 'Une erreur est survenue', delay: 4});
            }).finally(() => {  
 
            });
    }, []);
    return( 
        <> 
            <Form form={form} layout='vertical' onFinish={onFinish}> 
                {formError.length>0 && 
                    <Form.Item>
                        <Alert type='error' message={formError} showIcon/>
                    </Form.Item>
                }
                {formSuccess.length>0 && 
                    <Form.Item> 
                        <Alert type='success' message={formSuccess} showIcon/>
                    </Form.Item>
                }
                <Form.Item name='department_id' label='Departement'> 
                    <Select placeholder="Choisir le département" 
                        options={deptOptions} 
                        rules={[{required: true, message: 'Ce champs est obligatoire'}]}
                        /> 
                </Form.Item> 
                <fieldset>
                    <legend>INFORMATIONS PERSONNELLES</legend>
                        <Form.Item name='firstname' label='Prénom' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/>
                        </Form.Item> 
                        <Form.Item name='lastname' label='Nom' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/> 
                        </Form.Item>
                        <Form.Item name='mobile' label='Téléphone' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/> 
                        </Form.Item>
                        <Form.Item name='email' label='E-mail'>
                            <Input/>   
                        </Form.Item>  
                </fieldset> 
                <Form.Item>
                    <Button htmlType="submit" disabled={deptOptions.length==0} loading={isFormLoading} type="primary"><b>SAUVEGARDER</b></Button>
                </Form.Item>
            </Form>  
        </>
    );
}
export default EditEmployee;   