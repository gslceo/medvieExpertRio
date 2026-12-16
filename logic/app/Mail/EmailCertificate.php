<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;

class EmailCertificate extends Mailable
{
    use Queueable, SerializesModels;
 
    /**
     * Create a new message instance.
     *
     * @return void
     */

    public $infos;

    public function __construct($infos) {
        $this->infos = $infos;
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    { 
        $c_arr = array(); 
        if($this->infos["company"]->email_1 != null)
            array_push($c_arr ,$this->infos["company"]->email_1);
        if($this->infos["company"]->email_2 != null) 
            array_push($c_arr ,$this->infos["company"]->email_2);
        if($this->infos["company"]->email_3 != null)
            array_push($c_arr ,$this->infos["company"]->email_3);
            if($this->infos["company"]->email_4 != null)
            array_push($c_arr ,$this->infos["company"]->email_4);
            if($this->infos["company"]->email_5 != null)
            array_push($c_arr ,$this->infos["company"]->email_5);
        if($this->infos["company"]->email != null) 
            array_push($c_arr , $this->infos['company']->email);

            array_push($c_arr , "md.simplesoft@gmail.com");  
            array_push($c_arr , "s.toure@centremedvie.com");  
            array_push($c_arr , "medecindutravail@medviegn.com");
            array_push($c_arr , "medecinconakry@medviegn.com");
            array_push($c_arr , "beylamedecin1@medviegn.com");   
    
            $main_receiver = null;
            if($this->infos['company']->protocole == 'rio') {
                array_push($c_arr , "Sekou.Camara@riotinto.com");  
                array_push($c_arr , "Pamela.Joswiak@riotinto.com"); 
                array_push($c_arr , "Aisata.Kaba@riotinto.com");
                global $main_receiver;
                $main_receiver = "simfermedicalteam@riotinto.com";
            }
            if($this->infos['company']->protocole == 'mv') { 
                if($this->infos['company']->email == null) 
                    return;
                global $main_receiver; 
                $main_receiver = $this->infos['company']->email ; 
            }

        return $this->to("simfermedicalteam@riotinto.com" ) 
                    ->from('certificat@medvieexpert.com', "MEDVIE MEDECINE DU TRAVAIL")
                    ->replyTo('certificat@medvieexpert.com')  
                    ->subject("CERTIFICAT D'APTITUDE - ".$this->infos['candidate_code'])       
                    ->cc($c_arr)
                    ->attach(Storage::path($this->infos['cert_file']))        
                    ->markdown('mail/email-certificate');       
    }  
}
