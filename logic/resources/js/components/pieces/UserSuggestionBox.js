import React, {useState} from "react";
import {Form, Input, TextArea, Button} from 'antd';

const UserSuggestionBox = () => {
    return(
        <>
            <h2>Des suggestions ?</h2>
            <h4>Aidez-nous à ameliorer le service</h4>
            <Form layout='vertical'>
                <Form.Item name='name' label='Votre nom'>
                    <Input/>
                </Form.Item>
                <Form.Item name='email' label='E-mail'>
                    <Input/>
                </Form.Item>
                <Form.Item name='phone' label='Téléphone'>
                    <Input/>
                </Form.Item>
                
            </Form>
        </>
    )
}
export default UserSuggestionBox;