@component('mail::message')
# Certificat(s) d'aptitude
 
<h3>Bonjour Simfer Medical,</h3>

<p>Veuillez recevoir le(s) certificat(s) d'aptitude pour les candidat(es) dont la liste suit pour le compte de <b>{{$infos['company']->label}}</b>.</p>
<br/>

@component('mail::table')
<table>
<thead>
<tr> 
<th>Nom</th> 
<th>Nationalité</th>
<th>Téléphone</th>
</tr>
</thead>
<tbody>
@foreach($infos['customers'] as $c) 
<tr>
<td>{{ $c->name }}</td> 
<td>{{ $c->nationality }}</td> 
<td>{{ $c->mobile_first}}</td>   
</tr>  
@endforeach
</tbody>
</table>
@endcomponent
<br/><br/><br/>
Merci,<br>
<b>Medvie Medecine du Travail</b>
@endcomponent   