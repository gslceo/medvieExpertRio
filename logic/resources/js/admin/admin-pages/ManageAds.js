import React, {useState, useEffect} from "react";
import {Table, Spinner} from 'react-bootstrap';
import axios from 'axios';
import Common from "../../components/includes/Common";
import {Skeleton, Button, Form, Input, DatePicker} from 'antd';
import {Link} from 'react-router-dom';
import {EyeFill, TrashFill, PenFill} from 'react-bootstrap-icons';
import moment from 'moment'; 

const {RangePicker} = DatePicker;
const ManageAds = () => {
    const [adsList, setAdsList] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [loadingMoreData, setLoadingMoreData] = useState(false); 
    const [limit, setLimit] = useState(3);
    const [offset, setOffset] = useState(0);  

    const loadAds = () => {
        setLoadingData(true);
        let request = axios.post(Common.baseApiUrl+'getads/'+limit.toString()+'/'+offset.toString()) ;
        request.then(response => { 
            setLoadingData(false);
            if(response.data.status==200){ 
                setAdsList(response.data.ads);
                setOffset(offset+limit);  
            }
        }).catch(error => {
            setLoadingData(false); 
            console.log('Une erreur est survenue'); 
        });
    }
    const  loadMore = async () => {
        setOffset(offset+limit); 
        setLoadingMoreData(true); 
        await axios.post(Common.baseApiUrl+'getads/'+limit.toString()+'/'+offset.toString())
        .then(response => { 
            setLoadingMoreData(false);
            if(response.data.status==200){ 
                setAdsList(adsList.concat(response.data.ads));
            }
        }).catch(error => { 
            setLoadingMoreData(false);
            console.log('Une erreur est survenue'); 
        });
    }
    useEffect(() => {
        loadAds();
    }, []); 
    const onFinish = (values) => {
        //setAdsList([]);
        //setLoadingData(true);
        let formData = new FormData();
        formData.append('from', values.period[0]._d);
        formData.append('to', values.period[1]._d); 
        formData.append('user', values.user);
        console.log(values.period[0]._d);  
    }
    return(   
        <div className="data-container"> 
            <div className="admin-filter-box cool-radius white-bg">
                    <Form layout='inline' onFinish={onFinish}>
                        <Form.Item name='period' label='Periode'>
                            <RangePicker 
                                ranges={{
                                    'Ajourdhui': [moment(), moment()],
                                    'Ce Mois-ci': [moment().startOf('month'), moment().endOf('month')],
                                  }}
                                  format="DD/MM/YYYY HH:mm" 
                                showTime/> 
                        </Form.Item>
                        <Form.Item name='user' label='Utilisateur'> 
                            <Input/>
                        </Form.Item>
                        <Form.Item name='submit'>
                            <Button type='primary' htmlType='submit'>Trouver</Button>
                        </Form.Item>
                    </Form>
            </div>
            {adsList.length ? 
            <>
                <Table responsive>
                <thead>
                    <tr> 
                        <th>#</th> 
                        <th>Titre</th>
                        <th>Description</th>
                        <th>Lieu</th>
                        <th>Telephone</th>
                        <th>Utilisateur</th>
                        <th></th>
                        <th></th> 
                        <th></th> 
                    </tr>
                </thead>
                <tbody>
                    {adsList.map(ad =>
                        <tr key={ad.id}>
                            <td>{ad.id}</td>     
                            <td><Link to='#'>{ad.adlabel.substring(0, 64)} ...</Link></td>
                            <td>{ad.addescription.substring(0, 64)} ...</td>
                            <td>{ad.adplace}</td>   
                            <td>{ad.adphone.slice(3)}</td>   
                            <td>{ad.user.mobile.slice(3)}</td> 
                            <td><Button type='link' icon={<EyeFill size={21}/>} href='#'/></td>
                            <td><Button type='link' icon={<PenFill size={21}/>} href='#'/></td>
                            <td><Button type='link' icon={<TrashFill size={21}/>} href='#'/></td>
                        </tr>
                        )}
                </tbody>
                </Table>  
                <div className="load-more-box">
                    <br/>
                    {loadingMoreData && <Spinner animation='grow' variant='info'/>}
                    <br/>
                    <Button className='borderless' type='default' onClick={loadMore}>Voir plus</Button>
                </div>       
            </>
            :
            <>
            {loadingData ? 
                <Skeleton active={true}/>  
                :
            <div>
                Aucune donnée
            </div>
            } 
            </>   
        }
        </div>
    )
} 
export default ManageAds; 