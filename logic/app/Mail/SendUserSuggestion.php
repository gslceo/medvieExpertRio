<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class SendUserSuggestion extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     *
     * @return void 
     */
    public $details;

    public function __construct($details) {
        $this->details = $details; 
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build() {  
        return $this->to('contact@guineeconnect.com') 
                    ->from('improve@guineeconnect.com', $this->details['uname'])
                    ->replyTo($this->details['uemail']) 
                    ->subject('Ameliorations & suggestions') 
                    ->markdown('mail/send-user-suggestion'); 
    } 
}
