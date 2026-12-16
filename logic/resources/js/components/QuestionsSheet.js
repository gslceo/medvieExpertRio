import React, {useState, useEffect} from "react";
import {Form, Input, Button, DatePicker, Space,InputNumber, Radio, Checkbox, Divider, Alert, message} from 'antd';
import {Container, Row, Col} from 'react-bootstrap';
import Common from "../includes/Common"; 
import moment from 'moment'

const CheckboxGroup = Checkbox.Group;


const QuestionsSheet = ({candidat, handler}) => {

    const [errorMessage, setErrorMessage] = useState('');
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true); 
 
        let formData = new FormData();           
        formData.append('bday', values.bday);
        formData.append('job', values.job);
        formData.append('licenseCategory', values.licenseCategory); 
        formData.append('licenseType', values.licenseType);    
        formData.append('isLastFiveYearHospitalized', values.isLastFiveYearHospitalized);
        formData.append('reasonFiveYearHospitalized', values.reasonFiveYearHospitalized);
        formData.append('isUnderMedication', values.isUnderMedication); 
        formData.append('medicationList', values.medicationList);  
        formData.append('hasDrivingIssue', values.hasDrivingIssue);
        formData.append('doWearGlasses', values.doWearGlasses);  
        formData.append('alcoholFrequency', values.alcoholFrequency); 
        formData.append('alcoholQuantityPerDay', values.alcoholQuantityPerDay); 
        formData.append('doDrugs', values.doDrugs);  
        formData.append('doneAddictionTreatment', values.doneAddictionTreatment);
        formData.append('hasHeartProblem', values.hasHeartProblem);
        formData.append('hasPacemaker', values.hasPacemaker); 
        formData.append('hasViewProblem', values.hasViewProblem);
        formData.append('hasDizziness', values.hasDizziness);  
        formData.append('hasMemoryProblem', values.hasMemoryProblem);
        formData.append('hasSleepTrouble', values.hasSleepTrouble);
        formData.append('didSuddenlySleep', values.didSuddenlySleep);
        formData.append('hasRespiratoryAssist', values.hasRespiratoryAssist); 
        formData.append('hasLostConsciousness', values.hasLostConsciousness);
        formData.append('hasAvc', values.hasAvc);
        formData.append('hasAvcConsequences', values.hasAvcConsequences);
        formData.append('hasTrauma', values.hasTrauma);
        formData.append('hasTraumaConsequences', values.hasTraumaConsequences); 
        formData.append('hasDepression', values.hasDepression);
        formData.append('hasEpilepsy', values.hasEpilepsy); 
        formData.append('epilepsyDate', values.epilepsyDate); 
        formData.append('doDiabete', values.doDiabete);
        formData.append('hasLackOfSugarIssues', values.hasLackOfSugarIssues); 
        formData.append('hasOtherProblem', values.hasOtherProblem);
        formData.append('otherProblemList', values.otherProblemList);    
        formData.append('aid', Common.currentUser.id);
        formData.append('pulse', values.pulse);     
        formData.append('poids', values.poids);
        formData.append('systole', values.systole);
        formData.append('diastole', values.diastole);      
        formData.append('cid', candidat.id);
 
        axios.post(Common.baseApiUrl+'processmedecine', formData)   
            .then(response => {
                if(response.data.status == 200){
                    handler();   
                }else{ 
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                 setErrorMessage('Une erreur est survenue')   
            }).finally(() => {
                setIsFormProcessing(false);
            });
        }
        useEffect(() => { 
            if(candidat.medecineresult_id!=null){              
                form.setFieldsValue({            
                    bday: moment(candidat.medecine_questions.bday), 
                    job: candidat.medecine_questions.job,  
                    licenseCategory: candidat.medecine_questions.licenseCategory,
                    hasTrauma: candidat.medecine_questions.hasTrauma,
                    hasTraumaConsequences: candidat.medecine_questions.hasTraumaConsequences, 
                    licenseType: candidat.medecine_questions.licenseType,
                    isLastFiveYearHospitalized: candidat.medecine_questions.isLastFiveYearHospitalized,
                    reasonFiveYearHospitalized: candidat.medecine_questions.reasonFiveYearHospitalized,
                    isUnderMedication: candidat.medecine_questions.isUnderMedication,
                    medicationList: candidat.medecine_questions.medicationList,
                    hasDrivingIssue: candidat.medecine_questions.hasDrivingIssue,
                    doWearGlasses: candidat.medecine_questions.doWearGlasses,
                    alcoholFrequency: candidat.medecine_questions.alcoholFrequency,
                    alcoholQuantityPerDay: candidat.medecine_questions.alcoholQuantityPerDay,
                    doDrugs: candidat.medecine_questions.doDrugs, 
                    doneAddictionTreatment: candidat.medecine_questions.doneAddictionTreatment,
                    hasHeartProblem: candidat.medecine_questions.hasHeartProblem,
                    hasPacemaker: candidat.medecine_questions.hasPacemaker,   
                    hasViewProblem: candidat.medecine_questions.hasViewProblem, 
                    hasDizziness: candidat.medecine_questions.hasDizziness, 
                    hasMemoryProblem: candidat.medecine_questions.hasMemoryProblem,
                    hasSleepTrouble: candidat.medecine_questions.hasSleepTrouble,
                    didSuddenlySleep: candidat.medecine_questions.didSuddenlySleep,
                    hasRespiratoryAssist: candidat.medecine_questions.hasRespiratoryAssist,
                    hasLostConsciousness: candidat.medecine_questions.hasLostConsciousness,
                    hasAvc: candidat.medecine_questions.hasAvc,
                    hasAvcConsequences: candidat.medecine_questions.hasAvcConsequences,
                    hasDepression: candidat.medecine_questions.hasDepression,
                    hasEpilepsy: candidat.medecine_questions.hasEpilepsy,
                    epilepsyDate: moment(candidat.medecine_questions.epilepsyDate),
                    doDiabete: candidat.medecine_questions.doDiabete,
                    hasLackOfSugarIssues: candidat.medecine_questions.hasLackOfSugarIssues,
                    hasOtherProblem: candidat.medecine_questions.hasOtherProblem,
                    otherProblemList: candidat.medecine_questions.otherProblemList,
                    pulse: candidat.medecine_questions.pulse,
                    poids: candidat.medecine_questions.poids,
                    systole: candidat.medecine_questions.systole,
                    diastole: candidat.medecine_questions.diastole,
                });  
            }else{
                message.error({
                    content: 'Aucune donnée de Questionnaire pour ce patient',
                    delay: 4,
                });
            }
        });  
    return(
        <>
            <Container>
                <Row>
                    <Col>
                        {errorMessage.length>0 && <Alert type="error" message={errorMessage}/>}
                        <br/>
                        <Form form={form} layout='vertical' onFinish={onFinish}> 
                            <h5>INFORMATIONS PERSONNELS</h5>
                            <Divider/>  
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='bday' label='Date de naissance'>
                                        <DatePicker disabled={true}/>      
                                    </Form.Item>  
                                    <Form.Item name='job' label='Profession' rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Input disabled={true}/>   
                                    </Form.Item>
                                </Col>     
                                <Col lg={6} md={6}>
                                    <div className="pad cool-radius" style={{background: '#FFDE08', padding: '10px'}}> 
                                        <p>
                                            <b>RNC : </b>{candidat.rnc}<br/> 
                                            <b>Prénom: </b>{candidat.firstname}<br/> 
                                            <b>Nom: </b>{candidat.lastname}<br/>
                                            <b>Téléphone: </b>{candidat.mobile}<br/>
                                        </p>
                                    </div>
                                </Col>
                            </Row>
                            <h5>INFORMATIONS PERMI\S</h5>
                            <Divider/>
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='licenseCategory' label='CATEGORIE DE PERMIS'>
                                        <CheckboxGroup disabled={true} options={['A', 'B', 'C', 'C1', 'D', 'E', 'F']} value={['D']}/>
                                    </Form.Item>
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='licenseType' label='Type de demande' rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} options={[{label: '1ere émission', value: 1}, {label : 'Transformation', value: 2}, {label: 'Renouvellement', value: 3}, {label: 'Duplicata', value: 4}, {label: 'Extension', value: 5}]}
                                            value={['2']}/>
                                    </Form.Item>
                                </Col>
                            </Row>  
                            <h5>INFOS CONSULTATION</h5>   
                            <Divider/>
                            <Form.Item name='pulse' label='Pouls'>
                                <InputNumber disabled={true} addonAfter='Pulsations/minute'/> 
                            </Form.Item> 
                            <Form.Item name='poids' label='Poids'>
                                <InputNumber disabled={true} addonAfter='Kg'/>  
                            </Form.Item>  
                            <h6>TENSION ARTERIEL</h6>
                            <Space wrap direction='horizontal'>
                                <Form.Item name='systole'>
                                    <InputNumber disabled={true} addonAfter='Systole'/> 
                                </Form.Item> 
                                <span>/</span>
                                <Form.Item name='diastole'> 
                                    <InputNumber disabled={true} addonAfter='Diastole'/> 
                                </Form.Item>  
                                <span>mmHg</span>
                            </Space>      
                            <h5>INFOS SANTE</h5>  
                            <Divider/>
                            <Container>
                                <Row>
                                    <Col lg={6} md={6}>
                                        <Form.Item name='isLastFiveYearHospitalized' label="Ai-je été hospitalisé(e) et/ou opéré(e) au cours des cinq dernières années ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                            <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                        </Form.Item>
                                        <Form.Item name='reasonFiveYearHospitalized' label='Si oui, pour quel motif ?'>
                                            <Input disabled={true}/>    
                                        </Form.Item>
                                    </Col>
                                    <Col lg={6} md={6}>
                                        <Form.Item name='isUnderMedication' label="Est-ce que je prends des médicaments chaque jour ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                            </Form.Item> 
                                            <Form.Item name='medicationList' label='Si oui, lesquels ?'>
                                                <Input disabled={true}/>     
                                        </Form.Item>  
                                    </Col>
                                </Row>
                            </Container>
                            <Form.Item name='hasDrivingIssue' label="Est-ce que je rencontre des difficultés particulières en conduisant ( accrochage ou accident au cours des cinq dernières années, problème pour lire les panneaux, difficulté d’apprécier les vitesses ou les distances, malaise au volant, me trompe souvent de route, suis gêné(e) dans l’exécution de certaines manœuvres...)" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                            </Form.Item> 
                            <Form.Item name='doWearGlasses' label="Est-ce que je porte des lunettes ou des lentilles de contact ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                            </Form.Item> 

                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='alcoholFrequency' label="A quelle fréquence vous arrive t-il de consommer des boissons qui contiennent de l'alcool (vin ou bière ou cidre ou apéritif ou liqueur) ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Jamais', value: 'Jamais'}, {label : 'Tous les jours', value: 'Tous les jours'}, {label: "Moins d'une fois par semaine", value: "Moins d'une fois par semaine"}]}/>
                                    </Form.Item>  
                                    <Form.Item name='alcoholQuantityPerDay' label="Combien de verres buvez-vous au cours d'une journée ordinaire ou vous consommer de l'alcool ?"rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <InputNumber disabled={true}/>  
                                    </Form.Item> 
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='doDrugs' label="Est-ce que je consomme, même occasionnellement des drogues illicites (cannabis, ecstasy, héroïne ou autres)" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item> 
                                    <Form.Item name='doneAddictionTreatment' label="Ai-je déjà été suivie pour des problèmes de consommation d'alcool ou autres drogues ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>        
                                </Col>
                            </Row> 
                            
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasHeartProblem' label="Ai-je déjà eu des problèmes cardiaques, artériel, ou de tension ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasPacemaker' label="Ai-je un pacemaker, un défibrillateur implanté, des stents ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                            </Row>
                            
                            
                            <Form.Item name='hasViewProblem' label="Ai-je des problèmes de vue suivis de manière régulière (glaucome, cataracte, DMLA, autres) ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                            </Form.Item>

                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasDizziness' label="Ai-je parfois des vertiges ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasMemoryProblem' label="Ai-je des trous de mémoires, oublis fréquents, difficultés à me concentrer ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item> 
                                </Col>
                            </Row>
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasSleepTrouble' label="Ai-je des difficultés de sommeil (problèmes d'endormissement, réveil fréquents, sommeil agité) ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='didSuddenlySleep' label="M'est-il déjà arrivé de m'endormir (même très peu de temps) à table, au cours d'une réunion, au cinéma, ou au volant, ou dans d'autres circonstances non appropriées ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                         <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                            </Row>
                            
                            <Form.Item name='hasRespiratoryAssist' label="Ai-je déjà eu des appareillages respiratoires (oxygène, masque pour la nuit, autres) ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                            </Form.Item>

                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasLostConsciousness' label="Ai-je déjà eu des pertes de connaissances, syncope ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasAvc' label="Ai-je déjà été victime d'un accident vasculaire cérébral ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                    <Form.Item name='hasAvcConsequences' label="Si oui y-a-t-il des conséquences aujourd'hui (maux de têtes, vertiges, paralysies, troubles de mémoires ou autres) ?">
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                            </Row>  
                            
                            
                            
                            <Form.Item name='hasTrauma' label="Ai-je déjà été victime d'un traumatisme crânien ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                            </Form.Item>
                            <Form.Item name='hasTraumaConsequences' label="si oui, y'a-t-il des conséquences aujourd'hui (maux de têtes, vertiges, paralysie, troubles de mémoire ou autres) ?">
                                <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                            </Form.Item>
                            
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasDepression' label="Ai-je déjà pris des traitements pour le moral, d'angoisses, une dépression, les nerfs ou le sommeil ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasEpilepsy' label="Ai-je déjà fait une crise d'épilepsie ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>
                                    <Form.Item name='epilepsyDate' label="Si oui, date de la dernière crise">
                                        <DatePicker disabled={true}/> 
                                    </Form.Item>                 
                                </Col>   
                            </Row>   
                             
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='doDiabete' label="Est-ce que je suis soigné(e)pour du diabète ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item> 
                                </Col>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasLackOfSugarIssues' label="Est-ce que j'ai déjà fait des malaises par manque de sucre (hypoglycémies) ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item> 
                                </Col> 
                            </Row> 
                            <Row>
                                <Col lg={6} md={6}>
                                    <Form.Item name='hasOtherProblem' label="Autres problèmes médicaux ?" rules={[{required: true, message: 'Champs obligatoire'}]}>
                                        <Radio.Group disabled={true} optionType="button" buttonStyle="solid" options={[{label: 'Oui', value: 1}, {label : 'Non', value: 0}]}/>
                                    </Form.Item>    
                                    <Form.Item name='otherProblemList' label="Si oui, merci de preciser">
                                        <Input disabled={true}/> 
                                    </Form.Item>         
                                </Col>    
                            </Row>   
                            <Form.Item>            
                                <Button loading={isFormProcessing} type='primary' htmlType='submit'>Sauvegarder</Button>       
                            </Form.Item>       
                        </Form>  
                    </Col> 
                </Row> 
            </Container>
        </> 
    );
}
export default QuestionsSheet; 