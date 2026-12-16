import React, {useState, useEffect, useRef} from "react";
import {Row, Container, Col, Table} from 'react-bootstrap'; 
import {Statistic, Divider, Skeleton, Form, Button, DatePicker, Space, Drawer, Alert} from 'antd'; 
import Common from "../components/includes/Common";
import CustomerTable from '../components/CustomerTable';
import {WalletFill, Cash, CreditCardFill, PersonFill, HouseFill} from 'react-bootstrap-icons';
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import ValidationSheet from "../components/ValidationSheet";
 
const {RangePicker} = DatePicker;

const Reports = () => {

    const ref = useRef();
    const [customers, setCustomers] = useState([]);
    const [monthCustomers, setMonthCustomers] = useState([]);
    const [isDayDataLoading, setIsDayDataLoading] = useState(false);
    const [isMonthDataLoading, setIsMonthDataLoading] = useState(false);
    const [isDataDraweVisible, setIsDataDrawerVisible] = useState(false); 
    const [searchCustomers, setSearchCustomers] = useState([]); 
    const [isSearchDataLoading, setIsSearchDataLoading] = useState(false); 
    const [searchResponseMessage, setSearchResponseMessage] = useState('');
    const [agentsSales, setAgentsSales] = useState([]); 
    const [isSheetDisplayed, setIsSheetDisplayed] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);


    const today = new Date();    
    const date = today.getDate()+'/'+(today.getMonth()+1)+'/'+today.getFullYear();

    const onSearchFinish = (values) => {
        setSearchCustomers([]);
        setIsDataDrawerVisible(true);
        setIsSearchDataLoading(true); 
        setSearchResponseMessage('');
        axios.post(Common.baseApiUrl+'searchcustomersdata/'+Common.currentUser.id, {from : values.moment[0]._d, to: values.moment[1]._d})
            .then(response => {  
                setIsSearchDataLoading(false);  
                if(response.data.status == 200){
                    setSearchCustomers(response.data.customers);  
                }else{ 
                    setSearchResponseMessage(response.data.message);
                }
            }).catch(error => {
                setIsSearchDataLoading(false);     
                setSearchResponseMessage('Une erreur est survenue');
            }); 
    }
    const handleSheetDisplay = (c) => {
        setSelectedCustomer(c);
        setIsSheetDisplayed(true); 
    }  

    useEffect(()=> {
        setIsDayDataLoading(true);
        axios.get(Common.baseApiUrl+'getcurrentdaycustomers/'+Common.currentUser.id.toString())
            .then(response => {
                setIsDayDataLoading(false);
                if(response.data.status == 200)  
                    setCustomers(response.data.customers);         
            }).catch(error => {       
                setIsDayDataLoading(false);
            });
        axios.get(Common.baseApiUrl+'getcurrentmonthcustomers/'+Common.currentUser.id.toString())
        .then(response => { 
            setIsMonthDataLoading(false); 
            if(response.data.status == 200) 
                setMonthCustomers(response.data.customers);         
        }).catch(error => {
            setIsMonthDataLoading(false);
        }); 
        axios.get(Common.baseApiUrl+'getcustomersbyagent/'+Common.currentUser.id)
            .then(response => {
                if(response.data.status == 200) { 
                    setAgentsSales(response.data.agentcustomers);
                }
            }).catch(error => {   
            });
    },[]);
    return(
        <>
            <Drawer
                title='Données'
                open={isDataDraweVisible}
                onClose={()=> {setIsDataDrawerVisible(false)}}
                width='95%'
                destroyOnClose={false}>  
                    <div className="cool-radius">
                        {isSearchDataLoading && <Skeleton active={true}/>}
                        {searchResponseMessage.length!=0 && <Alert type='error' message={searchResponseMessage}/>} 
                        <br/> 
                        {searchCustomers.length>0 &&
                            <> 
                                <Row>
                                    <Col lg={6} md={6} sm={6}>
                                        <Row>
                                            <Col lg={12} md={12} sm={12}>
                                                <Statistic title="Total clients" value={searchCustomers.length.toLocaleString('Fr')} prefix={<PersonFill/>} />
                                            </Col>
                                            <Col lg={12} md={12} sm={12}>   
                                                <Statistic title="Total Encaissement" suffix='GNF' value={(searchCustomers.length*200000).toLocaleString('Fr')} prefix={<Cash />} />
                                            </Col>        
                                        </Row>   
                                    </Col>
                                    <Col lg={6} md={6} sm={6}>
                                        
                                    </Col>       
                                </Row>  
                                <br/>   
                                <CustomerTable customers={searchCustomers} sheetDisplayHandler={handleSheetDisplay} table='stable'/>  
                            </>
                        }
                    </div>
                    <Drawer
                        title='Données'
                        open={isSheetDisplayed}
                        onClose={()=> {setIsSheetDisplayed(false)}}
                        width='80%' 
                        destroyOnClose={false}>      
                        <ValidationSheet ref={ref} customer={selectedCustomer}/>
                    </Drawer> 
            </Drawer>
            <Container>
                <Row>
                    <Col lg={10} md={10}>
                        <div className="white-bg cool-radius">
                            <Form layout='horizontal' onFinish={onSearchFinish}> 
                                <Space direction='horizontal'> 
                                    <Form.Item name='moment' rules={[{required: true, message: 'Veuillez choisir une période'}]}>
                                        <RangePicker showTime/>
                                    </Form.Item>
                                    <Form.Item rules={[{required: true, message: 'send'}]}>
                                        <Button htmlType='submit' type='primary'>Chercher</Button>
                                    </Form.Item>    
                                </Space> 
                            </Form> 
                        </div>
                    </Col>
                </Row> 
                <Row>
                    <Col lg={10} md={10}>
                        <div className="white-bg">
                            <h5>RAPPORTS PAR CAISSIERE</h5> 
                            <span>{'Aujourdhui '+date}</span>  
                            <Divider/>    
                            <Table responsive>
                                <thead>
                                    <tr> 
                                        <th>Prénom</th>
                                        <th>Nom</th>
                                        <th>Login</th>
                                        <th>Reçu CASH</th>
                                        <th>Reçu TPE</th>
                                        <th>Reçu OM</th>
                                        <th>Total Reçu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {agentsSales.map(a => 
                                        <tr key={a.id}>
                                            <td>{a.firstname}</td> 
                                            <td>{a.lastname}</td>
                                            <td>{a.mobile.slice(3)}</td>
                                            
                                            <td>{(a.customers.length*200000).toLocaleString('Fr')}</td>
                                        </tr>   
                                    )}
                                </tbody>
                            </Table>
                        </div>    
                    </Col>
                </Row> 
                <br/>   
                <Row>
                    <Col lg={5} md={5}>
                        <div className="white-bg">
                            <h5>JOURNEE EN COURS</h5> 
                            <span>{'Aujourdhui '+date}</span>  
                            <Divider/> 
                            {!isDayDataLoading ?  
                            <> 
                             <Row>
                                 <Col lg={12} md={12} sm={12}>
                                    <Statistic title="Total clients" value={customers.length.toLocaleString('Fr')} prefix={<PersonFill/>} />
                                 </Col>
                                 <Col lg={12} md={12} sm={12}>    
                                    <Statistic title="Total Encaissements" suffix='GNF' value={(customers.length*200000).toLocaleString('Fr')} prefix={<Cash />} />
                                 </Col>        
                             </Row>    
                             </>
                             : 
                             <Skeleton active={true}/>
                            }    
                        </div>
                    </Col>
                    <Col lg={5} md={5}>
                        <div className="white-bg">
                            <h5>MOIS EN COURS</h5>
                            <span>{'Ce mois '+ (today.getMonth()+1)+'/'+today.getFullYear()}</span>   
                            <Divider/> 
                            {!isMonthDataLoading ?  
                            <>
                                <Row>
                                    <Col lg={12} md={12} sm={12}>
                                        <Statistic title="Total clients" value={monthCustomers.length.toLocaleString('Fr')} prefix={<PersonFill/>} />
                                    </Col>
                                    <Col lg={12} md={12} sm={12}>   
                                        <Statistic title="Total Encaissements" suffix='GNF' value={(monthCustomers.length*200000).toLocaleString('Fr')} prefix={<Cash />} />
                                    </Col>          
                                </Row>    
                             </>
                             :
                             <Skeleton active={true}/>
                            }
                        </div>
                    </Col>
                </Row> 
                <br/>
                <Row>
                    <Col lg={10} md={10}>
                        <div className="white-bg">
                            <h5>LISTE CLIENTS JOURNEE EN COURS</h5> 
                            <span>{'Aujourdhui '+date}</span>  
                            {!isDayDataLoading ? 
                                <>
                                   
                                </>    
                                :
                                <Skeleton active={true}/> 
                            }      
                        </div>      
                    </Col>  
                </Row>   
                <br/>  
            </Container>        
        </>
    );
}
export default Reports;