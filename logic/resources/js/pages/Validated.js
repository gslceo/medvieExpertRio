import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Space, Select, Tag, Drawer, Input, Form, Statistic, DatePicker,} from 'antd';
import {Table} from 'react-bootstrap';
import {CheckCircleFill, PersonVcardFill, PrinterFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment";  
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import Card from "../components/Card";
import DisplayMultiplePage from "../components/DisplayMultiplePage";


const {RangePicker} = DatePicker;
const { Text, Link } = Typography;
 
const Validated = () => { 
    const ref = useRef();
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compList, setCompList] = useState([]); 
    const [compOptions, setCompOptions] = useState([]);
    const [companyId, setCompanyId] = useState(null);
    const [company, setCompany] = useState(null); 
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [showCertificate, setShowCertificate] = useState(false);
    const [dataChanged, setDataChanged] = useState(false);  
    const [showDisplayData ,setShowDisplayData] = useState(false);
    const [file, setFile] = useState([]);    
    const [showCard, setShowCard] = useState(false);

    const [currentTotal, setCurrentTotal] = useState(0);
    const [currentPending, setCurrentPending] = useState(0);
    const [currentCerts, setCurrentCerts] = useState(0);
    

    const [form] = Form.useForm();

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
        setCompany(compList.filter(c => c.id == v)[0]);
        setCompanyId(compList.filter(c => c.id == v)[0].id); 
        localStorage.setItem("defaultCompany", compList.filter(c => c.id == v)[0].id);
    }
    const items = [
        {
            label: <b><CheckCircleFill size={24}/> DOSSIERS TERMINES</b>, 
            key: 1,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                <th>CODE</th>
                                <th>A/I</th>
                                <th>NOM</th>
                                <th>NUMERO</th>
                                <th>POSTE</th>
                                <th>SOCIETE</th> 
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.conclusion != null && c.status == 1).map(c => 
                                        <tr key={c.id}> 
                                            <td>  
                                                <Space direction="horizontal">
                                                    {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div style={{width: "6px", borderRadius: "6px", height: "6px", background: "cyan"}} color="cyan" bordered={false}></div>
                                                        :
                                                        <div style={{width: "6px", borderRadius: "6px", height: "6px", background: "red"}} color="cyan" bordered={false}></div>
                                                }
                                                    <span>{c.candidate_code}</span>
                                                </Space>
                                            </td> 
                                            <td>
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                }
                                            </td>   
                                            <td>{c.name}</td> 
                                            <td>{c.mobile_first}</td> 
                                            <td>{c.job}</td> 
                                            <td>{c.company.label}</td>  
                                            <td>  
                                                <Space direction="horizontal"> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b>CERTIFICAT</b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowCard(true)}}><b><PersonVcardFill size={24}/></b></Button> 
                                                </Space>     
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
        axios.post(`${Common.baseApiUrl}getvalidatedcompanycostumers`, {  
            company_id: cid,
            user_id: Common.currentUser.id, 
            limit: limit,    
            offset: offset, 
            keyword: keyword   
        }).then(response => {  
            setCustomers(response.data.customers); 
            setCurrentTotal(response.data.currentTotal);
            setCurrentPending(response.data.currentPending);
            setCurrentCerts(response.data.currentCerts);
        }).catch(error => {  
            message.error({content: "Une erreur est survenue", delay: 4}); 
        }).finally(() => {
            setIsDataLoading(false);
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
                    setCompList(response.data.companyList);
                    setCompanyId(response.data.companyList[0].id);  
                    setCompany(response.data.companyList[0]); 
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
                    message.error({content: 'Une erreur est survenue', delay: 4});
                } 
            }).catch(error => {   
                message.error({content: 'Une erreur est survenue', delay: 4}); 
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
                        <Text mark><b>#DOSSIER VALIDES</b></Text><br/><br/> 
                    </Col> 
                </Row> 
                <Row>
                    <Col lg={12} md={12}>
                            <Form form={form}> 
                                <Space direction="horizontal">
                                    <Form.Item name="comp">
                                        <Select options={compOptions} onChange={handleCompanyChange} style={{width: "200px"}}/> 
                                    </Form.Item>     
                                    <Form.Item>
                                        <Input onChange={handleKewordChange} placeholder="Code dossier"/>
                                    </Form.Item>
                                </Space>
                            </Form>     
                            <br/>
                                <Container> 
                                    <Row>
                                        <Col lg={4} md={4} sm={6}>
                                             <div className="infoBox" style={{background: "#E1E1CD"}} >
                                                <Statistic title={<b>TOTAL DOSSIER</b>} value={currentTotal}/>
                                             </div>
                                        </Col>
                                        <Col lg={4} md={4} sm={6}>
                                             <div className="infoBox" style={{background: "#E1CECC"}}>
                                                <Statistic title={<b>TOTAL EN COURS</b>} value={currentPending}/>
                                             </div>
                                        </Col>
                                        <Col lg={4} md={4} sm={6}>
                                            <div className="infoBox" style={{background: "#D9CDE0"}}>
                                                <Statistic title={<b>TOTAL CERTIFICAT(S)</b>} value={currentCerts}/>
                                            </div> 
                                        </Col>  
                                    </Row>   
                                </Container> 
                            <br/><br/> 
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
                title=<b>CERTIFICAT D'APTITUDE</b> 
                width="80%"  
                onClose={() => {setShowCertificate(false)}} 
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button type="primary" onClick={handlePrint}><b>IMPRIMER</b></Button>
                            )}
                        </PrintContextConsumer>
                    </ReactToPrint>
                ]}
                destroyOnClose>
                    {currentCustomer.conclusion && <DisplayMultiplePage pageCount={1} file_url={currentCustomer.conclusion.file}/>}     
                </Drawer>   
                <Drawer
                    title={<b>MEDVITALE CARTE DE VIE</b>}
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
                    onClose={() => {setShowCard(false)}}
                    destroyOnClose>
                        <Card ref={ref} candidat={currentCustomer}/> 
                    </Drawer>
            </>
            }
        </> 
    );
}
export default Validated;