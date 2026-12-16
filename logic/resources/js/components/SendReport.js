import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col, Table} from 'react-bootstrap';
import {Skeleton, Button, Space, Popover, Statistic, Form, Select, notification, DatePicker, Alert, Tag} from 'antd';
import {XLg, ThreeDots, PeopleFill, PersonFillCheck, XCircleFill, CheckCircleFill, PersonFillExclamation, EnvelopeCheckFill, EnvelopeExclamationFill, ForwardFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment";  
import moment from "moment";
const {RangePicker} = DatePicker;
import { Chart } from "react-google-charts";
  
const SendReport = ({companies}) => {
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [from, setFrom] = useState(moment().startOf("week").format());
    const [to, setTo] = useState(moment().endOf("week").format());
    const [customers, setCustomers] = useState([]);
    const [stats, setStats] = useState(null);
    const [open, setOpen] = useState(false);
    const ref = useRef(); 
    const [form] = Form.useForm();

    const handleOpenChange = (newOpen) => {
        setOpen(newOpen);
    };
    const loadData = (data = null) => { 
        setIsDataLoading(true);
        axios.post(`${Common.baseApiUrl}getperiodiccompanycostumers`, {  
            company_id: data == null ? 0 : data.company_id, 
            user_id: Common.currentUser.id,  
            from: data == null ? from : moment(data.period[0].$d).format(),  
            protocole : data == null ? "0" : data.protocole,
            to: data == null ? to : moment(data.period[1].$d).format(), 
            candidate_code: 'undefined',    
        }).then(response => {  
                if(response.data.status == 200) {
                    setCustomers(response.data.customers);  
                }else{
                    notification.error({message: "Erreur", description: response.data.message, delay: 4});     
                }
            }).catch(error => {  
                notification.error({message: "Erreur", description: "Une erreur est survenue", delay: 4}); 
            }).finally(() => {
                setIsDataLoading(false); 
            });  
    }
    useEffect(() => { 
        form.setFieldsValue({
            protocole: "0",
            company_id: 0,
        });
        loadData();  
    }, [])  
    return( 
        <>
            <Container>
                <Row>
                    <Col lg={12} md={12}>
                        <div style={{padding: "12px", background: "#FFFFFF", borderRadius: "6px", boxShadow: "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px"}}>
                        <Space direction="horizontal">
                            <Tag color="#f50">Période du <Moment date={from} format="DD/MM/YYYY HH:mm"/> au <Moment date={to} format="DD/MM/YYYY HH:mm"/></Tag>
                            <Popover 
                                placement="topLeft" 
                                open={open} 
                                trigger="click" 
                                onOpenChange={handleOpenChange}        
                                title="FILTRES"  
                                content={
                                    <Form form={form} layout="vertical" onFinish={(values) => {
                                        loadData(values);
                                    }}>  
                                        <Space direction="vertical">
                                            <Form.Item label="Société" name="company_id">
                                                <Select options={companies} style={{width: "100%"}}/> 
                                            </Form.Item>   
                                            <Form.Item name="protocole">
                                                <Select 
                                                    placeholder="Protocole"
                                                    options={[
                                                    {value: "0" , label: "Tout"},
                                                    {value: "rio" , label: "RIO"},
                                                    {value: "mv" , label: "MV"}
                                                ]} style={{width: "100%"}}/>  
                                            </Form.Item>   
                                            <Form.Item name="period" rules={[{required: true, message: "Veuillez choisir une période"}]}>
                                                <RangePicker/>    
                                            </Form.Item>    
                                            <Space direction="horizontal">
                                                <Form.Item>
                                                    <Button type="primary" htmlType="submit"><b>FILTRER</b></Button>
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
                            </Space>
                            <br/><br/>
                            <Row>
                                <Col lg={8} md={8}>
                                    <Row>
                                        <Col lg={4} md={4} sm={6}>
                                            <div style={{padding: "9px", borderRadius: "4px", background: "#E6EDEE"}}>
                                                <Statistic prefix={<PeopleFill size={35}/>} title={<b>Total Reçu</b>} value={customers.length}/>
                                            </div>
                                        </Col>
                                        <Col lg={4} md={4} sm={6}>
                                            <div style={{padding: "9px", borderRadius: "4px", background: "#ECEEE6"}}>
                                                <Statistic  prefix={<PersonFillExclamation style={{color: "#A97D5C"}} size={35}/>} title={<b>En attente validation</b>} value={customers.filter(c => c.status == 0).length}/>
                                            </div>
                                        </Col>
                                        <Col lg={4} md={4} sm={6}>
                                            <div style={{padding: "9px", borderRadius: "4px", background: "#EEEBEB"}}>
                                                <Statistic prefix={<PersonFillCheck style={{color: "#437D6C"}} size={35}/>} title={<b>Total validé(s)</b>} value={customers.filter(c => c.status == 1).length}/>
                                            </div>
                                        </Col> 
                                    </Row>
                                    <br/>
                                    <Row>
                                        <Col lg={4} md={4} sm={6}>
                                            <div style={{padding: "9px", borderRadius: "4px", background: "#EEECEC"}}>
                                                <Statistic prefix={<EnvelopeExclamationFill style={{color: "#A97D5C"}} size={35}/>} title={<b>Attend d'envoie</b>} value={customers.filter(c => c.status == 1 && c.conclusion && c.conclusion.last_send_at == null).length}/>
                                            </div>
                                        </Col>
                                        <Col lg={4} md={4} sm={6}>
                                            <div style={{padding: "9px", borderRadius: "4px", background: "#EDECEE"}}>
                                                <Statistic prefix={<EnvelopeCheckFill style={{color: "#437D6C"}} size={35}/>} title={<b>Envoyé(s)</b>} value={customers.filter(c => c.conclusion &&  c.conclusion.last_send_at != null).length}/>
                                            </div>
                                        </Col>
                                        <Col lg={4} md={4} sm={6}>
                                            <div style={{padding: "9px", borderRadius: "4px", background: "#EEECEC"}}>
                                                <Statistic prefix={<ForwardFill style={{color: "#9D4B4B"}} size={35}/>} title={<b>Reféré(s)</b>} value={customers.filter(c => c.status == 2).length}/>
                                            </div>
                                        </Col>
                                    </Row>
                                    <br/>
                                </Col> 
                                <Col lg={4} md={4}>
                                    <Chart
                                        chartType="PieChart"
                                        data={[
                                            ["item", "value"],
                                            ["Attente validation", customers.filter(c => c.status == 0).length],
                                            ["Total Validés", customers.filter(c => c.status == 1).length],
                                            ["Attente envoie", customers.filter(c => c.status ==1 && c.conclusion != null && c.conclusion.last_send_at == null).length],
                                            ["Total Envoyés", customers.filter(c =>c.conclusion != null &&  c.conclusion.last_send_at != null).length],
                                            ["Total Reférés", customers.filter(c => c.status == 2).length],
                                          ]} 
                                        colors={[ "#9F8AD1",  ]}
                                        width="100%"
                                        height="300px"  
                                        options={{
                                            title: "Traitement des dossiers",
                                            legend: { position: "bottom" },  
                                            colors: ["#A9675C", "#6F8B8A" , "#8AD1C2", "#D18A99", "#BCD18A",], 
                                            lineWidth: 1,  
                                            is3D: true,
                                            pieStartAngle: 100, // Rotates the chart
                                            sliceVisibilityThreshold: 0.02,
                                            animation: {
                                            duration: 5000,
                                            easing: "out",
                                            },
                                        }}
                                        />
                                </Col>
                            </Row>
                        </div>
                        <br/>
                        <div style={{padding: "12px", background: "#FFFFFF", borderRadius: "6px", boxShadow: "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px"}}>
                        <br/>
                                    <Table responsive striped bordered>
                                        <thead>
                                            <tr>
                                                <th>Reçu le</th>
                                                <th>Code D.</th>
                                                <th>Cat.</th> 
                                                <th>Nom</th> 
                                                <th>Valid.</th>
                                                <th>Cert.</th>
                                                <th>Envoyé</th>
                                                <th>Envoyé le</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {customers.map(c =>
                                                <tr key={c.id}>
                                                    <td><Moment date={c.created_at} format="DD/MM/YYYY"/></td>
                                                    <td>{c.candidate_code}</td>
                                                    <td>{(c.category != 0 && c.category != 1) && c.category}</td> 
                                                    <td>{c.name}</td>
                                                    <td>{c.status == 1 ? <CheckCircleFill style={{color: "#4B9D78"}} size={12}/> : <XCircleFill style={{color: "#9D614B"}} size={12}/>}</td>
                                                    <td>{(c.conclusion != null && c.conclusion.file != null) ? <CheckCircleFill style={{color: "#4B9D78"}} size={12}/> : <XCircleFill style={{color: "#9D614B"}} size={12}/>}</td>
                                                    <td>{(c.conclusion != null && c.conclusion.last_send_at != null) ? <CheckCircleFill style={{color: "#4B9D78"}} size={12}/> : <XCircleFill style={{color: "#9D614B"}} size={12}/>}</td>
                                                    <td>{c.conclusion!=null && (c.conclusion.last_send_at == null ? "" : <Moment date={c.conclusion.last_send_at} format="DD/MM/YYYY"/>)}</td>
                                                </tr>  
                                            )} 
                                        </tbody> 
                                    </Table> 
                        </div>
                        <br/>
                        {isDataLoading==true && <Skeleton active={true}/>}  
                    </Col>
                </Row>
            </Container>  
        </> 
    );
}
export default SendReport;