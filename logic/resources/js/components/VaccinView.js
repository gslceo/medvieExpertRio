import React, {useEffect, useState} from "react";
import {Descriptions, } from "antd";
import dayjs from "dayjs";
import Moment from "react-moment";

const VaccinView = ({vaccin_process}) => { 
    return(
        <>
            <div>
                {vaccin_process && vaccin_process.first_dose_penta !=null && 
                <Descriptions bordered size="medium" title={<b>HEPATITE B</b>} column={4}>    
                    <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_penta}</Descriptions.items>
                    {vaccin_process.first_dose_penta && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_penta} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_first_penta && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_penta} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_second_penta && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_penta} format="DD/MM/YYYY"/></Descriptions.items>}
                    <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_penta}</Descriptions.items>
                </Descriptions>} 
                {vaccin_process && vaccin_process.first_dose_coq !=null &&    
                <Descriptions bordered size="medium" title={<b>COQUELLUCHE</b>} column={4}>        
                    <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_coq}</Descriptions.items> 
                    {vaccin_process.first_dose_coq && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_coq} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_first_coq && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_coq} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_second_coq && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_coq} format="DD/MM/YYYY"/></Descriptions.items>}
                    <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_coq}</Descriptions.items>
                </Descriptions>}
                {vaccin_process && vaccin_process.first_dose_teta !=null &&  
                <Descriptions bordered size="medium" title={<b>TETANOS </b>} column={4}>   
                    <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_teta}</Descriptions.items>
                    {vaccin_process.first_dose_teta && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_teta} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_first_teta && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_teta} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_second_teta && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_teta} format="DD/MM/YYYY"/></Descriptions.items>}
                    <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_teta}</Descriptions.items>   
                </Descriptions>}    
                {vaccin_process && vaccin_process.first_dose_diph !=null &&  
                <Descriptions bordered size="medium" title={<b>DIPHTHERIE</b>} column={4}>   
                    <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_diph}</Descriptions.items>
                    {vaccin_process.first_dose_diph && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_diph} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_first_diph && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_diph} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_second_diph && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_diph} format="DD/MM/YYYY"/></Descriptions.items>}
                    <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_diph}</Descriptions.items>
                </Descriptions>}
                {vaccin_process && vaccin_process.first_dose_influ !=null && 
                    <Descriptions bordered size="medium" title={<b>INFLUENZAE</b>} column={4}>   
                        <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_influ}</Descriptions.items>
                        {vaccin_process.first_dose_influ && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_influ} format="DD/MM/YYYY"/></Descriptions.items>}
                        {vaccin_process.recall_first_influ && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_influ} format="DD/MM/YYYY"/></Descriptions.items>}
                        {vaccin_process.recall_second_influ && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_influ} format="DD/MM/YYYY"/></Descriptions.items>}
                        <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_influ}</Descriptions.items> 
                    </Descriptions>}    

                {vaccin_process && vaccin_process.first_dose_typhoid !=null && 
                <Descriptions bordered size="medium" title={<b>F. TYPHOIDE</b>} column={4}>   
                    <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_typhoid}</Descriptions.items>
                    {vaccin_process.first_dose_typhoid && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_typhoid} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_first_typhoid && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_typhoid} format="DD/MM/YYYY"/></Descriptions.items>}
                    {vaccin_process.recall_second_typhoid && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_typhoid} format="DD/MM/YYYY"/></Descriptions.items>}
                    <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_typhoid}</Descriptions.items>
                </Descriptions>}
                {vaccin_process && vaccin_process.first_dose_meningite !=null && 
                    <Descriptions bordered size="medium" title={<b>MENINGITE</b>} column={4}>     
                        <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_meningite}</Descriptions.items>
                        <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_meningite} format="DD/MM/YYYY"/></Descriptions.items>
                        {vaccin_process.recall_first_meningite && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_meningite} format="DD/MM/YYYY"/></Descriptions.items>}
                        {vaccin_process.recall_second_meningite && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_meningite} format="DD/MM/YYYY"/></Descriptions.items>}
                        <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_meningite}</Descriptions.items>
                    </Descriptions> 
                }
            {vaccin_process && vaccin_process.first_dose_yf !=null &&  
                    <Descriptions bordered size="medium" title={<b>F. JAUNE</b>} column={4}>   
                        <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_yf}</Descriptions.items>
                        <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_yf} format="DD/MM/YYYY"/></Descriptions.items>
                        {vaccin_process.recall_first_yf && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_yf} format="DD/MM/YYYY"/></Descriptions.items>}
                        {vaccin_process.recall_second_yf && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_yf} format="DD/MM/YYYY"/></Descriptions.items>}
                        <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_yf}</Descriptions.items> 
                    </Descriptions>
            }
                {vaccin_process && vaccin_process.first_dose_bvac !=null &&     
                    <Descriptions bordered size="medium" title={<b>BVAC</b>} column={4}>    
                        <Descriptions.items label={<b>Unité</b>}>{vaccin_process.unit_bvac}</Descriptions.items>
                        {vaccin_process.first_dose_bvac && <Descriptions.items label={<b>1ère dose</b>}><Moment date={vaccin_process.first_dose_bvac} format="DD/MM/YYYY"/></Descriptions.items>}
                        {vaccin_process.recall_first_bvac && <Descriptions.items label={<b>Rappel 1</b>}><Moment date={vaccin_process.recall_first_bvac} format="DD/MM/YYYY"/></Descriptions.items>}
                        {vaccin_process.recall_second_bvac && <Descriptions.items label={<b>Rappel 2</b>}><Moment date={vaccin_process.recall_second_bvac} format="DD/MM/YYYY"/></Descriptions.items>}
                        <Descriptions.items label={<b>Observation</b>}>{vaccin_process.comment_bvac}</Descriptions.items>  
                    </Descriptions>  
                }    
            </div> 
        </>
    );
}
export default VaccinView; 