import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Select, message, Upload} from "antd"; 
import Common from "../includes/Common";
import {Upload as UpIc} from "react-bootstrap-icons";

const AddEmployee = ({handler}) => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState(''); 
    const [formSuccess, setFormSuccess] = useState(''); 
    const [deptOptions, setDeptOptions ] = useState([]); 
    const [form] = Form.useForm();
    const [file, setFile] = useState(null);


    const props = {
        onRemove: file => {         
          setFile(null);  
        }, 
        beforeUpload: file => {   
          setFile(file);  
          return false; 
        }, 
        accept: ".png,.jpg,.jpeg",
        maxCount : 1,
      };

    const onFinish = (values) => {
        setIsFormLoading(true);
        setFormError('');
        setFormSuccess(''); 
        let formData = new FormData();
        formData.append('firstname', values.firstname);
        formData.append('lastname', values.lastname); 
        formData.append('mobile', values.mobile);
        formData.append('matricule', values.matricule);  
        formData.append('email', values.email);
        formData.append("job", values.job);
        formData.append('department_id', values.department_id);  
        formData.append('user_id', Common.currentUser.id);
        formData.append("photo", file);

        axios.post(Common.baseApiUrl+'createemployee', formData)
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
                    <Select placeholder="Choisir le département" options={deptOptions} rules={[{required: true, message: 'Ce champs est obligatoire'}]}/> 
                </Form.Item> 
                <Form.Item name='matricule' label='Matricule' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                        <Input/>
                </Form.Item> 
                <fieldset>
                    <legend>INFORMATIONS PERSONNELLES</legend>
                        <Form.Item name='firstname' label='Prénom' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/>
                        </Form.Item>
                        <Form.Item name='lastname' label='Nom' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/> 
                        </Form.Item>
                        <Form.Item name='job' label='Poste' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/> 
                        </Form.Item>
                        <Form.Item name='mobile' label='Téléphone' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                            <Input/> 
                        </Form.Item>
                        <Form.Item name='email' label='E-mail'>
                            <Input/>   
                        </Form.Item>  
                </fieldset> 
                <fieldset>
                    <legend>PHOTO</legend>
                        <Form.Item>
                            <Upload {...props}> 
                                <Button type="primary" icon={<UpIc size={20} />}><b>JOINDRE UNE PHOTO</b></Button> 
                            </Upload>  
                        </Form.Item>
                </fieldset>
                <Form.Item>
                    <Button htmlType="submit" disabled={deptOptions.length==0} loading={isFormLoading} type="primary"><b>CREER</b></Button>
                </Form.Item>
            </Form> 
        </>
    );
}
export default AddEmployee;   