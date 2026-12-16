import React, {useState, useEffect} from 'react';
import { Layout, Menu, Drawer, Button, Statistic, Descriptions, DatePicker} from 'antd';
import { 
  List, EmojiSmileFill
} from 'react-bootstrap-icons';
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";  
import { Container, Col, Row } from 'react-bootstrap';
import Common from '../components/includes/Common'; 

const { Header, Content, Footer, Sider } = Layout;      
const {RangePicker}  = DatePicker;
 
const CompanyReports = () => {    
  const navigate = useNavigate();
  const {userid} = useParams();
  const [user, setUser] = useState(Common.currentUser);
  const [authProcessing, setAuthProcessing] = useState(true);

  useEffect(() => {
    let uid = Common.currentUser!=null ? Common.currentUser.id : userid ;
    axios.post(Common.baseApiUrl+'authenticateuser', {id : uid}) 
      .then(response => {
        setAuthProcessing(false);
        if(response.data.authenticated == true){ 
            setUser(response.data.user);
            localStorage.setItem('userData', JSON.stringify(response.data.user)); 
        }else{
          navigate('/');  
        } 
      }).catch(error => { 

      });
    if(user == null) {
      setUser(Common.currentUser);
    }
  }, [])   
    return ( 
      <>
      {user!=null ? 
          <Layout style={{ minHeight: '100vh' }}> 
        <Layout className="site-layout">
          <Header className="site-layout-background" style={{ padding: 0 }} >
          <Container>
            <Row>   
                <Col lg={2} md={2} sm={2} xs={3}>           
                  <div style={{width: '80px'}}>  
                    <img src='drawables/gsl_logo.png' style={{width: '100%'}}/>    
                  </div>     
                </Col>  
                <Col lg={4} md={5} sm={6} xs={6}>    
                    <RangePicker/> 
                </Col>     
                <Col lg={{span: 4, offset: 0}} md={{span: 4, offset: 0}} sm={{span: 4, offset: 0}} xs={{span: 5, offset: 0}}>
                  <b><EmojiSmileFill size={25}/> {user!=null && ' '+user.firstname} , bonjour</b>     
                </Col>          
            </Row>       
          </Container>    
          </Header>  
          <Content style={{ margin: '0 16px' ,  paddingTop: '30px'}}> 
            <Container>
              <Row>
                <Col lg={8} md={9}> 
                  <div className='cool-radius' style={{backgroundColor: '#2658A4'}}>
                    <Descriptions title={<b>INFOS Entreprise</b>}>

                    </Descriptions>
                  </div>
                  <Row>
                    <Col lg={6} md={6} sm={6}>
                      <div className='cool-radius white-bg'>
                        <Statistic prefix="GNF" valueStyle={null} title={<b>Facture totale</b>} value={2000000}/>
                      </div> 
                    </Col>
                    <Col lg={6} md={6} sm={6}>
                      <div className='cool-radius white-bg'>
                        <Statistic valueStyle={null} title={<b>Nbre Consultations</b>} value={20}/>
                      </div> 
                    </Col>
                  </Row>
                </Col>
              </Row>  
            </Container>       
          </Content> 
          <Footer style={{ textAlign: 'center' }}>GuisoftLab ©2022 Tous droits réservés</Footer> 
        </Layout>  
      </Layout>
    :
    <></>
}
      </>
    ); 
}
export default CompanyReports;