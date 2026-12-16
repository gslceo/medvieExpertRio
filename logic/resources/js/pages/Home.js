import React, {useState, useEffect} from 'react';
import { Layout, Menu, Drawer, Button} from 'antd';
import {
  XSquareFill,
  PersonPlusFill,
  MenuButtonWideFill,
  List, EmojiSmileFill
} from 'react-bootstrap-icons';
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";  
import { Container, Col, Row } from 'react-bootstrap';
import NewCustomer from '../components/forms/NewCustomer'; 
import UserNavBar from '../components/navbars/UserNavBar';
import Common from '../components/includes/Common'; 

const { Header, Content, Footer, Sider } = Layout;       
  
const Home = () => { 
  const navigate = useNavigate();
  const {userid} = useParams();
  const [user, setUser] = useState(Common.currentUser);
  const [menuDrawerVisible, setMenuDrawerVisible] = useState(false);
  const [ncDrawerVisible, setNcDrawerVisible] = useState(false);
  const [newCustomerCreated, setNewCustomerCreated] = useState(false); 
  const [authProcessing, setAuthProcessing] = useState(true); 
  const [collapsed, setCollapsed] = useState(true);   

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
        <Layout style={{ minHeight: '100vh' }}> 
        <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)} style={{background: '#A9675C'}}> 
        <div
          style={{
            height: 32,
            margin: 16,
            background: 'rgba(255, 255, 255, 0.2)', 
          }}
        /> 
        <div style={{padding: '20px'}}> 
        </div> 
          <UserNavBar/>
        </Sider> 
        <Layout className="site-layout">
          <Header className="site-layout-background" style={{ padding: 0 }} >
          <Container>
            <Row>    
                <Col lg={1} md={1} sm={2} xs={3}>           
                  <div style={{width: '80px'}}>  
                    <img src='drawables/mvl.png' style={{width: '100%'}}/>    
                  </div>     
                </Col>    
                <Col lg={{span: 4, offset: 0}} md={{span: 4, offset: 0}} sm={{span: 4, offset: 0}} xs={{span: 5, offset: 0}}>
                  <b><EmojiSmileFill size={25}/> {user!=null && ' '+user.firstname}</b>     
                </Col>           
            </Row>       
          </Container>    
          </Header>  
          <Content style={{ margin: '0 16px' ,  paddingTop: '30px'}}>  
                  <Outlet context={[newCustomerCreated, setNewCustomerCreated]}/>       
          </Content>   
          <Footer style={{ textAlign: 'center' }}>GuisoftLab ©2022 Tous droits réservés</Footer> 
        </Layout>
        <Drawer
          open={menuDrawerVisible}
          width={230}    
          closeIcon={<XSquareFill size={25}/>} 
          onClose={() => { setMenuDrawerVisible(false) }}
          closable={true}
          placement='left'   
        >  
          <UserNavBar handleMenuClose={() => {setMenuDrawerVisible(false)}}/>  
        </Drawer>   
      </Layout>
        
      </>
    ); 
}
export default Home; 