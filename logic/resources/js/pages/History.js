import React, {useState, useEffect} from "react";
import {Row, Container, Col, Table} from 'react-bootstrap';
import {Skeleton, message, Button, DatePicker, Form, Input, Descriptions, Typography, Tag, Select, Statistic, notification, Space, Popover} from 'antd';
import moment from "moment"; 
import Common from "../components/includes/Common";
import Moment from "react-moment";
const { Text, Link } = Typography;
const {Search} = Input; 
const {RangePicker} = DatePicker
import {ThreeDots, XLg} from "react-bootstrap-icons";
const History = () => { 
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compOptions, setCompOptions] = useState([{value: 0, label: "TOUTES"}]);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);  
    const [totalVisite, setTotalVisite] = useState(0);
    const [totalPe, setTotalPe] = useState(0);
    const [totalVa, setTotalVa] = useState(0); 
    const [totalFit, setTotalFit] = useState(0);
    const [totalFitRes, setTotalFitRes] = useState(0);
    const [totalUnfit, setTotalUnfit] = useState(0); 
    const [from, setFrom] = useState(moment().subtract(2, 'weeks').day(6).startOf('day').format()); 
    const [to, setTo] = useState(moment().subtract(1, 'weeks').day(5).endOf('day').format());  
    const [isSummaryLoading, setIsSummaryLoading] = useState(false);
    const [open, setOpen] = useState(false); 
    const [summaryOpen, setsummaryOpen] = useState(false);

    const [form] = Form.useForm();
  
   const onSearchFinish = (values) => {
    setIsDataLoading(true); 
        axios.post(`${Common.baseApiUrl}getperiodiccompanycostumers`, { 
            company_id: values.company_id, 
            user_id: Common.currentUser.id,  
            protocole: values.protocole, 
            from: moment(values.period[0].$d).format(),  
            to: moment(values.period[1].$d).format(), 
            candidate_code: values.candidate_code   
        }).then(response => {  
            setCustomers(response.data.customers); 
        }).catch(error => {  
            message.error({content: "Une erreur est survenue", delay: 4}); 
        }).finally(() => {
            setIsDataLoading(false); 
        });  
   }
   const handleOpenChange = (newOpen) => {
        setOpen(newOpen);
    };
    const handlesummaryOpenChange = (newOpen) => {
        setsummaryOpen(newOpen);
        };
   const loadSummary = (dfrom, dto) => { 
        setIsSummaryLoading(true);
        axios.post(Common.baseApiUrl+"getcustomersummary", {    
            user_id: Common.currentUser.id, 
            from : dfrom,
            to: dto,  
        }).then(response => {  
            setTotalVisite(response.data.totalVisite);
            setTotalPe(response.data.totalPe);
            setTotalVa(response.data.totalVa);
            setTotalFit(response.data.totalFit);
            setTotalFitRes(response.data.totalFitRes);
            setTotalUnfit(response.data.totalUnfit);
        }).catch(error => {  
            message.error({content: "Une erreur est survenue "+error.toString(), delay: 4});  
        }).finally(() => {
            setIsSummaryLoading(false); 
        });  
    }   
    useEffect(() => {
        loadSummary(from, to);
        setIsDataLoading(true);
        form.setFieldsValue({
            company_id : 0,
            candidate_code : "",
        })
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status==200){
                    setCompOptions([{value: 0, label: "TOUTES"}]);  
                    response.data.companyList.forEach(c => {
                        setCompOptions(prev => [...prev, {value: c.id, label: c.label}]);
                    }); 
                }else{ 
                    message.error({content: 'Une erreur est survenue', delay: 4});
                } 
            }).catch(error => {   
                message.error({content: 'Une erreur est survenue', delay: 4}); 
            }).finally(() => {    
                setIsDataLoading(false);
            });  
    },[from, to]);  
    return (   
            <Container>
                <Row> 
                    <Col>
                        <Text mark><b>#HISTORIQUES CANDIDATS</b></Text><br/><br/> 
                    </Col>   
                </Row>
                <Row>
                    <Col>
                        <Space direction="horizontal">
                            <Tag color="#f50">Résumé du <Moment date={from} format="DD/MM/YYYY HH:mm"/> au <Moment date={to} format="DD/MM/YYYY HH:mm"/></Tag>
                            <Popover 
                                    placement="topLeft" 
                                    open={summaryOpen}
                                    trigger="click"
                                    onOpenChange={handlesummaryOpenChange}       
                                    title="RECHERCHE" 
                                    content={
                                            <Form onFinish={(values) => {
                                                setFrom(moment(values.period[0].$d).format());
                                                setTo(moment(values.period[1].$d).format());
                                            }} 
                                            layout="vertical">
                                                <Form.Item name="period" label="Période" rules={[{required: true, message: "Choisir une date de depart"}]}>
                                                    <RangePicker needConfirm={false} format="DD/MM/YYYY"/> 
                                                </Form.Item>
                                                <Space direction="horizontal">
                                                    <Form.Item>  
                                                        <Button type="primary" htmlType="submit"><b>ENVOYER</b></Button>
                                                    </Form.Item> 
                                                    <Form.Item> 
                                                        <Button loading={isSummaryLoading} type="link" onClick={() => {setsummaryOpen(false)}} icon={<XLg size={24}/>}> Fermer</Button>
                                                    </Form.Item> 
                                                </Space>
                                            </Form>
                                        }>
                                    <Button size="small"><b><ThreeDots size={20}/></b></Button>
                                </Popover>
                        </Space> 
                        <br/><br/> 
                    </Col>   
                </Row>
                <Row> 
                    <Col lg={2} md={2} sm={6}>
                            <div className="infoBox" style={{background: "#E8E9DF"}} > 
                                <Statistic title={<b>TOTAL RECU</b>} value={totalVisite}/> 
                            </div>   
                    </Col>   
                    <Col lg={2} md={2} sm={6}>
                            <div className="infoBox" style={{background: "#E1E1CD"}} > 
                                <Statistic title={<b>TOTAL PRE-E.</b>} value={totalPe}/> 
                            </div>   
                    </Col>  
                    <Col lg={2} md={2} sm={6}> 
                            <div className="infoBox" style={{background: "#E1CECC"}}>
                                <Statistic title={<b>TOTAL VA</b>} value={totalVa}/>  
                            </div>
                    </Col> 
                    <Col lg={2} md={2} sm={6}> 
                        <div className="infoBox" style={{background: "#D9CDE0"}}> 
                            <Statistic title={<b>TOTAL APTES</b>} value={totalFit}/>
                        </div> 
                    </Col>  
                    <Col lg={2} md={2} sm={6}> 
                        <div className="infoBox" style={{background: "#DAF6FD"}}>
                            <Statistic title={<b>TOTAL APTE RES.</b>} value={totalFitRes}/>
                        </div> 
                    </Col>  
                    <Col lg={2} md={2} sm={6}>  
                        <div className="infoBox" style={{background: "#FDF2DA"}}>
                            <Statistic title={<b>TOTAL INAPTES</b>} value={totalUnfit}/>  
                        </div> 
                    </Col>  
                </Row> 
                <br/><br/>    
                <Row>
                    <Col lg={12} md={12}>
                    <Popover 
                        placement="topLeft" 
                        open={open} 
                        trigger="click" 
                        onOpenChange={handleOpenChange}        
                        title="RECHERCHE"  
                        content={
                            <Form form={form} onFinish={onSearchFinish}>   
                                <Space direction="vertical">
                                    <Form.Item name="company_id">
                                        <Select options={compOptions} style={{width: "200px"}}/> 
                                    </Form.Item>   
                                    <Form.Item name="period" rules={[{required: true, message: "Veuillez choisir une période"}]}>
                                        <RangePicker/>    
                                    </Form.Item>   
                                    <Form.Item label="Protocole" name="protocole">
                                        <Select options={[ 
                                            {value: "0" , label: "Tout"},  
                                            {value: "rio" , label: "RIO"},
                                            {value: "mv" , label: "MV"}
                                        ]} style={{width: "100%"}}/> 
                                    </Form.Item> 
                                    <Form.Item name="candidate_code"> 
                                        <Input placeholder="Code dossier"/>
                                    </Form.Item>
                                    <Space direction="horizontal">
                                        <Form.Item>
                                            <Button type="primary" htmlType="submit"><b>CHERCHER</b></Button>
                                        </Form.Item>
                                        <Form.Item> 
                                            <Button loading={isDataLoading} type="link" onClick={() => {setOpen(false)}} icon={<XLg size={24}/>}> Fermer</Button>
                                        </Form.Item> 
                                    </Space> 
                                </Space>
                            </Form>      
                            }>
                        <Button size="small"><b><ThreeDots size={20}/></b></Button>
                    </Popover>
                    </Col> 
                </Row>
                <br/>
            <Row>
                <Col lg={12} md={12}>
                <Table size="small" striped responsive bordered>
                    <thead> 
                        <tr> 
                            <td><b>Date</b></td> 
                            <td><b>Ref</b></td>
                            <td><b>Nom</b></td>
                            <td><b>Date Nais.</b></td>
                            <td><b>Type</b></td>
                            <td><b>Poste</b></td>
                            <td><b>Nat.</b></td>
                            <td><b>Catégorie</b></td>
                            <td><b>Telephone</b></td>
                            <td><b>Société</b></td>
                            <td><b>Aptitude</b></td> 
                            <td><b>Conclusion</b></td>
                            <td><b>Recommendation</b></td>
                            <td><b>Agent</b></td>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(c =>
                                <tr key={c.id}>
                                    <td><Moment date={c.created_at} format="DD/MM/YYYY"/></td>
                                    <td>{c.candidate_code}</td> 
                                    <td>{c.name}</td> 
                                    <td><Moment date={c.birthdate} format="DD/MM/YYYY"/></td>
                                    <td>
                                        {c.type = "0" ?
                                            <>
                                                {c.reason == "0" && "VISITE ANNUELLE"}
                                                {c.reason == "1" && "VISITE PRE-AMBAUCHE"}
                                                {c.reason == "2" && "V. JOURNALIERS"}
                                                {c.reason == "3" && "PERMIS DE TRAVAIL"}
                                            </>
                                            :
                                            <>
                                                {c.type}
                                            </>
                                        }
                                    </td>
                                    <td>{c.job}</td>
                                    <td>{c.nationality}</td>
                                    <td>
                                        {c.category != "0" && <b>{c.category}</b>}
                                        {/*c.reason == 0 && <span>VISITE ANNUELLE</span>*/}
                                        {/*c.reason == 1 && <span>PRE-AMBAUCHE</span>*/}
                                        {/*c.reason == 2 && <span>PERMIS DE TRAVAIL</span>*/}
                                        {/*c.reason == 3 && <span>JOURNALIER</span>*/}                                   
                                    </td> 
                                    <td>
                                        {c.mobile_first} 
                                    </td>
                                    <td>{c.company.label}</td>
                                    <td>
                                    {c.conclusion && (c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                }
                                    </td>
                                    <td>
                                        {c.conclusion && c.conclusion.mr_conclusion}
                                    </td>
                                    <td>
                                        {c.conclusion && c.conclusion.mr_recommandation}
                                    </td>
                                    <td>
                                        {c.user && c.user.firstname+" "+c.user.lastname} 
                                    </td>
                                </tr>
                            )}
                    </tbody>
                </Table>
                </Col>  
            </Row>
        </Container>
    );
};

export default History;