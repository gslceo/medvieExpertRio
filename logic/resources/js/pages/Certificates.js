import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Space, Select,Drawer, Descriptions, Upload, Input, Form, Modal, notification, DatePicker,} from 'antd';
import {Table} from 'react-bootstrap';
import {CheckCircleFill, PrinterFill, CloudUpload, EyeFill, TrashFill, CreditCard2FrontFill, SearchHeart, ClockHistory, PieChartFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment";  
import Certificate from "../components/Certificate";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import Card from "../components/Card";
import moment from "moment"; 
import SendReport from "../components/SendReport";
import RefDocument from "../components/RefDocument";
import CertificateOld from "../components/CertificateOld";
const {RangePicker} = DatePicker;
const { Text, Link } = Typography;
const {confirm} = Modal;
 
const Certificates = () => {
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compList, setCompList] = useState([]);
    const [compOptions, setCompOptions] = useState([{value: 0, label: "TOUTES"}]);
    const [companyId, setCompanyId] = useState(null);
    const [company, setCompany] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [showCertificate, setShowCertificate] = useState(false); 
    const [dataChanged, setDataChanged] = useState(false);  
    const [deleteProcessing, setDeleteProcessing] = useState(false);
    const [printProcessing, setPrintProcessing] = useState(false); 
    const [showUpload, setShowUpload] = useState(false);
    const [file, setFile] = useState([]);    
    const [fileErrorMessage , setFileErrorMessage] = useState("");
    const [isFileFormProcessing, setIsFileFormProcessing] = useState(false);
    const [showCard, setSHowCard] = useState(false);
    const [historyCutsomers, setHistoryCustomers] = useState([]);
    const [hfrom, setHfrom] = useState(null);
    const [hto, setHto] = useState(null);
    const [isHistoryLoading, setIsHistoryLoading] = useState(false);
    const [showMreport, setShowMreport] = useState(false);
    const [showRefReport, setShowRefReport] = useState(false);
 
    const [form] = Form.useForm();
    const [hform] = Form.useForm();
    const ref = useRef();

    const [limit, setLimit] = useState(20); 
    const [offset, setOffset] = useState(0);
    const [keyword, setKeyword] = useState("0");

    const props = {
        onRemove: file => {         
          setFile(null);  
        }, 
        beforeUpload: file => {   
          setFile(file);   
          return false;  
        }, 
        accept: ".pdf",
        maxCount : 1,
      };

    const handleKewordChange = (v) => {  
        setKeyword(v.target.value); 
   }
   const handleMore = () => {
       setLimit(prev => prev + 20); 
   } 
    const handleCompanyChange = (v) => {
        if(compList.filter(c => c.id == v).length > 0) {
            setCompany(compList.filter(c => c.id == v)[0]);
            setCompanyId(compList.filter(c => c.id == v)[0].id); 
            localStorage.setItem("defaultCompany", compList.filter(c => c.id == v)[0].id);  
        }else {
            setCompany(null);
            setCompanyId(0);
            localStorage.setItem("defaultCompany", 0);
        }    
    } 
    const handleSearchHistory = (values) => {
        setIsHistoryLoading(true);
        axios.post(`${Common.baseApiUrl}getconclusioncustomers`, { 
            company_id: values.company_id, 
            user_id: Common.currentUser.id,  
            limit: moment(values.period[0].$d).format(),   
            offset: moment(values.period[1].$d).format(), 
            candidate_code: '',   
        }).then(response => {   
            setHistoryCustomers(response.data.customers); 
        }).catch(error => {  
            message.error({content: "Une erreur est survenue", delay: 4}); 
        }).finally(() => {
            setIsHistoryLoading(false); 
        });  
    }
    const items = [
        {
            label: <b><PrinterFill size={24}/> Attente d'impress.</b>,
            key: 1,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                <th>A/I</th>
                                <th>CODE</th> 
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {/*&& c.conclusion.printed == 0*/}
                                {customers.filter(c => c.conclusion != null && c.status == 2).map(c =>
                                        <tr key={c.id}>  
                                            <td>
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                }
                                            </td>   
                                            <td>{c.candidate_code}</td>  
                                            <td>{c.name}</td>   
                                            <td>{c.company.label}</td>
                                            <td>
                                                <Space direction="horizontal">
                                                    <Button disabled={c.conclusion==null} type="link" size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b><EyeFill size={24}/></b></Button>  
                                                </Space>
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>} 
                    </>
        },
        {
            label: <b><CloudUpload size={24}/> En attente de chargem.</b>, 
            key: 2,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                <th>CODE</th>
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody> 
                                {/*&& c.conclusion.printed ==1*/} 
                                {customers.filter(c => c.conclusion != null && c.status == 1).map(c =>
                                        <tr key={c.id}>    
                                            <td>{c.candidate_code}</td>  
                                            <td>{c.name}</td>  
                                            <td>{c.company.label}</td> 
                                            <td>
                                                <Space direction="horizontal"> 
                                                    <Button type="link" disabled={c.conclusion==null} size="small" onClick={() => {setCurrentCustomer(c) ; setShowUpload(true)}}><b>CHARGER</b></Button> 
                                                    <Button type="link" disabled={c.conclusion==null} size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b><EyeFill size={24}/></b></Button>  
                                                </Space>   
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>}  
                    </>
        },
        {   label: <b><CheckCircleFill size={24}/> Traités</b>,
            key: 3,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                <th>A/I</th>
                                <th>CODE</th> 
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.conclusion != null && c.conclusion.printed==1 && c.conclusion.file!=null).map(c =>
                                        <tr key={c.id}>  
                                            <td>  
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                }
                                            </td>   
                                            <td>{c.candidate_code}</td>   
                                            <td>{c.name}</td>   
                                            <td>{c.company.label}</td>
                                            <td>
                                            <Button type="link" disabled={c.conclusion==null} size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b><EyeFill size={24}/></b></Button>  
                                            <Button loading={deleteProcessing} disabled={c.conclusion==null} type="link" size="small" onClick={() => {
                                                        setCurrentCustomer(c); 
                                                        confirm({
                                                            title: <p>Confirmez-vous ?</p>,
                                                            content: <p>La suppression du certificat (version scanné) pour {c.name} ?</p>,
                                                            onOk() {
                                                                setDeleteProcessing(true);
                                                                axios.post(Common.baseApiUrl+"deleteloadedcertificate", {user_id : Common.currentUser.id, conclusion_id: c.conclusion.id.toString()})
                                                                    .then(response => {
                                                                        if(response.data.status == 200) {
                                                                            setDataChanged(true);
                                                                            notification.success({message: "Ok!", message: response.data.message});
                                                                        }else{
                                                                            notification.error({message: "Erreur", description: response.data.response});
                                                                        } 
                                                                    }).catch(error => {
                                                                        notification.error({message: "Erreur", description: "Une erreur est survenue "+error.toString()});
                                                                    }).finally(() => {
                                                                        setDeleteProcessing(false);
                                                                    })
                                                            }  
                                                        })
                                                    }}><b><TrashFill size={24}/></b></Button>
                                            </td>
                                        </tr> 
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>} 
                    </>
        },
        {
            label: <b><ClockHistory size={24}/> Inaptes temp.</b>,
            key: "t4",
            children: 
                <>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr> 
                            <th>Date</th>
                            <th>A/I</th>
                            <th>CODE</th> 
                            <th>NOM</th>
                            <th>SOCIETE</th>
                            <th></th> 
                            </tr>
                        </thead>
                        <tbody>
                            {customers.filter(c => c.conclusion != null && c.status == 2).map(c => 
                                <tr key={c.id}>  
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                }
                                            </td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.candidate_code}</td>  
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.name}</td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.company.label}</td>
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Space direction="horizontal"> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowMreport(true)}}><b>R. MEDICAL</b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowRefReport(true)}}><b><EyeFill size={24}/></b></Button>  
                                                </Space>       
                                            </td> 
                                        </tr>
                                )}
                        </tbody>
                    </Table>
                    {isDataLoading==true && <Skeleton active={true}/>} 
                </>
        },
        {
            label: <b><ClockHistory size={24}/> Historique</b>,  
            key: 4,
            children: 
                <>
                    <Row>
                        <Col lg={12} md={12}>
                            <div style={{padding: "14px", borderRadius: "6px", background: "#FFFFFF"}}> 
                                <Form form={hform} onFinish={handleSearchHistory}> 
                                    <Space direction="horizontal">
                                        <Form.Item name="company_id">
                                            <Select options={compOptions} style={{width: "200px"}}/> 
                                        </Form.Item>   
                                        <Form.Item name="period" rules={[{required: true, message: "Veuillez choisir une période"}]}>
                                            <RangePicker/>    
                                        </Form.Item>   
                                        <Form.Item>
                                            <Button loading={isHistoryLoading} type="primary" htmlType="submit"><b><SearchHeart size={20}/> CHERCHER</b></Button>
                                        </Form.Item>
                                    </Space>
                                </Form>  
                            </div>    
                        </Col> 
                    </Row>
                    <br/>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr> 
                            <th>Date</th>
                            <th>A/I</th>
                            <th>CODE</th> 
                            <th>NOM</th>
                            <th>SOCIETE</th>
                            <th></th> 
                            </tr>
                        </thead>
                        <tbody>
                            {historyCutsomers.filter(c => c.status == 1).map(c =>
                                    <tr key={c.id}>   
                                        <td><Moment date={c.created_at} format="DD/MM/YYYY"/></td>  
                                        <td>
                                            {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                    <div>A</div>
                                                    :
                                                    <div>I</div> 
                                            }
                                        </td>   
                                        <td>{c.candidate_code}</td>   
                                        <td>{c.name}</td>   
                                        <td>{c.company.label}</td>
                                        <td>
                                            <Button type="link" disabled={c.conclusion==null} size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b><EyeFill size={24}/></b></Button>  
                                        </td>
                                    </tr> 
                                )}
                        </tbody>
                    </Table>
                    {isDataLoading==true && <Skeleton active={true}/>} 
                </>
        },
        {
            key: 5,
            label: <b><PieChartFill size={22}/> RAPPORT</b>,
            children:
                <>
                    <SendReport companies={compOptions}/>
                </>
        },
        {   label: <b><CreditCard2FrontFill size={24}/> Cartes de santé</b>,
            key: 6,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                <th>CODE</th> 
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map(c => 
                                        <tr key={c.id}>    
                                            <td>{c.candidate_code}</td>   
                                            <td>{c.name}</td>   
                                            <td>{c.company.label}</td>
                                            <td>
                                                <Button type="link" size="small" onClick={() => {setCurrentCustomer(c) ; setSHowCard(true)}}><b><CreditCard2FrontFill size={24}/></b></Button>  
                                            </td>
                                        </tr>  
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>} 
                    </>
        }
    ]
    const loadData = (cid) => {
        setIsDataLoading(true);
        if(cid==null) 
            return;   
        axios.post(`${Common.baseApiUrl}getcompanycerts`, {  
            company_id: cid,
            user_id: Common.currentUser.id,  
            limit: limit, 
            offset: offset, 
            keyword: keyword   
        }).then(response => {   
            setCustomers(response.data.customers); 
        }).catch(error => { 
            message.error({content: "Une erreur est survenue "+error.toString(), delay: 4});  
        }).finally(() => {
            setIsDataLoading(false);
        });  
    }
    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status==200){
                    setCompOptions([{value: 0, label: "TOUTES"}]);  
                    response.data.companyList.forEach(c => {
                        setCompOptions(prev => [...prev, {value: c.id, label: c.label}]);
                    }); 
                    setCompList(response.data.companyList);  
                    //setCompanyId(response.data.companyList[0].id);     
                    setCompanyId(0);     
                    //setCompany(response.data.companyList[0]);
                    setCompany(null);
                    //loadData(response.data.companyList[0].id);        
                    if(response.data.companyList.length>0) {
                        if(localStorage.getItem("defaultCompany")!=null && localStorage.getItem("defaultCompany")!='undefined'){
                            form.setFieldsValue({comp: parseInt(localStorage.getItem("defaultCompany"))});
                        }else{ 
                            form.setFieldsValue({comp: response.data.companyList[0].id});
                            localStorage.setItem("defaultCompany", response.data.companyList[0].id); 
                        }
                    }
                    loadData(localStorage.getItem("defaultCompany"));
                }else{ 
                    message.error({content: 'Une erreur est survenue '+error.toString(), delay: 4});
                } 
            }).catch(error => {   
                message.error({content: 'Une erreur est survenue '+error.toString(), delay: 4}); 
            }).finally(() => {    
                setIsDataLoading(false);
            });  
    },[]); 
    useEffect(() => { 
        loadData(companyId);  
    }, [companyId, dataChanged, limit, keyword, offset]) 
    return( 
        <>
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#CERTIFICATS</b></Text><br/><br/> 
                    </Col> 
                </Row>
                <Row>
                    <Col lg={12} md={12}>
                            <Form form={form}> 
                                <Space direction="horizontal">
                                    <Form.Item name="comp">
                                        <Select 
                                            showSearch 
                                            optionLabelProp="label"  
                                            optionFilterProp='label'   
                                            filterOption={(input, option) => option.label.toLowerCase().includes(input.toLowerCase())} 
                                            options={compOptions} onChange={handleCompanyChange} style={{width: "200px"}}/> 
                                    </Form.Item>     
                                    <Form.Item>
                                        <Input onChange={handleKewordChange} placeholder="Code dossier"/>
                                    </Form.Item>
                                </Space>
                            </Form>      
                        <Tabs items={items} animated={true} defaultActiveKey={1}/>
                        <br/>
                            <div style={{textAlign: "center"}}>
                                {<Button loading={isDataLoading} type="default" onClick={handleMore}><b>VOIR PLUS</b></Button>} 
                            </div>
                    </Col>
                </Row>
            </Container>  
            {currentCustomer &&
            <>
                <Drawer   
                open={showCertificate}    
                title=<b>CERTIFICAT D'APTITUDE/REF</b> 
                width="80%"   
                onClose={() => {setShowCertificate(false)}}
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button loading={printProcessing} type="primary" onClick={() => {
                                setPrintProcessing(true);
                                axios.post(Common.baseApiUrl+"setcertificateprinted", {user_id: Common.currentUser.id, customer_id: currentCustomer.id.toString()})
                                    .then(response => {
                                        if(response.data.status == 200) {
                                            setDataChanged(true);
                                            handlePrint();
                                        }
                                        else
                                            notification.error({message: "Erreur", description: response.data.message});
                                    }).catch(error => {
                                        notification.error({message: "Erreur", description: "Une erreur est survenue lors de l'impression "+error.toString()});
                                    }).finally(() => {
                                        setPrintProcessing(false);
                                    })
                            }}><b>IMPRIMER</b></Button>
                            )} 
                        </PrintContextConsumer>
                    </ReactToPrint> 
                ]}
                destroyOnClose> 
                        <Certificate ref={ref} candidat={currentCustomer}/> 
                </Drawer>
                <Drawer 
                open={showRefReport}     
                title=<b>FICHE REFERENCES</b>  
                width="80%"  
                onClose={() => {setShowRefReport(false)}}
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
                    <RefDocument ref={ref} candidat={currentCustomer}/>   
                </Drawer>
                <Drawer 
                    open={showUpload}    
                    title=<b>JOINDRE LE CERTIFICAT</b> 
                    width="400px" 
                    onClose={() => {setShowUpload(false)}}
                    destroyOnClose>
                    <div style={{padding: "10px", background: "#FFDE59"}}>    
                        <Descriptions column={1}> 
                            <Descriptions.Item label={<b>N.DOSSIER</b>}>{currentCustomer.candidate_code}</Descriptions.Item>
                            <Descriptions.Item label={<b>MATRICULE</b>}>{currentCustomer.matricule}</Descriptions.Item>
                            <Descriptions.Item label={<b>NOM</b>}>{currentCustomer.name}</Descriptions.Item> 
                            <Descriptions.Item label={<b>POSTE</b>}>{currentCustomer.job}</Descriptions.Item>   
                        </Descriptions>
                        <br/><br/><br/>
                        <div>
                            <Form direction="vertical" onFinish={(values) => {
                                  setFileErrorMessage('');
                                  setIsFileFormProcessing(true);
                                  let formData = new FormData();  
                                  formData.append("user_id", Common.currentUser.id);
                                  formData.append("customer_id", currentCustomer.id.toString());  
                                  formData.append("file", file); 
                          
                                  setIsFileFormProcessing(true);
                                  axios.post(Common.baseApiUrl+"setcertificate", formData)    
                                      .then(response => { 
                                          if(response.data.status == 200) {     
                                              setShowUpload(false);  
                                              notification.success({message: "Ok !", description: "Opération éffectuée"});
                                          }else{ 
                                              setFileErrorMessage(response.data.message);   
                                          }      
                                      }).catch(error => {     
                                              setFileErrorMessage("Une erreur est survenue "+error.toString());  
                                      }).finally(() => {  
                                          setIsFileFormProcessing(false); 
                                      });   
                            }}>
                                <Form.Item name="file"> 
                                    <Upload {...props}>  
                                        <Button type='default'><b>CHARGER LE FICHIER</b></Button>     
                                    </Upload>  
                                </Form.Item>
                                <Form.Item> 
                                    <Button loading={isFileFormProcessing} type="primary" htmlType="submit"><b>ENVOYER</b></Button>
                                </Form.Item>
                            </Form>
                        </div>
                    </div>
                </Drawer>  
                <Drawer
                    title={<b>CARTE VITALE</b>}   
                    width="60%"
                    open={showCard} 
                    extra={
                        <Space>
                        <ReactToPrint content={() => ref.current}> 
                            <PrintContextConsumer> 
                                {({ handlePrint }) => (    
                                    <Button size='large' type='primary' onClick={handlePrint}><b><PrinterFill size={22}/> IMPRIMER</b></Button>
                                )}  
                            </PrintContextConsumer> 
                        </ReactToPrint>  
                        </Space> 
                    }
                    onClose={() => {setSHowCard(false)}}
                    destroyOnClose> 
                    <Card ref={ref} candidat={currentCustomer}/>    
                </Drawer>
                <Drawer 
                open={showRefReport}     
                title=<b>FICHE REFERENCES</b>  
                width="80%"  
                onClose={() => {setShowRefReport(false)}}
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
                    <RefDocument ref={ref} candidat={currentCustomer}/>   
                </Drawer>  
            </>
            }

        </> 
    );
}
export default Certificates;