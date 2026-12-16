import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Card, Modal, Space, Select, Tag, Segmented, Drawer, Input, Form, Statistic, DatePicker, Divider, notification} from 'antd';
import {Table} from 'react-bootstrap';
import {PrinterFill, Download as DownloadIc, Receipt, CheckCircleFill, ArrowLeftCircleFill, List, EyeFill, ArrowRightCircleFill, Bank2} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment";  
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import moment from 'moment';
import CreateInvoice from "../components/CreateInvoice";
import dayjs from 'dayjs';
import BillConfirm from "../components/BillConfirm";
import BillCheckList from "../components/BillCheckList";
import BillDisplay from "../components/BillDisplay";


const {RangePicker} = DatePicker;
const { Text, Link } = Typography;
 
const Facturation = () => { 
    const ref = useRef();
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compOptions, setCompOptions] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [showCertificate, setShowCertificate] = useState(false); 
    const [dataChanged, setDataChanged] = useState(false);   
    const [showInvoice, setShowInvoice] = useState(false);
    const [currentCompany, setCurrentCompany] = useState(null);
    const [selectedCandidates, setSelectedCandidates] = useState([]);
    const [listConfirmed, setListConfirmed] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [currentTotalAmount, setCurrentTotalAmount] = useState(0);
    const [billsLoading, setBillsLoading] = useState(false);
    const [limit, setLimit] = useState(120);
    const [offset, setOffset] = useState(0);
    const [bills, setBills] = useState([]);
    const [showBill, setShowBill] = useState(false);
    const [showBillList, setShowBillList] = useState(false);
    const [selectedBill, setSelectedBill] = useState(null);
    const [selectedBillCandidates, setSelectedBillCandidates] = useState([]);

    const [form] = Form.useForm();

    const [from, setFrom] = useState(dayjs().subtract(1,'months').startOf('month').format()); 
    const [to, setTo] = useState(dayjs().subtract(1,'months').endOf('month').format());  

    const handleCompanyChange = (v) => {  
        if(compOptions.filter(c => c.value == v).length > 0) {
            setCurrentCompany(compOptions.filter(c => c.value == v)[0]);
        }    
        setIsDataLoading(true);
        axios.post(Common.baseApiUrl+"getcustomersforbilling", {    
            company_id: v, 
            user_id: Common.currentUser.id, 
            from: dayjs(from).format(),     
            to:   dayjs(to).format(),
        }).then(response => { 
            setSelectedCandidates([]); 
            if(response.data.status==200) { 
                response.data.customers.forEach(e => {
                    setSelectedCandidates(prev => [...prev, e]); 
                })   
            } 
        }).catch(error => {   
            message.error({content: "Une erreur est survenue "+error.toString(), delay: 4});  
        }).finally(() => {
            setIsDataLoading(false);   
        });
    } 
    const handlePeriodChange = (dates, dateStrings) => {
        setFrom(dayjs(dates[0]).format());
        setTo(dayjs(dates[1]).format());  
        setIsDataLoading(true);
        axios.post(Common.baseApiUrl+"getcustomersforbilling", {     
            company_id: currentCompany.value,  
            user_id: Common.currentUser.id, 
            from: dayjs(dates[0]).format(),    
            to:   dayjs(dates[1]).format(),
        }).then(response => { 
            setSelectedCandidates([]); 
            if(response.data.status==200) { 
                response.data.customers.forEach(e => {
                    setSelectedCandidates(prev => [...prev, e]); 
                })   
            } 
        }).catch(error => {   
            message.error({content: "Une erreur est survenue "+error.toString(), delay: 4});  
        }).finally(() => {
            setIsDataLoading(false);   
        });  
    }  
    const handleBillCreate = () => {
        let id_array = [];
        selectedCandidates.forEach(c => {
            id_array.push(c.id.toString()); 
        }); 
        setConfirmLoading(true);
        let fd = new FormData(); 
        fd.append("company_id", currentCompany.value); 
        fd.append("candidates", id_array.join(",")); 
        fd.append("total_amount", currentTotalAmount) ; 
        axios.post(Common.baseApiUrl+"createbill", fd)
            .then(response => {
                if(response.data.status == 200) {
                    notification.success({message: "Ok !", description: response.data.message});
                    setShowInvoice(false);
                    setDataChanged(true);
                }else{
                    notification.error({message: "Erreur!", description: response.data.message});
                }
            }).catch(error => {
                notification.error({message: "Erreur!", description: "Une erreur est survenue "+error.toString()});
            }).finally(() => {
                setConfirmLoading(false);
            });
    }
    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+'getcompanylist')  
            .then(response => { 
                if(response.data.status==200){
                    setCompOptions([]);  
                    response.data.companyList.forEach(c => {  
                        setCompOptions(prev => [...prev, {value: c.id, label: c.label}]);
                    });  
                    if(response.data.companyList.length > 0) { 
                        form.setFieldsValue({company_id: response.data.companyList[0].id
                        });
                        setCurrentCompany(response.data.companyList[0]); 
                    }
                }else{    
                    notification.success({message: "Ok !", description: response.data.message});
                }  
            }).catch(error => {   
                notification.error({message: "Erreur!", description: "Une erreur est survenue"});
            }).finally(() => {    
                setIsDataLoading(false);
            });  
    },[]); 
    useEffect(() => { 
         setBillsLoading(true);
        axios.get(Common.baseApiUrl+'getbills/'+limit.toString()+"/"+offset.toString()+"/"+Common.currentUser.id)  
            .then(response => { 
                if(response.data.status==200){
                    setBills([]);
                    response.data.bills.forEach(b => {  
                        setBills(prev => [...prev, b]);
                    });   
                }else{    
                    notification.success({message: "Ok !", description: response.data.message});
                }  
            }).catch(error => {   
                notification.error({message: "Erreur!", description: "Une erreur est survenuee "+error.toString()});
            }).finally(() => {    
                setBillsLoading(false);
            });  
    }, [dataChanged, limit, offset])  

    const items = [
        { 
            label: <b><Receipt size={22}/> FACTURES </b>, 
            key: 1,
            children: 
                    <>
                        <Row> 
                            {bills.map(b => 
                                <Col key={b.id} lg={4} md={4} sm={6}>
                                    <Card actions={[
                                        <Button type="default" onClick={() => {
                                            setSelectedBill(b); 
                                            setSelectedBillCandidates([]);
                                            b.bill_customers.forEach(bc => {
                                                setSelectedBillCandidates(prev => [...prev, bc.customer]);
                                            });    
                                            setShowBill(true)}}>
                                                <b>
                                                    <EyeFill size={17}/> Voir facture
                                                </b>
                                        </Button>,
                                        <Button type="default" onClick={() => { 
                                                setSelectedBill(b);  
                                                setSelectedBillCandidates([]);
                                                b.bill_customers.forEach(bc => {
                                                    setSelectedBillCandidates(prev => [...prev, bc.customer]);
                                                });
                                                setShowBillList(true) 
                                            }}>
                                                <b><Receipt size={17}/> List candidats</b>
                                        </Button> 
                                    ]} 
                                    title={b.company && b.company.label} bordered={false}>
                                        <b>{b.total_amount && b.total_amount.toLocaleString("Fr")}</b>
                                        <br/>
                                        <Moment date={b.created_at} format="DD/MM/YYYY"/> 
                                    </Card>
                                    <br/>
                                </Col> 
                            )}
                        </Row>
                        {billsLoading==true && <Skeleton active={true}/>}   
                    </> 
        },
        {
            label: <b><Bank2 size={22}/> COMPTES SOCIETES </b>, 
            key: 2,
            children:
                <>
                    
                </>
        }
    ]

    return( 
        <>
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#FACTURATION ENTREPRISES</b></Text><br/><br/> 
                    </Col> 
                </Row> 
                <Row> 
                    <Col lg={12} md={12}>   
                            <br/>     
                            <Form style={{padding: "25px", background: "#FFFFFF", borderRadius: "3px", boxShadow: "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px"}} 
                                  form={form} layout="vertical" 
                                  onFinish={(values) => {
                                        if(selectedCandidates.length == 0)
                                            notification.error({message: "Erreur", description: "Aucun candidat à facturer"});
                                        if(currentCompany == null || currentCompany == 'undefined')
                                            notification.error({message: "Erreur", description: "Veuillez sélectionner une société"});
                                        setShowInvoice(true);
                                    }
                                }>
                                <br/> 
                                <Row>
                                    <Col lg={5} md={5}> 
                                        <Form.Item name="company_id"> 
                                            <Select onChange={handleCompanyChange} options={compOptions} style={{width: "100%"}}/>  
                                        </Form.Item>  
                                    </Col>
                                    <Col lg={5} md={5}>
                                        <Form.Item name="period">
                                            <RangePicker
                                                needConfirm={false} 
                                                onChange={handlePeriodChange}
                                                showTime={{
                                                    format: 'HH:mm',
                                                    }}
                                                    format="DD-MM-YYYY HH:mm"/> 
                                        </Form.Item>  
                                    </Col>
                                    <Col lg={2} md={2}>
                                        <Button type="primary" loading={isDataLoading} disabled={selectedCandidates.length==0} htmlType="submit"><b><Receipt size={22}/> TRAITER</b></Button>
                                    </Col> 
                                </Row> 
                        </Form> 
                        <br/>
                        <Tabs items={items} animated={true} defaultActiveKey={1}/>   
                    </Col> 
                </Row>
            </Container>   
            {(currentCompany && selectedCandidates.length > 0) &&
                <Drawer 
                    width="90%"
                    centered
                    title=<b>CREATION FACTURE</b>
                    open={showInvoice}
                    onClose={() => {setShowInvoice(false)}}
                    destroyOnClose
                    extra={[
                        <Button type="primary" style={{background: "#5B5757", marginRight: "10px"}} onClick={() => {
                            setListConfirmed(listConfirmed == false ? true : false);
                        }}>
                                {listConfirmed ? <b><ArrowLeftCircleFill size={18}/> RETOUR</b> : <b>SUIVANT <ArrowRightCircleFill size={18}/></b>} 
                        </Button> ,
                        <Button loading={confirmLoading} disabled={!listConfirmed} type="primary" style={{background: "#45736A", marginRight: "10px"}} onClick={() => {
                            handleBillCreate();
                        }}>
                            <b><CheckCircleFill size={18}/> TERMINER</b>
                        </Button>,
                        <ReactToPrint content={() => ref.current}> 
                            <PrintContextConsumer>   
                                {({ handlePrint }) => (  
                                    <Button type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                                    )}  
                                </PrintContextConsumer>   
                        </ReactToPrint>, 
                    ]}
                    >
                        {listConfirmed ?
                            <BillConfirm ref={ref} company={currentCompany} setCurCompany={setCurrentCompany} handler={() => {setDataChanged(true)}} setAmount={setCurrentTotalAmount} candidates={selectedCandidates} from={from} to={to}/>
                            :
                            <BillCheckList ref={ref} changeSelected={setSelectedCandidates} company={currentCompany} candidates={selectedCandidates} from={from} to={to}/>
                        }    
                    </Drawer>
            }
            {(selectedBill && selectedBillCandidates.length > 0 && currentCompany) &&
                <>
                    <Drawer 
                        open={showBill}     
                        title=<b>DETAILS FACTURE</b>  
                        width="90%"  
                        onClose={() => {setShowBill(false)}}
                        extra={[
                            <ReactToPrint content={() => ref.current}> 
                            <PrintContextConsumer> 
                                {({ handlePrint }) => (  
                                    <Button type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                                    )} 
                                </PrintContextConsumer>  
                            </ReactToPrint>,
                        ]}
                        destroyOnClose>
                            <BillDisplay ref={ref} candidates={selectedBillCandidates} company={currentCompany}/>   
                        </Drawer>
                    <Drawer 
                        open={showBillList}     
                        title=<b>LISTE DE CANDIDATS</b>   
                        width="90%"  
                        onClose={() => {setShowBillList(false)}} 
                        extra={[
                            <ReactToPrint content={() => ref.current}> 
                            <PrintContextConsumer> 
                                {({ handlePrint }) => (  
                                    <Button type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                                    )} 
                                </PrintContextConsumer>  
                            </ReactToPrint>,
                        ]}
                        destroyOnClose>
                            <BillCheckList ref={ref} candidates={selectedBillCandidates} company={currentCompany}/>   
                        </Drawer>
                </>
            }           
        </>  
    );
}
export default Facturation; 