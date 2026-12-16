import React, {useState, useEffect} from "react";
import {List, Typography, Alert} from 'antd';

const Receipt = ({options, serviceTree, company=null}) => {
    const [rdata, setRdata] = useState([]);
    const [itemsArray, setItemsArray] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);

    useEffect(() => {
        const optArray = options.toString().split(",");
        serviceTree.forEach(d => {
            d.services.forEach(s => {
                optArray.forEach(o => {
                    s.medical_items.forEach(i => { 
                            if(i.id.toString()==o.toString()) {
                                setRdata(prev => [...prev, i.label + " - "+i.base_price.toLocaleString('fr') + " GNF"]);
                                setTotalAmount(prev => prev + i.base_price);
                            }    
                    });          
            })
        })
        });
        if(company!=null) {
            setTotalAmount(prev => prev*(100 - company.rate)*0.01)
        }
    },[]);
    return(
        <>
            <List
                header={<div>Actes / Examens facturés</div>}
                footer={<b>{"TOTAL (GNF) " +totalAmount.toLocaleString('fr')}</b>}
                bordered
                dataSource={rdata}
                renderItem={(item) => ( 
                    <List.Item>
                    <Typography.Text mark>{item}</Typography.Text>
                    </List.Item>
                )} 
                />
                <br/><br/>
            {company!=null && <Alert type="warning" banner message={"Prise en charge de "+company.rate.toString()+"% par "+company.label}/>}
        </> 
    );
}
export default Receipt;