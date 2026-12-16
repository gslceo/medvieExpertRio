import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Statistic, Button, Skeleton, Divider, Alert, Drawer} from 'antd';
import { Table } from "react-bootstrap";
import Common from "../components/includes/Common"; 
import {CheckCircleFill, SendCheckFill} from "react-bootstrap-icons";
import { Line } from '@ant-design/charts';
import { Chart } from "react-google-charts";
import moment from "moment";
import Moment from "react-moment";
 
import {PersonFill, Cash, WalletFill, AwardFill, PeopleFill} from 'react-bootstrap-icons';

const Dashboard =  () => { 
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [customers, setCustomers] = useState([]);
    const today = new Date(); 
    const date = today.getDate()+'/'+(today.getMonth()+1)+'/'+today.getFullYear();
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [globalFrom, setGlobalFrom] = useState(moment().startOf('month').format());
    const [globalTo, setGlobalTo] = useState(moment().endOf('month').format());
    const [mdata, setMdata] = useState(null);
    const [errorMessage, setErrorMessage] = useState(""); 
    const [showLateFiles, setShowLateFiles] = useState(false);
    const [lateFiles, setLateFiles] = useState([]);  

    useEffect(() => { 
        setIsDataLoading(true);
            axios.get(Common.baseApiUrl+"getkeystats/"+globalFrom+"/"+globalTo+"/"+Common.currentUser.id)
            .then(response => {    
                if(response.data.status == 200) {
                    setMdata(response.data.mdata);  
                    setLateFiles(response.data.lfiles);  
                }else{
                    setErrorMessage(response.data.message);  
                }
            }).catch(error => { 
                setErrorMessage("Une erreur est survenue "+error.toString())   
            }).finally(() => {

            }); 
    },[]);      
    const chartData = [
        ["Mois", "T. Cand.", "D. Valid."],
        ["JAN.", 550, 330],
        ["FEV.", 412, 400],
        ["MAR.", 212, 202],
        ["AVR.", 172, 50],
        ["MAI", 612, 580],
        ["JUIN", 712, 690],
        ["JUIL.", 412, 402],
        ["AOUT", 812, 740],
        ["SEPT.", 512, 340],
        ["OCT.", 712, 618],
        ["NOV.", 612, 500],
        ["DEC.", 412, 240],
      ];

    const statValueClass = {fontSize: '40px', textAlign: 'center', fontWeight: 'bold'};
    const statInvertedClass = {fontSize: '40px', textAlign: 'center', fontWeight: 'bold', color: "#EEE"}; 
    return( 
        <>
            <Container>
                {errorMessage.length>0 &&
                    <Row>
                        <Col>
                            <Alert 
                                type="error" 
                                message={errorMessage} banner/><br/>
                        </Col>
                        <br/><br/>
                    </Row>
                }
                <Row>
                    <Col>
                        {mdata!= null && 
                            <Alert 
                                type="error" 
                                message={<b>Dossiers en retard {lateFiles.length}</b>}
                                action={
                                    <Button size="small" onClick={() => {setShowLateFiles(true)}} type="text"><b>PARCOURIR</b></Button>}
                                    />
                                }
                    </Col>
                </Row>
                <br/>
                <Row>
                    <Col lg={4} md={4} sm={12}>
                        <div style={{background: '#A9675C', borderRadius:"6px", color: '#EEE', padding: "25px 10px 25px 10px"}}>
                        {mdata !=null ? <Statistic prefix={<SendCheckFill size={25}/>} valueStyle={statInvertedClass} title={<b style={{color: '#EEE'}}>Dossier(s) envoyé(s) J</b>} value={mdata.day_sent_count}/> : <Skeleton active={true}/>}
                        </div> 
                    </Col> 
                    <Col lg={4} md={4} sm={12}> 
                        <div style={{background: "#695C5C", borderRadius:"6px", color: "#EEE" , padding: "25px 10px 25px 10px"}}> 
                            {mdata !=null ? <Statistic prefix={<SendCheckFill size={25}/>} valueStyle={statInvertedClass} title={<b style={{color: '#EEE'}}>Dossier(s) envoyé(s) S</b>} value={mdata.week_sent_count}/> : <Skeleton active={true}/>}
                        </div> 
                    </Col>      
                    <Col lg={4} md={4} sm={12}> 
                        <div style={{background: "#6A7872", borderRadius:"6px", color: "#EEE" , padding: "25px 10px 25px 10px"}}> 
                            {mdata !=null ? <Statistic prefix={<SendCheckFill size={25}/>} valueStyle={statInvertedClass} title={<b style={{color: '#EEE'}}>Dossier(s) envoyé(s) M</b>} value={mdata.month_sent_count}/> : <Skeleton active={true}/>}
                        </div> 
                    </Col>      
                </Row>
                <br/>
                <Row>
                    <Col lg={6} md={6} sm={12}>
                        <div className="cool-radius" style={{background: '#CE3C3E', color: '#EEE', padding: "35px 10px 35px 10px"}}>
                        {mdata !=null ? <Statistic prefix={<PeopleFill size={25}/>} valueStyle={statInvertedClass} title={<b style={{color: '#EEE'}}>Total candidats reçu</b>} value={mdata.candidatCount}/> : <Skeleton active={true}/>}
                        </div> 
                    </Col>
                    <Col lg={6} md={6} sm={12}> 
                        <div className="cool-radius white-bg" style={{background: "#FFFFFF", color: "#010101" , padding: "35px 10px 35px 10px"}}> 
                            {mdata !=null ? <Statistic prefix={<AwardFill size={25}/>} valueStyle={statValueClass} title={<b style={{color: '#010101'}}>Total certificats délivrés</b>} value={mdata.certCount}/> : <Skeleton active={true}/>}
                        </div> 
                    </Col>      
                </Row>
                <Row>
                    <Col>
                        <div className="cool-radius white-bg">
                            <Chart
                                chartType="ScatterChart"
                                data={chartData}
                                width="100%"
                                height="300px"  
                                legendToggle
                                options={{
                                    title: "Evolution nouveaux candidats",
                                    legend: { position: "bottom" },
                                    colors: ["#A9675C", "#6F8B8A"],
                                    lineWidth: 1,
                                    animation: {
                                      duration: 5000,
                                      easing: "out",
                                    },
                                  }}
                                />
                        </div>
                    </Col>
                </Row>
                <Row>
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>  
                            {mdata !=null ?<Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b style={{color: '#010101'}}>Total Labo traités</b>} value={mdata.laboCount}/> : <Skeleton active={true}/> }
                        </div>  
                    </Col>
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>
                            {mdata !=null ? <Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b>Total Consultations traités</b>} value={mdata.mcheckCount}/> : <Skeleton active={true}/> } 
                        </div> 
                    </Col> 
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>
                            {mdata !=null ? <Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b>Total Imageries Traités</b>} value={mdata.imCount}/> : <Skeleton active={true}/> } 
                        </div> 
                    </Col> 
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>
                            {mdata !=null ? <Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b>Total Audio testes traités</b>} value={mdata.audioQuestion}/> : <Skeleton active={true}/> } 
                        </div> 
                    </Col> 
                </Row> 
                <Row>
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>
                            {mdata !=null ?<Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b style={{color: '#010101'}}>Total Visio Testes traités</b>} value={mdata.visioCount}/> : <Skeleton active={true}/> }
                        </div> 
                    </Col>
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>
                            {mdata !=null ? <Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b>Total Spirométries traités</b>} value={mdata.spiroCount}/> : <Skeleton active={true}/> } 
                        </div> 
                    </Col> 
                    <Col lg={3} md={3} sm={6}>   
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px"}}>
                            {mdata !=null ? <Statistic prefix={<CheckCircleFill size={13}/>} valueStyle={statValueClass} title={<b>Total Vaccination traités</b>} value={mdata.vaccinCount}/> : <Skeleton active={true}/> } 
                        </div> 
                    </Col> 
                    <Col lg={3} md={3} sm={6}> 
                        <div className="cool-radius white-bg" style={{padding: "35px 10px 35px 10px", background: "#F4B91E"}}> 
                            {mdata !=null ? <Statistic prefix={<CheckCircleFill size={18}/>} valueStyle={statValueClass} title={<b>TOTAL RAPPORT MEDICAUX</b>} value={mdata.mrCount}/> : <Skeleton active={true}/> } 
                        </div>  
                    </Col>   
                </Row>  
                <Divider/> 
            </Container>  
            <Drawer
                title={<b>DOSSIERS DE PLUS DE 6 JOURS AVEC CERTIFICATS INTROUVABLES</b>}
                width="90%"
                destroyOnClose
                open={showLateFiles}
                onClose={() => {setShowLateFiles(false)}}>
                    <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Date</th> 
                                    <th>CODE</th>    
                                    <th>NOM</th>
                                    <th>POSTE</th>
                                    <th>CONTACT</th> 
                                    <th>SOCIETE</th>   
                                </tr> 
                            </thead> 
                            <tbody>
                                {lateFiles.map(c => 
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                        </tr>      
                                    )}
                            </tbody>
                        </Table> 
                </Drawer>
        </>
    ); 
}
export default Dashboard;     