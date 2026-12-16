import React, {useState} from "react";
import {Menu } from "antd";
import {Link, useNavigate} from 'react-router-dom';
import Common from "../includes/Common";
import {Power, HouseFill, Image, CapsulePill, Activity, CalendarWeekFill, Calendar3, ClockHistory, BuildingFill, CashStack, BinocularsFill, PersonCheck, AwardFill, PersonLinesFill, LungsFill, PersonVcardFill, Speedometer, Clipboard2PulseFill, Building, CheckCircleFill, PieChartFill, PeopleFill, GearFill, EarFill, EyeFill, HeartPulseFill, Eyedropper} from 'react-bootstrap-icons';

const {SubMenu} = Menu;
const UserNavBar = ({handleMenuClose})=>{  
    const navigate = useNavigate();  
    const [current, setCurrent] = useState(localStorage.getItem("currentKey")) ;
    const  handleClick = e => {      
        setCurrent(e.key);   
        localStorage.setItem("currentKey", e.key);
        if(e.key == 'quit'){  
            axios.post(Common.baseApiUrl+'sulogout')  
            .then(response => {           
                if(response.data.status == 200 ){
                localStorage.clear();
                navigate('/');
                }  
            }).catch(error => { 
            });      
        } 
        };
    const user = Common.currentUser; 
    return(             
            <Menu theme="dark" style={{background: "#A9675C"}} onClick={handleClick} selectedKeys={current} mode="vertical">       
                {(Common.currentUser.role == 901 || Common.currentUser.role == 101) && 
                    <Menu.Item key="dash" icon={<Speedometer size={22}/>}>  
                        <Link to='/home/dashboard'><b>TAB. DE BORD</b></Link>      
                    </Menu.Item>  
            }
                {(Common.currentUser.role == 1 || Common.currentUser.role == 10 || Common.currentUser.role == 101 || Common.currentUser.role == 102 || Common.currentUser.role == 901) && 
                    <Menu.Item key="cashier" icon={<HouseFill size={22}/>}>    
                        <Link to='/home/cashier'><b>ID Candidats</b></Link>    
                    </Menu.Item>    
                } 
                {(Common.currentUser.role == 2 || Common.currentUser.role == 21 ||  Common.currentUser.role == 901) &&  
                    <Menu.Item key="lab" icon={<Eyedropper size={22}/>}>  
                        <Link to='/home/laboratoire'><b>LABORATOIRE</b></Link>         
                    </Menu.Item>      
                }
                {(Common.currentUser.role == 3 || Common.currentUser.role == 31 || Common.currentUser.role == 4 || Common.currentUser.role == 5 || Common.currentUser.role == 6 || Common.currentUser.role == 10 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&
                    <SubMenu key="exp" icon={<BinocularsFill size={28} />} title={<b>EXPLORATION</b>}>
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 5 || Common.currentUser.role == 6 || Common.currentUser.role == 10 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                            <Menu.Item key="audio" icon={<EarFill size={22}/>}>  
                                <Link to='/home/audio'><b>TESTE AUDIO</b></Link>            
                            </Menu.Item>      
                        } 
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 4 || Common.currentUser.role == 6 || Common.currentUser.role == 10 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                            <Menu.Item key="visio" icon={<EyeFill size={22}/>}>  
                                <Link to='/home/visio'><b>TESTE VISIO</b></Link>           
                            </Menu.Item>       
                        }
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 6 || Common.currentUser.role == 10 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                            <Menu.Item key="spiro" icon={<LungsFill size={22}/>}>  
                                <Link to='/home/spiro'><b>SPIROMETRIE</b></Link>             
                            </Menu.Item>       
                        }
                    </SubMenu> 
                }
                {(Common.currentUser.role == 3 || Common.currentUser.role == 31 || Common.currentUser.role == 901) &&   
                            <Menu.Item key="qmed" icon={<Clipboard2PulseFill size={22}/>}>
                                <Link to='/home/consultations'><b>QUESTIONNAIRES</b></Link>        
                            </Menu.Item>       
                        }
                {(Common.currentUser.role == 8 || Common.currentUser.role == 901) &&  
                    <Menu.Item key="im" icon={<Image size={22}/>}> 
                        <Link to='/home/imagerie'><b>RADIOGRAPHIE</b></Link>             
                    </Menu.Item>       
                } 
                {(Common.currentUser.role == 3 || Common.currentUser.role == 10 || Common.currentUser.role == 31 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                    <Menu.Item key="vaccin" icon={<PersonCheck size={22}/>}>     
                        <Link to='/home/vaccin'><b>VACCINATION</b></Link>              
                    </Menu.Item>      
                }
                {(Common.currentUser.role == 3 ||  Common.currentUser.role == 31 ||  Common.currentUser.role == 6 || Common.currentUser.role == 10 || Common.currentUser.role == 901 || Common.currentUser.role == 61) &&  
                    <Menu.Item key="ecg" icon={<HeartPulseFill size={22}/>}>   
                        <Link to='/home/ecg'><b>ELECTRO-CARDIOGRAMME</b></Link>                 
                    </Menu.Item>      
                } 
                {(Common.currentUser.role == 7 || Common.currentUser.role == 901) &&  
                    <Menu.Item key="hr" icon={<PersonLinesFill style={{color: "#FFFFFF"}} size={22}/>}>  
                        <Link to='/home/hrview'><b>PARTENAIRES</b></Link>         
                    </Menu.Item>           
                }
                {(Common.currentUser.role == 3 || Common.currentUser.role == 31 || Common.currentUser.role == 901 || Common.currentUser.role == 102) &&
                    <SubMenu key="process" icon={<Activity size={28} />} title={<b>TRAITEMENT</b>}>   
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 31 || Common.currentUser.role == 901 || Common.currentUser.role == 102) &&  
                            <Menu.Item key="cert" icon={<AwardFill style={{color: "#FFFFFF"}} size={22}/>}>   
                                <Link to='/home/conclusion'><b>DOSSIERS MEDICAUX</b></Link>           
                            </Menu.Item>       
                        }
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 31 ||Common.currentUser.role == 901 || Common.currentUser.role == 102) &&  
                            <Menu.Item key="valid" icon={<ClockHistory style={{color: "#FFFFFF"}} size={22}/>}>  
                                <Link to='/home/validated'><b>DOSSIERS VALIDES</b></Link>           
                            </Menu.Item>       
                        } 
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 31|| Common.currentUser.role == 901) &&  
                            <Menu.Item key="history" icon={<CheckCircleFill style={{color: "#FFFFFF"}} size={22}/>}>   
                                <Link to='/home/history'><b>HISTORIQUES CANDIDATS</b></Link>           
                            </Menu.Item>       
                        } 
                        {(Common.currentUser.role == 3 || Common.currentUser.role == 31 || Common.currentUser.role == 901 || Common.currentUser.role == 102) &&  
                            <Menu.Item key="ev" icon={<PersonVcardFill size={22}/>}>
                                <Link to='/home/evolution'><b>CANDIDATS</b></Link>         
                            </Menu.Item>        
                        }
                    </SubMenu>
                }
                {(Common.currentUser.role == 101 || Common.currentUser.role == 10 || Common.currentUser.role == 3 || Common.currentUser.role == 31 || Common.currentUser.role == 901) &&  
                    <Menu.Item key="certs" icon={<AwardFill style={{color: "#FFFFFF"}} size={22}/>}>   
                        <Link to='/home/certs'><b>DOCUMENTS</b></Link>            
                    </Menu.Item>       
                }  
                {(Common.currentUser.role == 10 || Common.currentUser.role == 101 || Common.currentUser.role == 102 || Common.currentUser.role == 901) &&
                    <SubMenu key="adm" icon={<BuildingFill size={28} />} title={<b>ADMINISTRATION</b>}>
                        {(Common.currentUser.role == 10 || Common.currentUser.role ==102 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&
                            <Menu.Item key="appoint" icon={<CalendarWeekFill size={22}/>}>
                                <Link to='/home/appointments'><b>RENDEZ-VOUS</b></Link>         
                            </Menu.Item>       
                        }
                        {(Common.currentUser.role == 102 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                            <Menu.Item key="fact" icon={<CashStack size={22}/>}> 
                                <Link to='/home/facturation'><b>FACTURATION</b></Link>           
                            </Menu.Item>       
                        }
                        {(Common.currentUser.role == 10 || Common.currentUser.role == 102 || Common.currentUser.role == 101 || Common.currentUser.role == 901) && 
                            <Menu.Item key="comps" icon={<Building size={22}/>}>
                                <Link to='/home/companies'><b>SOCIETES</b></Link>         
                            </Menu.Item>      
                        }
                        {(Common.currentUser.role == 10 || Common.currentUser.role == 102 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                            <Menu.Item key="rh" icon={<PeopleFill size={22}/>}>
                                <Link to='/home/hr'><b>R. HUMAINES</b></Link>        
                            </Menu.Item>       
                        }
                        {( Common.currentUser.role == 10 || Common.currentUser.role == 102 || Common.currentUser.role == 101 || Common.currentUser.role == 901) &&  
                            <Menu.Item key="pva" icon={<Calendar3 size={22}/>}>
                                <Link to='/home/vaplanning'><b>PLAN V. AN</b></Link>        
                            </Menu.Item>       
                        }
                    </SubMenu>
                }
                {(Common.currentUser.role == 901) &&    
                    <Menu.Item key="users" icon={<PeopleFill style={{color: 'FBB91D'}} size={22}/>}>     
                        <Link to='/home/users'><b>UTILISATEURS</b></Link>    
                    </Menu.Item>   
                } 
                <Menu.Item key="accountconfig" icon={<GearFill style={{color: 'FBB91D'}} size={22}/>}>  
                        <Link to='/home/accountconfig'><b> MON COMPTE</b></Link>     
                </Menu.Item>  
                <Menu.Item key="quit" icon={<Power style={{color: '#B7403F'}} size={26}/>}> 
                </Menu.Item>     
            </Menu>
    );  
    }
    export default UserNavBar;