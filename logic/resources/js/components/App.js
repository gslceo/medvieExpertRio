import React from 'react';
import ReactDOM from 'react-dom';
import LandingPage from '../pages/LandingPage';
import "../../less/app.less";
import 'bootstrap/dist/css/bootstrap.min.css';   
import { Provider } from 'react-redux'; 
import store from '../redux/store';
import { PrivateRoute } from './PrivateRoute';
import {HashRouter as Router, Route, Routes } from 'react-router-dom';  
import Home from '../pages/Home'; 
import Dashboard from '../pages/Dashboard';
import Reports from '../pages/Reports';
import PlatformUsersManagement from '../pages/PlatformUsersManagement';
import AccountConfig from '../pages/AccountConfig';
import Cashier from '../pages/Cashier';
import ImportCandidates from '../pages/ImportCandidates';
import {ConfigProvider} from 'antd';
import Consultations from '../pages/Consultations';
import Departments from '../pages/Departments';
import Companies from '../pages/Companies';
import Laboratoire from '../pages/Laboratoire';
import CompanyReports from '../pages/CompanyReports';
import PatientPage from '../pages/PatientPage';
import Imagerie from '../pages/Imagerie';
import Facturation from '../pages/Facturation';
import Audio from '../pages/Audio';
import Visio from '../pages/Visio';
import Vaccin from '../pages/Vaccin';
import Drug from '../pages/Drug';
import Evolution from '../pages/Evolution';
import Conclusion from '../pages/Conclusion';
import CheckResult from './CheckResult';
import Spirometrie from '../pages/Spirometrie';
import HrView from '../pages/HrView';
import Hr from '../pages/Hr';
import Ecg from '../pages/Ecg';
import Validated from '../pages/Validated';
import History from '../pages/History';
import Certificates from '../pages/Certificates';
import Appointments from '../pages/Appointments';
import VaPlanning from '../pages/VaPlanning';
import EmployeeId from '../pages/EmployeeId';
 
function App() {  
    return (   
        <ConfigProvider
        theme={{
        token: {
            colorPrimary: '#695C5C',  
            colorLink: '#88534A',
        },
        }}
    >
       <Router>  
            <Routes> 
                <Route exact path='/' element={<PrivateRoute children={<LandingPage/>}/>}/>      
                <Route path='/bonjour' element={<LandingPage/>}/>   
                <Route path="/company/:company_id" element={<CompanyReports/>}/>
                <Route path="/check/:id" element={<CheckResult/>}/>
                <Route path="/employeeinfo/:id" element={<EmployeeId/>}/>
                <Route path='home' element={<Home/>}>   
                    <Route path='/home' element={<Dashboard/>}/>
                    <Route path='importcandidates' element={<ImportCandidates/>}/>
                    <Route path='/home/:userid' element={<Dashboard/>}/>
                    <Route path="patient/:pid" element={<PatientPage/>}/> 
                    <Route path='dashboard' element={<Dashboard/>}/>
                    <Route path="hrview" element={<HrView/>}/>  
                    <Route path='cashier' element={<Cashier/>}/> 
                    <Route path='consultations' element={<Consultations/>}/>  
                    <Route path='laboratoire' element={<Laboratoire/>}/>     
                    <Route path='imagerie' element={<Imagerie/>}/> 
                    <Route path="spiro" element={<Spirometrie/>}/>
                    <Route path='audio' element={<Audio/>}/>  
                    <Route path='ecg' element={<Ecg/>}/>  
                    <Route path='visio' element={<Visio/>}/>   
                    <Route path='vaccin' element={<Vaccin/>}/>
                    <Route path="hr" element={<Hr/>}/>
                    <Route path='drug' element={<Drug/>}/>  
                    <Route path="validated" element={<Validated/>}/>
                    <Route path='evolution' element={<Evolution/>}/>
                    <Route path='conclusion' element={<Conclusion/>}/>  
                    <Route path="history" element={<History/>}/>
                    <Route path="certs" element={<Certificates/>}/> 
                    <Route path="appointments" element={<Appointments/>}/>
                    <Route path='departments' element={<Departments/>}/>   
                    <Route path='companies' element={<Companies/>}/>    
                    <Route path='accountconfig' element={<AccountConfig/>}/> 
                    <Route path='reports' element={<Reports/>}/>
                    <Route path="facturation" element={<Facturation/>}/>
                    <Route path='users' element={<PlatformUsersManagement/>}/>
                    <Route path="vaplanning" element={<VaPlanning/>}/> 
                </Route>             
            </Routes>                
        </Router>   
        </ConfigProvider>    
    );
}      
export default App;    

if (document.getElementById('app')) {
    ReactDOM.render(
    <Provider store={store}>
        <App/>
    </Provider>    
    , document.getElementById('app'));
}