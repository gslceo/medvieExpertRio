import React, {useState} from "react"; 
import {Container, Row, Col} from 'react-bootstrap';
import {Button, Input} from 'antd';
import DefaultNav from "../components/navbars/DefaultNav";
import Common from "../components/includes/Common";
import Footer from '../components/Footer';
const {Search} = Input;
import {Link} from 'react-router-dom';
const Welcome = ()=>{ 
    const user = Common.currentUser;
    return(
        <>  
           <DefaultNav/>
            <div className='page-container'> 
                <Container>
                    <Row>
                        <Col>  
                            <div className='wel-box wel-top-box-1' style={{background: '#FFFFFF'}}>
                                <h3>Bienvenu, {user.firstname}</h3>
                                <p>Votre numéro mobile à été confirmé avec succès. Vous etes membre de <b>Baramoo.com</b>. Nous sommes convaincu que vous trouverez vos plus belles opportunités professionnelles !</p>
                            </div>    
                        </Col> 
                    </Row> 
                    <Row> 
                    <Col lg={4} md={4}> 
                            <div className='wel-box white-bold' style={{background: '#FE496C'}}>
                                <h3 className='white-bold'>Voir les opportunités</h3>
                                <span className='highlight'>#Job</span>
                                <p> 
                                    Restez à jour sur les differents marchés et cherchez des emplois en ligne. Abonnez-vous aux Alerts opportunités.
                                </p>
                                <Button type='default'><Link to='/'>Commencer</Link></Button>       
                            </div>      
                        </Col>        
                        <Col lg={4} md={4}>
                            <div className='wel-box white-bold' style={{background: '#5FCF85'}}>
                                <h3 className='white-bold'>Ajouter votre entreprise</h3>
                                <span className='highlight'>#Visibilité</span>
                                <p>
                                    Ajouter votre activité et dites-en un peu aux autres utilisateurs. Gagnez plus de clients et plus de notoriété. 
                                </p>
                                <Button type='default'><Link to='/compte/companies'>Ajouter</Link></Button>
                            </div>  
                        </Col>
                        <Col lg={4} md={4}>
                            <div className='wel-box' style={{background: '#63D5DF'}}>
                                <h3 className='white-bold'>Publier une annonce</h3>
                                    <span className='highlight'>#les_affaires</span>
                                <p>
                                    Publier votre premier appel d'offre ou appel à candidature, recevez des candidats ou des offres de service.
                                </p>
                                <Button type='default'><Link to='/compte/ads'>Commencer</Link></Button> 
                            </div> 
                        </Col>   
                    </Row>
                </Container>
           </div>
           <Footer/>
        </>
    );
}
export default Welcome; 
