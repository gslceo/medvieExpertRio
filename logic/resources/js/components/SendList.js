import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Space, Select,Drawer, Descriptions, Input, Form, Modal, notification, DatePicker, Alert, Tag} from 'antd';
import {Table} from 'react-bootstrap';
import DisplayMultiplePage from "./DisplayMultiplePage";
import Common from "../components/includes/Common"; 
import Moment from "react-moment";  
  
const SendList = () => {
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [showCertificate, setShowCertificate] = useState(false);
    const ref = useRef();

    
    const loadData = () => {
        setIsDataLoading(true);
        axios.get(`${Common.baseApiUrl}gettosendlist/${Common.currentUser.id}`)
            .then(response => {  
                setCustomers(response.data.customers); 
            }).catch(error => {  
                message.error({content: "Une erreur est survenue", delay: 4}); 
            }).finally(() => {
                setIsDataLoading(false); 
            });  
    }
    useEffect(() => { 
        loadData();  
    }, []) 
    return( 
        <>
            <Container>
                <Row>
                    <Col lg={12} md={12}>
                    <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                <th>TYPE</th> 
                                <th>CODE</th>
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead> 
                            <tbody> 
                                {customers.map(c =>
                                        <tr key={c.id}>  
                                            <td>{c.candidate_code}</td> 
                                            <td>{c.category!="0" && c.category}</td>  
                                            <td>{c.name}</td>  
                                            <td>{c.company.label}</td> 
                                            <td>
                                                <Space direction="horizontal"> 
                                                    <Button type="primary" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b>VOIR LE CERTIFICAT</b></Button> 
                                                </Space>   
                                            </td> 
                                        </tr>
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>}  
                    </Col>
                </Row>
            </Container>  
            {currentCustomer &&
            <>
                <Drawer   
                open={showCertificate}    
                title=<b>CERTIFICAT D'APTITUDE</b> 
                width="90%"  
                onClose={() => {setShowCertificate(false);}}
                extra={[]}  
                destroyOnClose>  
                    {currentCustomer.conclusion && <DisplayMultiplePage pageCount={1} file_url={currentCustomer.conclusion.file}/>}     
                </Drawer>     
            </>
            } 
        </> 
    );
}
export default SendList;