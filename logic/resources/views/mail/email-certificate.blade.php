@component('mail::message')
# Certificat d'aptitude
 
<h3>Bonjour Simfer Medical,</h3>

<p>Veuillez recevoir le certificat d'aptitude du candidat {{$infos['candidate_name']}} ({{$infos['candidate_code']}}) .</p>


Merci,<br>
<b>Medvie Medecine du Travail</b>
@endcomponent  