import React, {useState} from "react";
import {Descriptions} from 'antd'; 

const DisplayRecord = ({record}) => {
    return(  
        <Descriptions labelStyle={{fontWeight: 'bolder'}} column={2} size='small' title={'Details bilan B'+record.id.toString()}>
            <Descriptions.Item span={2} label='Date'>{new Date(record.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}</Descriptions.Item>
            <Descriptions.Item span={2} label='Hemato'>{record.hemato}</Descriptions.Item>
            <Descriptions.Item label='Biochimie'>{record.biochimie}</Descriptions.Item>
            <Descriptions.Item span={2} label='Serologie'>{record.serologie}</Descriptions.Item>
            <Descriptions.Item label='Ecbu'>{record.ecbu}</Descriptions.Item>
            <Descriptions.Item span={2} label='Buccodentaire'>{record.buccodentaire}</Descriptions.Item>
            <Descriptions.Item label='Glycemie'>{record.glycemie}</Descriptions.Item>
            <Descriptions.Item label='Pression arterielle'>{record.tension}</Descriptions.Item>
            <Descriptions.Item span={2} label='Electro-cardiogramme'>{record.electrocardiogramme}</Descriptions.Item>
            <Descriptions.Item span={2} label='Echographie'>{record.echo}</Descriptions.Item>
            <Descriptions.Item span={2} label='Radiographie'>{record.radio}</Descriptions.Item>
            <Descriptions.Item span={2} label='Scaner'>{record.scaner}</Descriptions.Item>
            <Descriptions.Item span={2} label='Conclusion'>{record.conclusion}</Descriptions.Item>
        </Descriptions>       
    ); 
}
export default DisplayRecord;