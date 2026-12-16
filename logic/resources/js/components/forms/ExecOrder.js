import React, {useState} from "react";
import { Form, Input, DatePicker, Select } from "antd";

const {Option} = Select;

const ExecOrder = () => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const onFinish = (values) => {
    }
    return(
        <>
            <Form      
                layout='vertical'       
                onFinish={onFinish}>  
                <Form.Item 
                    name='firstname' label='Prénom' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                        <Input/> 
                </Form.Item>
                <Form.Item 
                    name='lastname' label='Nom' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                        <Input/>
                </Form.Item>
                <Form.Item 
                    name='job' label='Profession' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                        <Input/>
                </Form.Item>
                <Form.Item 
                    name='mobile' label='Téléphone' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                        <Input/>
                </Form.Item> 
                <Form.Item name='birthdate' label='Date de naissance' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                    <DatePicker/>
                </Form.Item> 
                <Form.Item name='paymentmethod' label='Catégorie' rules={[{required: true, message: 'Choisir le moyen de paiement'}]}>
                    <Select  showSearch defaultValue={1} options={pmOptions}/>
                </Form.Item>
                <Space direction='horizontal'>   
                    <Form.Item name='submit'>
                        <Button loading={isFormLoading} disabled={pmOptions.length==0} htmlType='submit' type='default'>Sauvegarder</Button>
                    </Form.Item> 
                </Space> 
            </Form>
        </>
    );
}
export default ExecOrder;