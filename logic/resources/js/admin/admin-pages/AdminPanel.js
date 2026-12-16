import React, {useState} from 'react';
import { Layout, Menu} from 'antd';
import {
  PeopleFill,
  Speedometer,
  MegaphoneFill,
  DoorOpenFill,
  CashCoin,
  PieChartFill,
  Power
} from 'react-bootstrap-icons';
import { Link, Outlet } from "react-router-dom";  
import { Container, Col, Row } from 'react-bootstrap';
import Common from '../../components/includes/Common';
import {useNavigate} from 'react-router-dom';

const { Header, Content, Footer, Sider } = Layout; 
const { SubMenu } = Menu;   
 
const AdminPanel = () => {
  const [collapsed, setCollapsed] = useState(true);
  const navigate = useNavigate();
  const onCollapse = collapsed => {
    setCollapsed(collapsed);
  };
  const hClick = (e) => {
    if(e.key == 'quit'){
      axios.post(Common.baseApiUrl+'sulogout')
      .then(response => {
          if(response.data.status == 200 ){
            localStorage.removeItem('adminData');
            navigate('/az/auth');
          } 
      }).catch(error => {

      });
    }
  }
    return ( 
      <Layout style={{ minHeight: '100vh' }}>
        <Sider style={{background: '#FFFFFF'}} collapsible collapsed={collapsed} onCollapse={onCollapse}>
          
          <Menu onClick={hClick} theme="light" defaultSelectedKeys={['dash']} mode="inline">
            <Menu.Item key="dash" icon={<Speedometer size={24}/>}>
              <Link to='#'>Tableau de bord</Link>
            </Menu.Item>
            <Menu.Item icon={<PeopleFill size={24} />} key="user">
              <Link to='#'>Utilisateurs</Link>
            </Menu.Item>
            <SubMenu key="ads" icon={<MegaphoneFill size={24} />} title="Avis">
              <Menu.Item key="newad">
                  <Link to='#'>Lancer un avis</Link>
              </Menu.Item>
              <Menu.Item key="adslist">
                  <Link to='#'>Liste des avis</Link>
              </Menu.Item>
            </SubMenu>
            <SubMenu key="comps" icon={<DoorOpenFill size={24} />} title="Entreprises">
              <Menu.Item key="newcomp">
                  <Link to='#'>Ajouter</Link>
              </Menu.Item>
              <Menu.Item key="complist">  
                  <Link to='#'>Entreprises</Link>  
              </Menu.Item>
            </SubMenu>
            <Menu.Item icon={<CashCoin size={24} />} key="cash">
              <Link to='#'>Transactions</Link> 
            </Menu.Item>  
            <SubMenu key="reports" icon={<PieChartFill size={24} />} title="Rapports">
              <Menu.Item key="mact">
                  <Link to='#'>Activité details</Link>
              </Menu.Item>  
            </SubMenu>
            <Menu.Item key="quit" icon={<Power size={24} />}>
                  <Link to='#'>Quitter</Link>
              </Menu.Item> 
          </Menu>
        </Sider>  
        <Layout className="site-layout">
          <Header className="site-layout-background" style={{ padding: 0 }} >
          <Container>
            <Row> 
                <Col>     
                <div style={{width: '50px'}}>
                  <img src='drawables/l14.png' style={{width: '100%'}}/>
                </div>
                </Col>
            </Row>   
          </Container>  
          </Header>
          <Content style={{ margin: '0 16px' }}>
                  <Outlet/>   
          </Content>
          <Footer style={{ textAlign: 'center' }}>GuisoftLab ©2022 Tous droits réservés</Footer>
        </Layout>
      </Layout>
    );
}
export default AdminPanel;