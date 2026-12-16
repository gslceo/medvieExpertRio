<?php

namespace App\Mail;

use App\Models\Conclusion;
use Carbon\Carbon;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;

class EmailBulkCertificates extends Mailable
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
        sleep(2);
        if(count($this->infos["cert_files"]) == 0)
            return response()->json(['status' => 404, 'message' => "No file"]);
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
        $email = $this->to($main_receiver)        
                    ->from('certificat@medvieexpert.com', "MEDVIE MEDECINE DU TRAVAIL") 
                    ->replyTo('certificat@medvieexpert.com')  
                    ->subject("CERTIFICATS D'APTITUDE - ".$this->infos['company']->label)       
                    ->cc($c_arr)    
                    //->cc(["medecinconakry@medviegn.com", "medecindutravail@medviegn.com"]) 
                    ->markdown('mail/email-bulk-certificates');       
                foreach($this->infos['cert_files'] as $f) { 
                    $email->attach($f) ;  
                    if(($c = Conclusion::where("file", $f)->first()) != null) {
                        $c->last_send_by = 1;     
                        $c->last_send_at = Carbon::now(); 
                        $c->save();  
                    } 
                }
        return $email; 
    }  
}
