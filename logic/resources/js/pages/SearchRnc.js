import React, {useState, useRef, useEffect} from "react";
import {Form, Input, Button, Descriptions, Skeleton, Tabs} from 'antd';
import { Container, Row, Col, Table} from "react-bootstrap";
import Common from "../components/includes/Common";
import 'bootstrap/dist/css/bootstrap.min.css'; 
import ValidationSheet from "../components/ValidationSheet";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
   
const {TabPane} = Tabs;    

const SearchRnc = () => {
    const [isDataLoading, setIsDataLoading] = useState(false);    
    const [customer, setCustomer] = useState(null); 
    const [customers, setCustomers] = useState([]);
    const [dataUpdated, setDataUpdated] = useState(false);
    const [isSearchDataLoading, setIsSearchDataLoading] = useState(false);
    const ref = useRef();

    const reprint = () => {
        var content = document.getElementById("reprintid");  
        var pri = document.getElementById("ifmcontentstoreprint").contentWindow;  
        pri.document.open();    
        pri.document.write(content.innerHTML);    
        pri.document.close();     
        pri.focus();    
        pri.print(); 
    }
    const printR = () => {  
        /*var content = document.getElementById("printable");
        var pri = document.getElementById("formprint").contentWindow;
        pri.document.open();       
        pri.document.write(content.innerHTML);       
        pri.document.close();
        pri.focus();   
        pri.print();   */
        var printContents = document.getElementById("printable").innerHTML;
        var originalContents = document.body.innerHTML;       
        document.body.innerHTML = printContents;  
        window.print();    
        document.body.innerHTML = originalContents;  
}
       
    const onFinish = (values) => {
        setIsSearchDataLoading(true);
        axios.get(Common.baseApiUrl+'getcustomerbyrnc/'+values.rnc)
            .then(response => {  
                setIsSearchDataLoading(false); 
                if(response.data.status==200)  
                    setCustomer(response.data.customer);  
            }).catch(error => {  
                setIsSearchDataLoading(false);      
            }); 
    }
    useEffect(() => {
        setIsDataLoading(true);
        setDataUpdated(false);  
        setIsSearchDataLoading(false); 
        axios.get(Common.baseApiUrl+'getvalidationqueue/'+Common.currentUser.id).
            then(response => { 
                if(response.data.status == 200){
                    setCustomers(response.data.customers);  
                }else{ 
   
                }
            }).catch(error => { 
 
            }).finally(() => {
                setIsDataLoading(false);  
            });   
        },[dataUpdated]) 
        useEffect(() => {    
            setInterval(() => {    
                setDataUpdated(true); 
            }, 60000);          
        },[]);
    return(
        <> 
            <iframe id="ifmcontentstoreprint" style={{height: '0px', width : '0px', position: 'absolute'}}></iframe> 
            <div style={{textAlign: 'center'}} id='reprintid'> 
            {customer!=null && 
                   <>
                    <div style={{width: '70px'}}> 
                        <img src='drawables/mvc.jpeg' style={{width: '100%'}}/>  
                    </div>  
                    <h2>RNC : {customer.rnc}</h2>
                    <Descriptions column={1}> 
                        <Descriptions.Item label="Téléphone : ">{customer.mobile}</Descriptions.Item>
                        <Descriptions.Item label="Nom :">{customer.firstname+ ' '+customer.lastname}</Descriptions.Item>
                        <Descriptions.Item label='Montant : '>200 000 GNF</Descriptions.Item> 
                        <Descriptions.Item label='M. Paiement : '>{customer.paymentmethod}</Descriptions.Item>
                    </Descriptions>   
                    <p><b>Adresse: Conakry, Kipé, Prima center. Tel: 611 72 49 21</b></p>
                </>   
            }
            </div>
            <Container>
                <Row>
                    <Col lg={2} md={3} sm={12}>
                        <div className="white-bg cool-radius">
                            <Form onFinish={onFinish} layout='vertical'> 
                                <Form.Item name='rnc' label='Entrer le RNC' rules={[{required: true, message: 'Veuillez entrer le RNC'}]}>
                                    <Input/>   
                                </Form.Item>
                                <Form.Item>
                                    <Button size='large' htmlType='submit' type="primary">Chercher</Button> 
                                </Form.Item>  
                            </Form> 
                            <br/>   
                            <br/>   
                        </div>
                    </Col>
                    <Col>
                        <div className="pad white-bg">
                        <Tabs defaultActiveKey='2'>
                            <TabPane key='1' tab='EN ATTENTE'>
                                    {customers && 
                                        <Table bordered responsive>
                                            <thead>
                                                <tr>
                                                    <th>Date</th> 
                                                    <th>RNC</th> 
                                                    <th>Prénom</th> 
                                                    <th>Nom</th>
                                                    <th>Téléphone</th> 
                                                    <th></th>
                                                </tr>
                                            </thead> 
                                            <tbody>
                                            {customers.filter(cu => cu.optaresult_id != null ).map(c =>  
                                                <tr key={'q'+c.id.toString()}>     
                                                    <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}</td>
                                                    <td>{c.rnc}</td>
                                                    <td>{c.firstname}</td>  
                                                    <td>{c.lastname}</td>   
                                                    <td>{c.mobile}</td>   
                                                    <td><Button type='primary' onClick={() => {handleMedProcess(c)}}>Valider</Button></td>
                                                </tr>        
                                            )}  
                                            </tbody>         
                                        </Table>     
                                    }
                                    {isDataLoading && <Skeleton active={true}/>}      
                            </TabPane>
                            <TabPane key='2' tab='CHERCHER'>
                            <div className="cool-radius white-bg" style={{minHeight: '300px', padding: '15px'}}>
                            {(isSearchDataLoading || customer==null) && <Skeleton active={(isSearchDataLoading && customer==null)}/>}
                                {!isSearchDataLoading && customer!=null &&   
                                    <>
                                            <ValidationSheet ref={ref} customer={customer}/>  
                                        <Row>
                                            <Col>   
                                            <ReactToPrint content={() => ref.current}> 
                                                <PrintContextConsumer> 
                                                    {({ handlePrint }) => (  
                                                        <Button size='large' type='primary' onClick={handlePrint}>Imprimer</Button>
                                                    )}
                                                </PrintContextConsumer>
                                            </ReactToPrint>
                                            </Col>
                                        </Row>
                                    </>
                                } 
                        </div>
                        <iframe id="formprint" style={{height: '0px', width : '0px', position: 'absolute'}}></iframe> 
                            </TabPane>
                        </Tabs>
                        </div>   
                    </Col>
                </Row>
            </Container>
        </>
    );
}
export default SearchRnc;