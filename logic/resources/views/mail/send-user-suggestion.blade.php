@component('mail::message')
# Boite à suggestion

{{ $details['content'] }}


Merci,<br>
{{ $details['uname'] }}<br/>
Tel. {{ $details['uphone'] }}<br/>
E-mail:  {{ $details['uemail'] }} 
@endcomponent 
