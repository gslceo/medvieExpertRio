import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Upload, Select, Button, Alert, Card, message} from 'antd';
import {InboxOutlined} from '@ant-design/icons';
import {useNavigate} from "react-router-dom";
import Common from "../components/includes/Common";

const {Dragger} = Upload;

const ImportCandidates = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [companies, setCompanies] = useState([]);
    const [companyId, setCompanyId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        axios.get(Common.baseApiUrl + 'getcompanylist')
            .then(response => {
                if (response.data.status == 200) {
                    setCompanies(response.data.companyList.map(c => ({label: c.label, value: c.id})));
                }
            })
            .catch(() => setErrorMessage("Impossible de charger la liste des entreprises"));
    }, []);

    const handleUpload = (info) => {
        setFile(info.file);
    };

    const handleSubmit = () => {
        if (!file) { message.error("Veuillez sélectionner un fichier Excel"); return; }
        if (!companyId) { message.error("Veuillez choisir une entreprise"); return; }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('company_id', companyId);
        formData.append('user_id', Common.currentUser.id);

        setLoading(true);
        setErrorMessage('');
        setResult(null);

        axios.post(Common.baseApiUrl + 'importcustomers', formData, {
            headers: {'Content-Type': 'multipart/form-data'}
        })
            .then(response => {
                if (response.data.status == 200) {
                    setResult(response.data);
                    message.success(response.data.message);
                } else {
                    setErrorMessage(response.data.message);
                }
            })
            .catch(error => {
                setErrorMessage("Erreur lors de l'import : " + (error.response?.data?.message || error.message));
            })
            .finally(() => setLoading(false));
    };

    return (
        <Container>
            <Row>
                <Col>
                    <h4><b>IMPORTER DES CANDIDATS DEPUIS UN FICHIER EXCEL</b></h4>
                    <hr/>
                </Col>
            </Row>

            {errorMessage && (
                <Row><Col><Alert type="error" message={errorMessage} showIcon /></Col></Row>
            )}

            {result && (
                <Row>
                    <Col>
                        <Alert
                            type={result.errors && result.errors.length > 0 ? "warning" : "success"}
                            message={<b>{result.message}</b>}
                            description={
                                result.errors && result.errors.length > 0 && (
                                    <div>
                                        <b>Erreurs ({result.errors.length}) :</b>
                                        <ul style={{maxHeight: '200px', overflow: 'auto'}}>
                                            {result.errors.map((e, i) => <li key={i}>{e}</li>)}
                                        </ul>
                                    </div>
                                )
                            }
                            showIcon
                        />
                    </Col>
                </Row>
            )}

            <br/>

            <Row>
                <Col>
                    <Card title={<b> Téléverser le fichier Excel</b>}>
                        <Dragger
                            accept=".xlsx,.xls,.csv"
                            beforeUpload={() => false}
                            onChange={handleUpload}
                            maxCount={1}
                            fileList={file ? [file] : []}
                            onRemove={() => setFile(null)}
                        >
                            <p className="ant-upload-drag-icon"><InboxOutlined /></p>
                            <p className="ant-upload-text">Cliquez ou déposez le fichier Excel ici</p>
                            <p className="ant-upload-hint">Formats : .xlsx, .xls, .csv (max 5 Mo)</p>
                        </Dragger>
                    </Card>
                </Col>
            </Row>

            <br/>

            <Row>
                <Col>
                    <Card title={<b> Choisir l'entreprise</b>}>
                        <Select
                            style={{width: '100%'}}
                            placeholder="Sélectionner une entreprise"
                            options={companies}
                            value={companyId}
                            onChange={(v) => setCompanyId(v)}
                            showSearch
                            optionFilterProp="label"
                            size="large"
                        />
                    </Card>
                </Col>
            </Row>

            <br/>

            <Row>
                <Col>
                    <Card title={<b> Valider l'import</b>}>
                        <Button
                            type="primary"
                            size="large"
                            loading={loading}
                            onClick={handleSubmit}
                            block>
                            <b>LANCER L'IMPORT</b>
                        </Button>
                        {result && (
                            <Button
                                type="default"
                                size="large"
                                onClick={() => navigate('/home/hrview')}
                                style={{marginTop: '10px'}}
                                block>
                                RETOUR À LA LISTE
                            </Button>
                        )}
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ImportCandidates;